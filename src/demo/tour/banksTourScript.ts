import { PackLocale } from '../../data/packs/packBuilder';
import { ZekyScreenKey } from '../app/types';

export interface CursorTargetSelector {
  dataDemoId?: string;
  ariaLabel?: string;
  ariaLabelStartsWith?: string;
  placeholder?: string;
  text?: string;
  textStartsWith?: string;
  tag?: 'button' | 'input' | 'textarea' | 'a' | 'div' | '*';
  index?: number;
}

export type BanksTourAction =
  | { type: 'jump'; screen: ZekyScreenKey; waitMs?: number }
  | { type: 'wait'; ms: number }
  | { type: 'tap'; target: CursorTargetSelector; moveMs?: number; afterMs?: number; optional?: boolean }
  | { type: 'hold'; target: CursorTargetSelector; moveMs?: number; holdMs: number; afterMs?: number; optional?: boolean }
  | {
      type: 'type';
      target: CursorTargetSelector;
      value: string;
      valueByLocale?: Record<PackLocale, string>;
      clearFirst?: boolean;
      moveMs?: number;
      charMs?: number;
      afterMs?: number;
      optional?: boolean;
    }
  | { type: 'scroll'; deltaY: number; durationMs?: number; afterMs?: number };

export interface BanksTourChapterScript {
  card: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  startScreen: ZekyScreenKey;
  durationMs: number;
  actions: BanksTourAction[];
}

/**
 * Real-interaction script for the Banks demo using ONLY existing Al-Waha Bank
 * pack data (src/data/packs/banks.ts & src/data/packs/ar/banks.ts) and
 * language-agnostic data-demo-id selectors.
 */
export const BANKS_TOUR_CHAPTERS: BanksTourChapterScript[] = [
  // Chapter 1 — Today, Spaces & Voice
  {
    card: 1,
    startScreen: 'today',
    durationMs: 24500,
    actions: [
      { type: 'jump', screen: 'today', waitMs: 900 },
      { type: 'scroll', deltaY: 160, durationMs: 650, afterMs: 450 },
      { type: 'scroll', deltaY: -160, durationMs: 550, afterMs: 350 },
      // Hold to talk -> Listening -> Confirm -> Got it -> Save both (adds 2 real tasks)
      { type: 'hold', target: { dataDemoId: 'hold-to-talk', tag: 'button' }, holdMs: 850, afterMs: 2800 },
      { type: 'tap', target: { dataDemoId: 'listening-confirm', tag: 'button' }, afterMs: 1100 },
      { type: 'tap', target: { dataDemoId: 'got-it-save', tag: 'button' }, afterMs: 950 },
      // Tasks tab -> check off overdue task -> create new task via typing -> add
      { type: 'tap', target: { dataDemoId: 'tab-tasks', tag: 'button' }, afterMs: 750 },
      { type: 'tap', target: { dataDemoId: 'task-toggle-t-overdue', tag: 'button' }, afterMs: 900, optional: true },
      { type: 'tap', target: { dataDemoId: 'hold-to-talk', tag: 'button' }, afterMs: 700 },
      {
        type: 'type',
        target: { dataDemoId: 'new-task-input', tag: 'input' },
        value: 'Approve SME credit #304',
        valueByLocale: {
          en: 'Approve SME credit #304',
          ar: 'اعتماد ائتمان الشركات الصغيرة والمتوسطة رقم 304',
          fr: 'Valider crédit PME #304',
          es: 'Aprobar crédito PyME #304',
        },
        clearFirst: true,
        charMs: 42,
        afterMs: 450,
      },
      { type: 'tap', target: { dataDemoId: 'new-task-add', tag: 'button' }, afterMs: 950 },
      // Spaces tab -> open Branches space
      { type: 'tap', target: { dataDemoId: 'tab-spaces', tag: 'button' }, afterMs: 800 },
      { type: 'tap', target: { dataDemoId: 'space-sp-1', tag: '*' }, afterMs: 1200 },
      { type: 'scroll', deltaY: 170, durationMs: 600, afterMs: 700 },
    ],
  },

  // Chapter 2 — Calendar & Events
  {
    card: 2,
    startScreen: 'calendar-month',
    durationMs: 17500,
    actions: [
      { type: 'jump', screen: 'calendar-month', waitMs: 900 },
      // Tap day 3 then create a new event
      { type: 'tap', target: { dataDemoId: 'cal-day-2026-12-03', tag: 'button' }, afterMs: 700, optional: true },
      { type: 'tap', target: { dataDemoId: 'cal-new-event', tag: 'button' }, afterMs: 750 },
      {
        type: 'type',
        target: { dataDemoId: 'event-title-input', tag: 'input' },
        value: 'Regional branch sync',
        valueByLocale: {
          en: 'Regional branch sync',
          ar: 'التنسيق الإقليمي للفروع',
          fr: 'Point agences régional',
          es: 'Sincro regional de sucursales',
        },
        clearFirst: true,
        charMs: 44,
        afterMs: 500,
      },
      { type: 'tap', target: { dataDemoId: 'event-add-btn', tag: 'button' }, afterMs: 950 },
      // Switch to Day view -> open Loan review event details -> scroll
      { type: 'tap', target: { dataDemoId: 'cal-view-day', tag: 'button' }, afterMs: 950 },
      { type: 'tap', target: { dataDemoId: 'cal-event-ev-main', tag: 'button' }, afterMs: 1000, optional: true },
      { type: 'scroll', deltaY: 160, durationMs: 600, afterMs: 900 },
    ],
  },

  // Chapter 3 — Chats & Calls
  {
    card: 3,
    startScreen: 'chats',
    durationMs: 21500,
    actions: [
      { type: 'jump', screen: 'chats', waitMs: 850 },
      { type: 'tap', target: { dataDemoId: 'chat-row-ch-sp1', tag: 'button' }, afterMs: 900 },
      // Convert Zeky heard task into a real task & send it
      { type: 'tap', target: { dataDemoId: 'chat-heard-add', tag: 'button' }, afterMs: 850, optional: true },
      { type: 'tap', target: { dataDemoId: 'send-task-confirm', tag: 'button' }, afterMs: 1050, optional: true },
      // Send a live message in the chat
      {
        type: 'type',
        target: { dataDemoId: 'chat-msg-input', tag: 'input' },
        value: 'Please confirm by 2 PM',
        valueByLocale: {
          en: 'Please confirm by 2 PM',
          ar: 'يرجى التأكيد قبل الساعة 2 م',
          fr: 'Merci de confirmer avant 14 h',
          es: 'Por favor confirma antes de las 2 PM',
        },
        clearFirst: true,
        charMs: 44,
        afterMs: 350,
      },
      { type: 'tap', target: { dataDemoId: 'chat-send-btn', tag: 'button' }, afterMs: 1600 },
      // Start call -> answer -> mute -> end call
      { type: 'tap', target: { dataDemoId: 'chat-start-call', tag: 'button' }, afterMs: 1000 },
      { type: 'tap', target: { dataDemoId: 'call-answer', tag: 'button' }, afterMs: 1400 },
      { type: 'tap', target: { dataDemoId: 'call-mute', tag: 'button' }, afterMs: 950, optional: true },
      { type: 'tap', target: { dataDemoId: 'call-end', tag: 'button' }, afterMs: 950 },
    ],
  },

  // Chapter 4 — Goals
  {
    card: 4,
    startScreen: 'goals',
    durationMs: 18000,
    actions: [
      { type: 'jump', screen: 'goals', waitMs: 850 },
      { type: 'tap', target: { dataDemoId: 'goal-card-g-1', tag: 'button' }, afterMs: 950 },
      // Increment key result twice so the percentage and block grid visibly advance
      { type: 'tap', target: { dataDemoId: 'kr-inc-kr-1', tag: 'button' }, afterMs: 750 },
      { type: 'tap', target: { dataDemoId: 'kr-inc-kr-1', tag: 'button' }, afterMs: 850 },
      // Link a task to the goal
      { type: 'tap', target: { dataDemoId: 'goal-link-task', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'link-task-t-quote', tag: 'button' }, afterMs: 650, optional: true },
      { type: 'tap', target: { dataDemoId: 'link-task-save', tag: 'button' }, afterMs: 950 },
      // Check Team progress
      { type: 'tap', target: { dataDemoId: 'goals-team-progress', tag: 'button' }, afterMs: 1300 },
      { type: 'scroll', deltaY: 140, durationMs: 600, afterMs: 800 },
    ],
  },

  // Chapter 5 — Meetings & AI Summary
  {
    card: 5,
    startScreen: 'meetings',
    durationMs: 22500,
    actions: [
      { type: 'jump', screen: 'meetings', waitMs: 850 },
      { type: 'tap', target: { dataDemoId: 'start-recording-btn', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'start-recording-btn', tag: 'button' }, afterMs: 1600 },
      // Flag a moment while live recording ticks
      { type: 'tap', target: { dataDemoId: 'recording-flag', tag: 'button' }, afterMs: 2200 },
      // Stop recording -> generates meeting summary
      { type: 'tap', target: { dataDemoId: 'recording-stop', tag: 'button' }, afterMs: 1350 },
      // Review extracted tasks & add them to the workspace
      { type: 'tap', target: { dataDemoId: 'summary-tasks-btn', tag: 'button' }, afterMs: 950 },
      { type: 'tap', target: { dataDemoId: 'review-tasks-add', tag: 'button' }, afterMs: 1350, optional: true },
      // Share summary into the Branches space
      { type: 'tap', target: { dataDemoId: 'summary-share-btn', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'share-summary-send', tag: 'button' }, afterMs: 1100 },
    ],
  },

  // Chapter 6 — Projects & Stages
  {
    card: 6,
    startScreen: 'projects',
    durationMs: 19500,
    actions: [
      { type: 'jump', screen: 'projects', waitMs: 850 },
      { type: 'tap', target: { dataDemoId: 'project-card-p-1', tag: 'button' }, afterMs: 950 },
      // Board view -> advance one card forward
      { type: 'tap', target: { dataDemoId: 'project-view-board', tag: 'button' }, afterMs: 950 },
      { type: 'tap', target: { dataDemoId: 'board-check-t-done-2', tag: 'button' }, afterMs: 900, optional: true },
      // Back to Stages -> open Staffing stage -> check off a task (percentage updates live)
      { type: 'tap', target: { dataDemoId: 'project-view-stages', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'stage-row-st-3', tag: 'button' }, afterMs: 950 },
      { type: 'tap', target: { dataDemoId: 'stage-task-toggle-t-st3-1', tag: 'button' }, afterMs: 1000, optional: true },
      { type: 'scroll', deltaY: 140, durationMs: 550, afterMs: 650 },
      { type: 'tap', target: { dataDemoId: 'nav-back', tag: 'button' }, afterMs: 750 },
      // Timeline view
      { type: 'tap', target: { dataDemoId: 'project-view-timeline', tag: 'button' }, afterMs: 1300 },
    ],
  },

  // Chapter 7 — Team, Dashboard & Account
  {
    card: 7,
    startScreen: 'people',
    durationMs: 22500,
    actions: [
      { type: 'jump', screen: 'people', waitMs: 850 },
      { type: 'tap', target: { dataDemoId: 'people-copy-link', tag: 'button' }, afterMs: 850 },
      {
        type: 'type',
        target: { dataDemoId: 'people-search-input', tag: 'input' },
        value: 'Mona',
        valueByLocale: {
          en: 'Mona',
          ar: 'منى',
          fr: 'Mona',
          es: 'Mona',
        },
        clearFirst: true,
        charMs: 65,
        afterMs: 900,
      },
      // Open Org -> Roles -> toggle permission
      { type: 'jump', screen: 'org-mekk', waitMs: 850 },
      { type: 'tap', target: { dataDemoId: 'org-roles-row', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'role-tab-Supervisor', tag: 'button' }, afterMs: 750 },
      { type: 'tap', target: { dataDemoId: 'role-perm-deleteOthers', tag: 'button' }, afterMs: 850, optional: true },
      { type: 'tap', target: { dataDemoId: 'nav-back', tag: 'button' }, afterMs: 700 },
      // Dashboard -> switch period to Month
      { type: 'tap', target: { dataDemoId: 'org-dashboard-row', tag: 'button' }, afterMs: 900 },
      { type: 'tap', target: { dataDemoId: 'dash-period-Month', tag: 'button' }, afterMs: 1050 },
      // Account -> Settings -> toggle Time format & Hide finished tasks
      { type: 'tap', target: { dataDemoId: 'tab-account', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'account-settings-row', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'settings-time-format', tag: 'button' }, afterMs: 800 },
      { type: 'tap', target: { dataDemoId: 'settings-hide-finished', tag: 'button' }, afterMs: 800 },
      { type: 'tap', target: { dataDemoId: 'nav-back', tag: 'button' }, afterMs: 650 },
      // Notifications -> toggle A goal moves forward
      { type: 'tap', target: { dataDemoId: 'account-notifications-row', tag: 'button' }, afterMs: 850 },
      { type: 'tap', target: { dataDemoId: 'notif-goal-moves', tag: 'button' }, afterMs: 1100 },
    ],
  },
];

export const BANKS_TOUR_TOTAL_MS = BANKS_TOUR_CHAPTERS.reduce(
  (sum, ch) => sum + ch.durationMs,
  0
);

export function getBanksChapterStartMs(card: number): number {
  let acc = 0;
  for (const ch of BANKS_TOUR_CHAPTERS) {
    if (ch.card === card) return acc;
    acc += ch.durationMs;
  }
  return 0;
}
