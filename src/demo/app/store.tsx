import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ContentPack,
  PackChatMessage,
  PackChatThread,
  PackEvent,
  PackGoal,
  PackMeeting,
  PackProject,
  PackSpace,
  PackTask,
  PackVoiceDraftTask,
} from '../../data/packs/types';
import { getPackById, PackLocale } from '../../data/packs';
import { getPhoneDict, PhoneDict } from './i18n/phoneDict';
import {
  NOW_DATE_KEY,
  NOW_MINUTES,
} from './constants';
import {
  RolePermissionState,
  SHEET_PARENT_MAP,
  ZekyBaseScreenId,
  ZekyBoardColumn,
  ZekyCalendarView,
  ZekyChatsTab,
  ZekyDashboardPeriod,
  ZekyGoalsTab,
  ZekyNavActions,
  ZekyProjectTemplate,
  ZekyProjectsTab,
  ZekyRoleTab,
  ZekyScreenKey,
  ZekySheetId,
  ZekySpaceKind,
  ZekyTasksTab,
  ZekyTimeFormat,
  ZekyWeekStart,
  isSheetId,
} from './types';
import { timeToMinutes } from './utils/time';

export interface SupportMessage {
  id: string;
  isSelf: boolean;
  text?: string;
  voiceDuration?: string;
}

export interface ZekyLiveData {
  packId: string;
  pack: ContentPack;
  spaces: PackSpace[];
  tasks: PackTask[];
  events: PackEvent[];
  meetings: PackMeeting[];
  chats: PackChatThread[];
  goals: PackGoal[];
  projects: PackProject[];
  voiceDrafts: PackVoiceDraftTask[];
  // Account & Profile
  userName: string;
  userEmail: string;
  userPhone: string;
  userRole: string;
  company: string;
  // Settings
  settings: {
    language: string;
    appearance: string;
    weekStartsOn: ZekyWeekStart;
    timeFormat: ZekyTimeFormat;
    defaultReminderTime: string;
    hideFinishedTasks: boolean;
    soundOnDone: boolean;
  };
  // Notifications
  notifications: {
    all: boolean;
    taskDue: boolean;
    assigned: boolean;
    newMessage: boolean;
    meetingReady: boolean;
    goalMoves: boolean;
    doNotDisturb: boolean;
    morningBrief: boolean;
  };
  // Voice
  voice: {
    voicePrintActive: boolean;
    heyZeky: boolean;
    listenLocked: boolean;
    replyOutLoud: boolean;
    accent: string;
  };
  // Privacy
  privacy: {
    keepRecordings: boolean;
    helpImprove: boolean;
  };
  // Support
  supportMessages: SupportMessage[];
  // Calendar connection
  calendar: {
    phoneOn: boolean;
    googleOn: boolean;
    outlookOn: boolean;
    addZekyOn: boolean;
    visible: { work: boolean; personal: boolean; holidays: boolean };
  };
  // Roles
  activeRole: ZekyRoleTab;
  rolePermissions: Record<ZekyRoleTab, RolePermissionState>;
  // Selections
  selectedDateKey: string;
  tasksTab: ZekyTasksTab;
  calendarView: ZekyCalendarView;
  chatsTab: ZekyChatsTab;
  goalsTab: ZekyGoalsTab;
  projectsTab: ZekyProjectsTab;
  dashboardPeriod: ZekyDashboardPeriod;
  activeSpaceId: string;
  activeTaskId: string;
  activeEventId: string;
  activeChatId: string;
  activeMeetingId: string;
  activeGoalId: string;
  activeProjectId: string;
  activeStageId: string;
  sessionDirectChatIds: string[];
  newTaskPreselect: { projectId?: string; stageId?: string; spaceId?: string } | null;
  recordingTitleOverride: string | null;
  // Call state
  callParticipants: number;
  callMuted: boolean;
  callSpeaker: boolean;
  // Session deltas for Dashboard
  sessionDoneDelta: number;
  sessionMeetingsDelta: number;
  // New space / project drafts
  newSpaceKind: ZekySpaceKind;
  newSpaceLinkJoin: boolean;
  newProjectTemplate: ZekyProjectTemplate;
  // Flash banner
  feedback: string | null;
}

function deepClone<T>(val: T): T {
  return JSON.parse(JSON.stringify(val));
}

export function createInitialData(pack: ContentPack, locale: PackLocale = 'en'): ZekyLiveData {
  const dict = getPhoneDict(locale);
  return {
    packId: pack.id,
    pack,
    spaces: deepClone(pack.spaces),
    tasks: deepClone(pack.tasks),
    events: deepClone(pack.events),
    meetings: deepClone(pack.meetings),
    chats: deepClone(pack.chats),
    goals: deepClone(pack.goals),
    projects: deepClone(pack.projects),
    voiceDrafts: deepClone(pack.voiceCommand.draftTasks),
    userName: pack.userName,
    userEmail: pack.userEmail,
    userPhone: pack.userPhone,
    userRole: pack.userRole,
    company: pack.company,
    settings: {
      language: 'English',
      appearance: 'Light',
      weekStartsOn: 'Saturday',
      timeFormat: '12 hour',
      defaultReminderTime: '09:00',
      hideFinishedTasks: true,
      soundOnDone: true,
    },
    notifications: {
      all: true,
      taskDue: true,
      assigned: true,
      newMessage: true,
      meetingReady: true,
      goalMoves: false,
      doNotDisturb: true,
      morningBrief: true,
    },
    voice: {
      voicePrintActive: true,
      heyZeky: true,
      listenLocked: true,
      replyOutLoud: false,
      accent: 'Egyptian English',
    },
    privacy: {
      keepRecordings: true,
      helpImprove: false,
    },
    supportMessages: deepClone(dict.account.supportInitial),
    calendar: {
      phoneOn: true,
      googleOn: false,
      outlookOn: false,
      addZekyOn: true,
      visible: { work: true, personal: true, holidays: false },
    },
    activeRole: 'Supervisor',
    rolePermissions: {
      Manager: {
        addTasks: true,
        assignTasks: true,
        deleteOthers: true,
        invitePeople: true,
        changeRoles: true,
        seeDashboard: true,
        manageBilling: true,
      },
      Supervisor: {
        addTasks: true,
        assignTasks: true,
        deleteOthers: false,
        invitePeople: true,
        changeRoles: false,
        seeDashboard: true,
        manageBilling: false,
      },
      Member: {
        addTasks: true,
        assignTasks: false,
        deleteOthers: false,
        invitePeople: false,
        changeRoles: false,
        seeDashboard: false,
        manageBilling: false,
      },
    },
    selectedDateKey: NOW_DATE_KEY,
    tasksTab: 'Today',
    calendarView: 'Month',
    chatsTab: 'All',
    goalsTab: 'Mine',
    projectsTab: 'Active',
    dashboardPeriod: 'This week',
    activeSpaceId: pack.spaces[0]?.id || 'sp-1',
    activeTaskId: pack.tasks[0]?.id || 't-main',
    activeEventId: pack.events[0]?.id || 'ev-main',
    activeChatId: pack.chats[0]?.id || 'ch-sp1',
    activeMeetingId: pack.meetings[0]?.id || 'm-1',
    activeGoalId: pack.goals[0]?.id || 'g-1',
    activeProjectId: pack.projects[0]?.id || 'p-1',
    activeStageId: pack.projects[0]?.stages[2]?.id || pack.projects[0]?.stages[0]?.id || 'st-1',
    sessionDirectChatIds: [],
    newTaskPreselect: null,
    recordingTitleOverride: null,
    callParticipants: 2,
    callMuted: false,
    callSpeaker: false,
    sessionDoneDelta: 0,
    sessionMeetingsDelta: 0,
    newSpaceKind: 'Work team',
    newSpaceLinkJoin: true,
    newProjectTemplate: 'Campaign',
    feedback: null,
  };
}

export function isTaskOverdue(t: PackTask): boolean {
  if (t.done || !t.dateKey) return false;
  if (t.dateKey < NOW_DATE_KEY) return true;
  if (t.dateKey === NOW_DATE_KEY && t.time) {
    return timeToMinutes(t.time) < NOW_MINUTES;
  }
  return false;
}

export interface SpaceStats {
  realDone: number;
  realTotal: number;
  done: number;
  total: number;
}

export interface ZekyStoreContextValue {
  locale: PackLocale;
  isRtl: boolean;
  dict: PhoneDict;
  data: ZekyLiveData;
  baseScreen: ZekyBaseScreenId;
  activeSheet: ZekySheetId | null;
  currentScreenKey: ZekyScreenKey;
  slideDir: -1 | 0 | 1;
  nav: ZekyNavActions;
  // Reset / Load
  resetDemo: () => void;
  showFeedback: (msg: string) => void;
  // Selectors
  getSpaceName: (spaceId: string) => string;
  getSpaceStats: (spaceId: string) => SpaceStats;
  getPersonalTaskCount: () => number;
  getGoalStats: (goal: PackGoal) => { done: number; total: number; pct: number };
  getStageStats: (projectId: string, stageId: string) => { done: number; total: number; pct: number };
  getProjectStats: (project: PackProject) => {
    stagesDone: number;
    stagesTotal: number;
    done: number;
    total: number;
    pct: number;
  };
  getOverdueCount: () => number;
  getDashboardStats: () => {
    tasksDone: number;
    onTimePct: number;
    overdue: number;
    meetingsRecorded: number;
    bars: { label: string; pct: number; active: boolean }[];
    team: { id: string; name: string; done: number }[];
  };
  // UI Setters
  setSelectedDateKey: (dateKey: string) => void;
  setTasksTab: (tab: ZekyTasksTab) => void;
  setCalendarView: (view: ZekyCalendarView) => void;
  setChatsTab: (tab: ZekyChatsTab) => void;
  setGoalsTab: (tab: ZekyGoalsTab) => void;
  setProjectsTab: (tab: ZekyProjectsTab) => void;
  setDashboardPeriod: (period: ZekyDashboardPeriod) => void;
  setActiveSpaceId: (id: string) => void;
  openTaskDetail: (taskId: string) => void;
  openEventDetail: (eventId: string) => void;
  openChat: (chatId: string) => void;
  openMeeting: (meetingId: string) => void;
  openGoal: (goalId: string) => void;
  openProject: (projectId: string) => void;
  openStage: (stageId: string) => void;
  openNewTaskSheet: (preselect?: { projectId?: string; stageId?: string; spaceId?: string }) => void;
  openRecordingWithTitle: (title?: string) => void;
  // Task actions
  toggleTaskDone: (taskId: string) => void;
  updateTask: (taskId: string, patch: Partial<PackTask>) => void;
  toggleTaskStep: (taskId: string, stepId: string) => void;
  addTaskStep: (taskId: string, title: string) => void;
  createTask: (draft: {
    title: string;
    dateKey: string | null;
    time: string | null;
    assignee: string;
    spaceId: string;
    reminder: string;
    projectId?: string;
    stageId?: string;
  }) => PackTask;
  advanceBoardTask: (taskId: string) => void;
  // Voice draft actions
  toggleVoiceDraftChecked: (id: string) => void;
  updateVoiceDraft: (id: string, patch: Partial<PackVoiceDraftTask>) => void;
  saveVoiceDrafts: () => void;
  // Event actions
  createEvent: (draft: Omit<PackEvent, 'id'>) => PackEvent;
  updateEvent: (eventId: string, patch: Partial<PackEvent>) => void;
  // Calendar settings
  toggleCalendarField: (field: 'phoneOn' | 'googleOn' | 'outlookOn' | 'addZekyOn') => void;
  toggleVisibleCalendar: (cal: 'work' | 'personal' | 'holidays') => void;
  // Chat actions
  sendChatMessage: (chatId: string, text: string) => void;
  sendChatVoiceNote: (chatId: string) => void;
  startOrOpenChat: (selectedFirstNames: string[]) => string;
  sendHeardTaskToChats: (chatId: string, messageId: string, targetChatIds: string[]) => void;
  // Call actions
  toggleCallMuted: () => void;
  toggleCallSpeaker: () => void;
  addCallParticipants: (count: number) => void;
  endCall: (durationLabel: string) => void;
  // Goal actions
  incrementKeyResult: (goalId: string, krId: string) => void;
  linkTasksToGoal: (goalId: string, taskIds: string[]) => void;
  createGoal: (draft: { title: string; measure: string; dueDate: string; owner: string }) => void;
  // Meeting actions
  finishRecording: (durationSec: number, capturedLines: PackMeeting['transcript']) => void;
  toggleMeetingSuggestedTask: (meetingId: string, taskId: string) => void;
  updateMeetingSuggestedTask: (
    meetingId: string,
    taskId: string,
    patch: { assignee?: string; dateLabel?: string }
  ) => void;
  addMeetingSuggestedTasks: (meetingId: string) => number;
  toggleTranscriptTaskLine: (meetingId: string, lineId: string) => void;
  shareMeetingSummary: (meetingId: string) => void;
  // Project & Stage actions
  toggleStageAllTasks: (projectId: string, stageId: string) => void;
  createProject: (draft: {
    title: string;
    template: ZekyProjectTemplate;
    spaceId: string;
    dueDate: string;
  }) => void;
  createStage: (draft: {
    projectId: string;
    title: string;
    startLabel: string;
    endLabel: string;
    owner: string;
  }) => void;
  // Space & Role actions
  setNewSpaceKind: (kind: ZekySpaceKind) => void;
  toggleNewSpaceLinkJoin: () => void;
  setNewProjectTemplate: (tpl: ZekyProjectTemplate) => void;
  createSpace: (name: string) => void;
  joinPreviewSpace: () => void;
  setActiveRole: (role: ZekyRoleTab) => void;
  toggleRolePerm: (key: keyof RolePermissionState) => void;
  // Account actions
  saveProfile: (patch: {
    userName: string;
    userEmail: string;
    userPhone: string;
    userRole: string;
    company: string;
  }) => void;
  updateSettings: (patch: Partial<ZekyLiveData['settings']>) => void;
  toggleNotification: (key: keyof ZekyLiveData['notifications']) => void;
  updateVoice: (patch: Partial<ZekyLiveData['voice']>) => void;
  togglePrivacy: (key: keyof ZekyLiveData['privacy']) => void;
  // Support actions
  sendSupportMessage: (text: string, autoReply?: string) => void;
  sendSupportVoiceNote: () => void;
  openSupportWithQuestion: (question: string, answer: string) => void;
}

const ZekyStoreContext = createContext<ZekyStoreContextValue | null>(null);

/** Merge newly localized seeded pack into current live data, keeping all mutations and user/AI-typed text intact. */
function relocalizeData(
  prev: ZekyLiveData,
  nextPack: ContentPack,
  nextDict: PhoneDict,
  prevPack: ContentPack
): ZekyLiveData {
  const spaceMap = new Map(nextPack.spaces.map((s) => [s.id, s]));
  const taskMap = new Map(nextPack.tasks.map((t) => [t.id, t]));
  const eventMap = new Map(nextPack.events.map((e) => [e.id, e]));
  const meetingMap = new Map(nextPack.meetings.map((m) => [m.id, m]));
  const chatMap = new Map(nextPack.chats.map((c) => [c.id, c]));
  const goalMap = new Map(nextPack.goals.map((g) => [g.id, g]));
  const projectMap = new Map(nextPack.projects.map((p) => [p.id, p]));
  const vdMap = new Map(nextPack.voiceCommand.draftTasks.map((v) => [v.id, v]));
  const supMap = new Map(nextDict.account.supportInitial.map((m) => [m.id, m]));

  const prevTaskMap = new Map(prevPack.tasks.map((t) => [t.id, t]));
  const prevEventMap = new Map(prevPack.events.map((e) => [e.id, e]));
  const prevSpaceMap = new Map(prevPack.spaces.map((s) => [s.id, s]));
  const prevVdMap = new Map(prevPack.voiceCommand.draftTasks.map((v) => [v.id, v]));

  return {
    ...prev,
    pack: nextPack,
    userName: prev.userName === prevPack.userName ? nextPack.userName : prev.userName,
    userRole: prev.userRole === prevPack.userRole ? nextPack.userRole : prev.userRole,
    company: prev.company === prevPack.company ? nextPack.company : prev.company,
    spaces: prev.spaces.map((sp) => {
      const seed = spaceMap.get(sp.id);
      const oldSeed = prevSpaceMap.get(sp.id);
      if (!seed) return sp;
      return {
        ...sp,
        name: oldSeed && sp.name === oldSeed.name ? seed.name : sp.name,
      };
    }),
    tasks: prev.tasks.map((t) => {
      const seed = taskMap.get(t.id);
      const oldSeed = prevTaskMap.get(t.id);
      if (!seed) return t;
      const seedStepMap = new Map(seed.steps.map((st) => [st.id, st]));
      const oldStepMap = new Map((oldSeed?.steps ?? []).map((st) => [st.id, st]));
      return {
        ...t,
        title: oldSeed && t.title === oldSeed.title ? seed.title : t.title,
        subLabel:
          t.subLabel === 'Done'
            ? 'Done'
            : oldSeed && t.subLabel === oldSeed.subLabel
              ? seed.subLabel
              : t.subLabel,
        steps: t.steps.map((st) => {
          const sSeed = seedStepMap.get(st.id);
          const sOld = oldStepMap.get(st.id);
          if (!sSeed) return st;
          return {
            ...st,
            title: sOld && st.title === sOld.title ? sSeed.title : st.title,
          };
        }),
      };
    }),
    events: prev.events.map((ev) => {
      const seed = eventMap.get(ev.id);
      const oldSeed = prevEventMap.get(ev.id);
      if (!seed) return ev;
      return {
        ...ev,
        title: oldSeed && ev.title === oldSeed.title ? seed.title : ev.title,
        place: oldSeed && ev.place === oldSeed.place ? seed.place : ev.place,
        people: oldSeed && ev.people === oldSeed.people ? seed.people : ev.people,
        notes: oldSeed && ev.notes === oldSeed.notes ? seed.notes : ev.notes,
      };
    }),
    meetings: prev.meetings.map((m) => {
      const seed = meetingMap.get(m.id);
      if (!seed) return m;
      const stSeedMap = new Map(seed.suggestedTasks.map((st) => [st.id, st]));
      const trSeedMap = new Map(seed.transcript.map((l) => [l.id, l]));
      return {
        ...m,
        title: seed.title,
        dateLabel: seed.dateLabel,
        keyPoints: deepClone(seed.keyPoints),
        decisions: deepClone(seed.decisions),
        suggestedTasks: m.suggestedTasks.map((st) => {
          const ss = stSeedMap.get(st.id);
          return ss ? { ...st, title: ss.title } : st;
        }),
        transcript: m.transcript.map((l) => {
          const ts = trSeedMap.get(l.id);
          return ts ? { ...l, text: ts.text } : l;
        }),
      };
    }),
    chats: prev.chats.map((c) => {
      const seed = chatMap.get(c.id);
      if (!seed) return c;
      const msgSeedMap = new Map(seed.messages.map((m) => [m.id, m]));
      const prevChat = prevPack.chats.find((pc) => pc.id === c.id);
      return {
        ...c,
        name: seed.name,
        participantsLabel: seed.participantsLabel ?? c.participantsLabel,
        preview: prevChat && c.preview === prevChat.preview ? seed.preview : c.preview,
        timeLabel: prevChat && c.timeLabel === prevChat.timeLabel ? seed.timeLabel : c.timeLabel,
        scriptedReplies: deepClone(seed.scriptedReplies),
        messages: c.messages.map((msg) => {
          const ms = msgSeedMap.get(msg.id);
          if (!ms) return msg;
          return {
            ...msg,
            text: ms.text ?? msg.text,
            heardTask:
              msg.heardTask && ms.heardTask
                ? { ...msg.heardTask, title: ms.heardTask.title, meta: ms.heardTask.meta }
                : msg.heardTask,
          };
        }),
      };
    }),
    goals: prev.goals.map((g) => {
      const seed = goalMap.get(g.id);
      if (!seed) return g;
      const krSeedMap = new Map(seed.keyResults.map((kr) => [kr.id, kr]));
      return {
        ...g,
        title: seed.title,
        subtitle: seed.subtitle,
        dueDate: seed.dueDate,
        keyResults: g.keyResults.map((kr) => {
          const ks = krSeedMap.get(kr.id);
          return ks ? { ...kr, label: ks.label } : kr;
        }),
      };
    }),
    projects: prev.projects.map((p) => {
      const seed = projectMap.get(p.id);
      if (!seed) return p;
      const stSeedMap = new Map(seed.stages.map((st) => [st.id, st]));
      return {
        ...p,
        title: seed.title,
        dueDate: seed.dueDate,
        stages: p.stages.map((st) => {
          const ss = stSeedMap.get(st.id);
          return ss
            ? {
                ...st,
                title: ss.title,
                dateRange: ss.dateRange,
                startLabel: ss.startLabel,
                endLabel: ss.endLabel,
              }
            : st;
        }),
      };
    }),
    voiceDrafts: prev.voiceDrafts.map((v) => {
      const seed = vdMap.get(v.id);
      const oldSeed = prevVdMap.get(v.id);
      if (!seed) return v;
      return {
        ...v,
        title: oldSeed && v.title === oldSeed.title ? seed.title : v.title,
      };
    }),
    supportMessages: prev.supportMessages.map((msg) => {
      const s = supMap.get(msg.id);
      return s ? { ...msg, text: s.text } : msg;
    }),
  };
}

export const ZekyStoreProvider: React.FC<{
  packId: string;
  locale?: PackLocale;
  onUserInteract?: () => void;
  children: React.ReactNode;
}> = ({ packId, locale = 'en', onUserInteract, children }) => {
  const isRtl = locale === 'ar';
  const dict = useMemo(() => getPhoneDict(locale), [locale]);
  const pack = useMemo(() => getPackById(packId, locale), [packId, locale]);
  const [data, setData] = useState<ZekyLiveData>(() => createInitialData(pack, locale));
  const [baseScreen, setBaseScreen] = useState<ZekyBaseScreenId>('today');
  const [activeSheet, setActiveSheet] = useState<ZekySheetId | null>(null);
  const [slideDir, setSlideDir] = useState<-1 | 0 | 1>(0);
  const historyRef = useRef<ZekyBaseScreenId[]>([]);
  const baseScreenRef = useRef<ZekyBaseScreenId>(baseScreen);
  baseScreenRef.current = baseScreen;
  const timersRef = useRef<number[]>([]);
  const prevPackIdRef = useRef<string>(pack.id);
  const prevPackRef = useRef<ContentPack>(pack);
  const prevLocaleRef = useRef<PackLocale>(locale);
  const feedbackTimerRef = useRef<number | null>(null);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimers, [clearPendingTimers]);

  // Reload pack and reset everything when industry changes;
  // when ONLY locale changes, relocalize seeded items by ID without losing state!
  useEffect(() => {
    if (prevPackIdRef.current !== pack.id) {
      prevPackIdRef.current = pack.id;
      prevPackRef.current = pack;
      prevLocaleRef.current = locale;
      clearPendingTimers();
      historyRef.current = [];
      baseScreenRef.current = 'today';
      setBaseScreen('today');
      setActiveSheet(null);
      setSlideDir(0);
      setData(createInitialData(pack, locale));
      return;
    }
    if (prevLocaleRef.current !== locale) {
      const oldPack = prevPackRef.current;
      prevLocaleRef.current = locale;
      prevPackRef.current = pack;
      setData((prev) => relocalizeData(prev, pack, dict, oldPack));
    }
  }, [clearPendingTimers, dict, locale, pack]);

  const showFeedback = useCallback((msg: string) => {
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    setData((d) => ({ ...d, feedback: msg }));
    feedbackTimerRef.current = window.setTimeout(() => {
      setData((d) => ({ ...d, feedback: null }));
    }, 2000);
  }, []);

  const resetDemo = useCallback(() => {
    clearPendingTimers();
    historyRef.current = [];
    baseScreenRef.current = 'today';
    setActiveSheet(null);
    setSlideDir(0);
    setBaseScreen('today');
    setData(createInitialData(pack, locale));
  }, [clearPendingTimers, locale, pack]);

  // Navigation
  const push = useCallback(
    (screen: ZekyBaseScreenId) => {
      onUserInteract?.();
      setActiveSheet(null);
      const curr = baseScreenRef.current;
      if (curr === screen) return;
      historyRef.current = [...historyRef.current, curr].slice(-28);
      baseScreenRef.current = screen;
      setSlideDir(1);
      setBaseScreen(screen);
    },
    [onUserInteract]
  );

  const pop = useCallback(() => {
    onUserInteract?.();
    if (activeSheet) {
      setActiveSheet(null);
      return;
    }
    const stack = historyRef.current;
    if (stack.length === 0) {
      if (baseScreenRef.current !== 'today') {
        baseScreenRef.current = 'today';
        setSlideDir(-1);
        setBaseScreen('today');
      }
      return;
    }
    const prev = stack[stack.length - 1];
    historyRef.current = stack.slice(0, -1);
    baseScreenRef.current = prev;
    setSlideDir(-1);
    setBaseScreen(prev);
  }, [activeSheet, onUserInteract]);

  const replace = useCallback(
    (screen: ZekyBaseScreenId) => {
      onUserInteract?.();
      setActiveSheet(null);
      baseScreenRef.current = screen;
      setSlideDir(0);
      setBaseScreen(screen);
    },
    [onUserInteract]
  );

  const resetToTab = useCallback(
    (screen: ZekyBaseScreenId) => {
      onUserInteract?.();
      setActiveSheet(null);
      historyRef.current = [];
      baseScreenRef.current = screen;
      setSlideDir(0);
      setBaseScreen(screen);
    },
    [onUserInteract]
  );

  const openSheet = useCallback(
    (sheet: ZekySheetId) => {
      onUserInteract?.();
      setActiveSheet(sheet);
    },
    [onUserInteract]
  );

  const closeSheet = useCallback(() => {
    onUserInteract?.();
    setActiveSheet(null);
  }, [onUserInteract]);

  // Programmatic autoplay jump (never mutates data, never pauses player)
  const jumpToKey = useCallback((key: ZekyScreenKey) => {
    if (isSheetId(key)) {
      const parent = SHEET_PARENT_MAP[key];
      if (baseScreenRef.current !== parent) {
        baseScreenRef.current = parent;
        setSlideDir(0);
        setBaseScreen(parent);
      }
      setActiveSheet(key);
    } else {
      setActiveSheet(null);
      if (baseScreenRef.current !== key) {
        baseScreenRef.current = key;
        setSlideDir(1);
        setBaseScreen(key);
      }
    }
  }, []);

  const nav: ZekyNavActions = useMemo(
    () => ({ push, pop, replace, resetToTab, openSheet, closeSheet, jumpToKey }),
    [push, pop, replace, resetToTab, openSheet, closeSheet, jumpToKey]
  );

  // Selectors
  const getSpaceName = useCallback(
    (spaceId: string) => {
      if (spaceId === 'personal') return dict.common.personal;
      return data.spaces.find((s) => s.id === spaceId)?.name || data.spaces[0]?.name || dict.common.team;
    },
    [data.spaces, dict.common.personal, dict.common.team]
  );

  const getSpaceStats = useCallback(
    (spaceId: string): SpaceStats => {
      const sp = data.spaces.find((s) => s.id === spaceId);
      const spTasks = data.tasks.filter((t) => t.spaceId === spaceId);
      const realDone = spTasks.filter((t) => t.done).length;
      const realTotal = spTasks.length;
      return {
        realDone,
        realTotal,
        done: realDone + (sp?.archivedDone ?? 0),
        total: realTotal + (sp?.archivedTotal ?? 0),
      };
    },
    [data.spaces, data.tasks]
  );

  const getPersonalTaskCount = useCallback(() => {
    const real = data.tasks.filter((t) => t.spaceId === 'personal').length;
    return real + data.pack.personalArchivedCount;
  }, [data.pack.personalArchivedCount, data.tasks]);

  const getGoalStats = useCallback(
    (goal: PackGoal) => {
      const linked = data.tasks.filter((t) => goal.linkedTaskIds.includes(t.id));
      const done = linked.filter((t) => t.done).length + goal.archivedDone;
      const total = linked.length + goal.archivedTotal;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { done, total, pct };
    },
    [data.tasks]
  );

  const getStageStats = useCallback(
    (projectId: string, stageId: string) => {
      const proj = data.projects.find((p) => p.id === projectId);
      const st = proj?.stages.find((s) => s.id === stageId);
      const stTasks = data.tasks.filter((t) => t.projectId === projectId && t.stageId === stageId);
      const done = stTasks.filter((t) => t.done).length + (st?.archivedDone ?? 0);
      const total = stTasks.length + (st?.archivedTotal ?? 0);
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { done, total, pct };
    },
    [data.projects, data.tasks]
  );

  const getProjectStats = useCallback(
    (project: PackProject) => {
      let stagesDone = 0;
      let done = 0;
      let total = 0;
      for (const st of project.stages) {
        const s = getStageStats(project.id, st.id);
        done += s.done;
        total += s.total;
        if (s.total > 0 && s.done >= s.total) stagesDone++;
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { stagesDone, stagesTotal: project.stages.length, done, total, pct };
    },
    [getStageStats]
  );

  const getOverdueCount = useCallback(
    () => data.tasks.filter((t) => isTaskOverdue(t)).length,
    [data.tasks]
  );

  const getDashboardStats = useCallback(() => {
    const base = data.pack.dashboard[data.dashboardPeriod];
    const currentOverdue = data.tasks.filter((t) => isTaskOverdue(t)).length;
    const initOverdue = data.pack.tasks.filter((t) => isTaskOverdue(t)).length;
    const overdueDelta = currentOverdue - initOverdue;
    const tasksDone = Math.max(0, base.tasksDone + data.sessionDoneDelta);
    const overdue = Math.max(0, base.overdue + overdueDelta);
    const meetingsRecorded = base.meetingsRecorded + data.sessionMeetingsDelta;

    const bars = base.bars.map((b) =>
      b.active ? { ...b, pct: Math.min(100, Math.max(20, b.pct + data.sessionDoneDelta * 4)) } : b
    );

    const team = base.team.map((m) =>
      m.id === 'sara'
        ? { ...m, name: data.userName, done: Math.max(0, m.done + data.sessionDoneDelta) }
        : m
    );

    return {
      tasksDone,
      onTimePct: base.onTimePct,
      overdue,
      meetingsRecorded,
      bars,
      team,
    };
  }, [data.dashboardPeriod, data.pack.dashboard, data.pack.tasks, data.sessionDoneDelta, data.sessionMeetingsDelta, data.tasks, data.userName]);

  // Actions
  const setSelectedDateKey = useCallback((dateKey: string) => {
    onUserInteract?.();
    setData((d) => ({ ...d, selectedDateKey: dateKey }));
  }, [onUserInteract]);

  const setTasksTab = useCallback((tasksTab: ZekyTasksTab) => {
    onUserInteract?.();
    setData((d) => ({ ...d, tasksTab }));
  }, [onUserInteract]);

  const setCalendarView = useCallback((calendarView: ZekyCalendarView) => {
    onUserInteract?.();
    setData((d) => ({ ...d, calendarView }));
  }, [onUserInteract]);

  const setChatsTab = useCallback((chatsTab: ZekyChatsTab) => {
    onUserInteract?.();
    setData((d) => ({ ...d, chatsTab }));
  }, [onUserInteract]);

  const setGoalsTab = useCallback((goalsTab: ZekyGoalsTab) => {
    onUserInteract?.();
    setData((d) => ({ ...d, goalsTab }));
  }, [onUserInteract]);

  const setProjectsTab = useCallback((projectsTab: ZekyProjectsTab) => {
    onUserInteract?.();
    setData((d) => ({ ...d, projectsTab }));
  }, [onUserInteract]);

  const setDashboardPeriod = useCallback((dashboardPeriod: ZekyDashboardPeriod) => {
    onUserInteract?.();
    setData((d) => ({ ...d, dashboardPeriod }));
  }, [onUserInteract]);

  const setActiveSpaceId = useCallback((activeSpaceId: string) => {
    onUserInteract?.();
    setData((d) => ({ ...d, activeSpaceId }));
  }, [onUserInteract]);

  const openTaskDetail = useCallback((taskId: string) => {
    setData((d) => ({ ...d, activeTaskId: taskId }));
    push('task-detail');
  }, [push]);

  const openEventDetail = useCallback((eventId: string) => {
    setData((d) => ({ ...d, activeEventId: eventId }));
    push('event-details');
  }, [push]);

  const openChat = useCallback((chatId: string) => {
    setData((d) => ({
      ...d,
      activeChatId: chatId,
      chats: d.chats.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c)),
    }));
    push('chat-marketing');
  }, [push]);

  const openMeeting = useCallback((meetingId: string) => {
    setData((d) => ({ ...d, activeMeetingId: meetingId }));
    push('meeting-summary');
  }, [push]);

  const openGoal = useCallback((goalId: string) => {
    setData((d) => ({ ...d, activeGoalId: goalId }));
    push('goal-detail');
  }, [push]);

  const openProject = useCallback((projectId: string) => {
    setData((d) => ({ ...d, activeProjectId: projectId }));
    push('project-stages');
  }, [push]);

  const openStage = useCallback((stageId: string) => {
    setData((d) => ({ ...d, activeStageId: stageId }));
    push('stage-design');
  }, [push]);

  const openNewTaskSheet = useCallback(
    (preselect?: { projectId?: string; stageId?: string; spaceId?: string }) => {
      setData((d) => ({ ...d, newTaskPreselect: preselect || null }));
      openSheet('new-task');
    },
    [openSheet]
  );

  const openRecordingWithTitle = useCallback(
    (title?: string) => {
      setData((d) => ({ ...d, recordingTitleOverride: title || null }));
      push('recording');
    },
    [push]
  );

  const toggleTaskDone = useCallback((taskId: string) => {
    onUserInteract?.();
    setData((d) => {
      const target = d.tasks.find((t) => t.id === taskId);
      if (!target) return d;
      const nextDone = !target.done;
      return {
        ...d,
        sessionDoneDelta: d.sessionDoneDelta + (nextDone ? 1 : -1),
        tasks: d.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                done: nextDone,
                boardColumn: nextDone ? 'done' : 'todo',
                subLabel: nextDone ? 'Done' : t.subLabel === 'Done' ? undefined : t.subLabel,
              }
            : t
        ),
      };
    });
  }, [onUserInteract]);

  const updateTask = useCallback((taskId: string, patch: Partial<PackTask>) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) => (t.id === taskId ? { ...t, ...patch } : t)),
    }));
  }, [onUserInteract]);

  const toggleTaskStep = useCallback((taskId: string, stepId: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              steps: t.steps.map((st) =>
                st.id === stepId ? { ...st, done: !st.done } : st
              ),
            }
          : t
      ),
    }));
  }, [onUserInteract]);

  const addTaskStep = useCallback((taskId: string, title: string) => {
    const clean = title.trim();
    if (!clean) return;
    onUserInteract?.();
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              steps: [...t.steps, { id: `step-${Date.now()}`, title: clean, done: false }],
            }
          : t
      ),
    }));
  }, [onUserInteract]);

  const createTask = useCallback(
    (draft: {
      title: string;
      dateKey: string | null;
      time: string | null;
      assignee: string;
      spaceId: string;
      reminder: string;
      projectId?: string;
      stageId?: string;
    }) => {
      onUserInteract?.();
      const spName =
        data.spaces.find((s) => s.id === draft.spaceId)?.name || 'Personal';
      const next: PackTask = {
        id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title: draft.title.trim(),
        subLabel: spName,
        spaceId: draft.spaceId,
        projectId: draft.projectId,
        stageId: draft.stageId,
        boardColumn: draft.projectId ? 'todo' : undefined,
        dateKey: draft.dateKey,
        time: draft.time,
        assignee: draft.assignee,
        tone: 'lavender',
        done: false,
        reminder: draft.reminder,
        repeat: 'Never',
        steps: [],
      };
      setData((d) => ({ ...d, tasks: [next, ...d.tasks], newTaskPreselect: null }));
      return next;
    },
    [data.spaces, onUserInteract]
  );

  const advanceBoardTask = useCallback((taskId: string) => {
    onUserInteract?.();
    setData((d) => {
      const target = d.tasks.find((t) => t.id === taskId);
      if (!target) return d;
      const currCol: ZekyBoardColumn =
        target.boardColumn ?? (target.done ? 'done' : 'todo');
      const nextCol: ZekyBoardColumn =
        currCol === 'todo' ? 'doing' : currCol === 'doing' ? 'done' : 'todo';
      const nextDone = nextCol === 'done';
      const delta = nextDone === target.done ? 0 : nextDone ? 1 : -1;
      return {
        ...d,
        sessionDoneDelta: d.sessionDoneDelta + delta,
        tasks: d.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                boardColumn: nextCol,
                done: nextDone,
                subLabel: nextDone ? 'Done' : t.subLabel === 'Done' ? undefined : t.subLabel,
              }
            : t
        ),
      };
    });
  }, [onUserInteract]);

  const toggleVoiceDraftChecked = useCallback((id: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      voiceDrafts: d.voiceDrafts.map((v) =>
        v.id === id ? { ...v, checked: !v.checked } : v
      ),
    }));
  }, [onUserInteract]);

  const updateVoiceDraft = useCallback(
    (id: string, patch: Partial<PackVoiceDraftTask>) => {
      onUserInteract?.();
      setData((d) => ({
        ...d,
        voiceDrafts: d.voiceDrafts.map((v) => (v.id === id ? { ...v, ...patch } : v)),
      }));
    },
    [onUserInteract]
  );

  const saveVoiceDrafts = useCallback(() => {
    onUserInteract?.();
    setData((d) => {
      const added: PackTask[] = d.voiceDrafts.map((v, i) => ({
        id: `tv-${Date.now()}-${i}`,
        title: v.title.trim() || 'Voice task',
        subLabel: d.spaces.find((s) => s.id === v.spaceId)?.name || d.spaces[0]?.name,
        spaceId: v.spaceId,
        dateKey: v.dateKey,
        time: v.time,
        assignee: v.assignee,
        tone: 'lavender',
        done: false,
        reminder: '15 minutes before',
        repeat: 'Never',
        steps: [],
      }));
      return {
        ...d,
        tasks: [...added, ...d.tasks],
        voiceDrafts: deepClone(d.pack.voiceCommand.draftTasks),
      };
    });
    setActiveSheet(null);
    showFeedback(dict.feedback.addedTwoTasks);
  }, [dict.feedback.addedTwoTasks, onUserInteract, showFeedback]);

  const createEvent = useCallback((draft: Omit<PackEvent, 'id'>) => {
    onUserInteract?.();
    const ev: PackEvent = { ...draft, id: `ev-${Date.now()}` };
    setData((d) => ({ ...d, events: [...d.events, ev], activeEventId: ev.id }));
    showFeedback(dict.feedback.eventAdded);
    return ev;
  }, [dict.feedback.eventAdded, onUserInteract, showFeedback]);

  const updateEvent = useCallback((eventId: string, patch: Partial<PackEvent>) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      events: d.events.map((ev) => (ev.id === eventId ? { ...ev, ...patch } : ev)),
    }));
  }, [onUserInteract]);

  const toggleCalendarField = useCallback(
    (field: 'phoneOn' | 'googleOn' | 'outlookOn' | 'addZekyOn') => {
      onUserInteract?.();
      setData((d) => ({
        ...d,
        calendar: { ...d.calendar, [field]: !d.calendar[field] },
      }));
    },
    [onUserInteract]
  );

  const toggleVisibleCalendar = useCallback(
    (cal: 'work' | 'personal' | 'holidays') => {
      onUserInteract?.();
      setData((d) => ({
        ...d,
        calendar: {
          ...d.calendar,
          visible: { ...d.calendar.visible, [cal]: !d.calendar.visible[cal] },
        },
      }));
    },
    [onUserInteract]
  );

  const sendChatMessage = useCallback((chatId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    onUserInteract?.();
    const msgId = `cm-${Date.now()}`;
    setData((d) => ({
      ...d,
      chats: d.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              preview: clean,
              timeLabel: dict.common.now,
              lastTimestamp: Date.now(),
              messages: [...c.messages, { id: msgId, sender: 'You', isSelf: true, text: clean, time: '10:21' }],
            }
          : c
      ),
    }));
    const timer = window.setTimeout(() => {
      setData((d) => {
        const chat = d.chats.find((c) => c.id === chatId);
        if (!chat) return d;
        const replyIdx = chat.messages.length % Math.max(1, chat.scriptedReplies.length);
        const replyText = chat.scriptedReplies[replyIdx] || dict.chats.defaultReply;
        const sender = chat.kind === 'direct' ? chat.name.split(' ')[0] : 'Ahmed';
        const displaySender = sender === 'Ahmed' && locale === 'ar' ? 'أحمد' : sender;
        return {
          ...d,
          chats: d.chats.map((c) =>
            c.id === chatId
              ? {
                  ...c,
                  preview: `${displaySender}: ${replyText}`,
                  timeLabel: dict.common.now,
                  lastTimestamp: Date.now(),
                  messages: [
                    ...c.messages,
                    { id: `cr-${Date.now()}`, sender, isSelf: false, text: replyText, time: '10:21' },
                  ],
                }
              : c
          ),
        };
      });
    }, 1200);
    timersRef.current.push(timer);
  }, [dict.chats.defaultReply, dict.common.now, locale, onUserInteract]);

  const sendChatVoiceNote = useCallback((chatId: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      chats: d.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              preview: dict.chats.youSentVoice,
              timeLabel: dict.common.now,
              lastTimestamp: Date.now(),
              messages: [
                ...c.messages,
                { id: `cv-${Date.now()}`, sender: 'You', isSelf: true, voiceDuration: '0:05', time: '10:21' },
              ],
            }
          : c
      ),
    }));
  }, [dict.chats.youSentVoice, dict.common.now, onUserInteract]);

  const startOrOpenChat = useCallback((selectedFirstNames: string[]) => {
    onUserInteract?.();
    const names = selectedFirstNames.filter(Boolean);
    if (names.length === 0) return data.activeChatId;

    if (names.length === 1) {
      const existing = data.chats.find(
        (c) => c.kind === 'direct' && c.name.toLowerCase().startsWith(names[0].toLowerCase())
      );
      if (existing) {
        setData((d) => ({
          ...d,
          activeChatId: existing.id,
          sessionDirectChatIds: d.sessionDirectChatIds.includes(existing.id)
            ? d.sessionDirectChatIds
            : [existing.id, ...d.sessionDirectChatIds],
          chats: d.chats.map((c) => (c.id === existing.id ? { ...c, unread: 0 } : c)),
        }));
        return existing.id;
      }
    }

    const newId = `ch-${Date.now()}`;
    const newThread: PackChatThread = {
      id: newId,
      name: names.join(', '),
      kind: names.length === 1 ? 'direct' : 'space',
      participantsLabel: dict.common.peopleCount(names.length + 1),
      preview: dict.chats.newChatPreview,
      timeLabel: dict.common.now,
      lastTimestamp: Date.now(),
      unread: 0,
      messages: [],
      scriptedReplies: data.pack.chats[0]?.scriptedReplies || [dict.chats.defaultReply],
    };
    setData((d) => ({
      ...d,
      activeChatId: newId,
      sessionDirectChatIds:
        names.length === 1 ? [newId, ...d.sessionDirectChatIds] : d.sessionDirectChatIds,
      chats: [newThread, ...d.chats],
    }));
    return newId;
  }, [data.activeChatId, data.chats, data.pack.chats, dict.chats.defaultReply, dict.chats.newChatPreview, dict.common, onUserInteract]);

  const sendHeardTaskToChats = useCallback(
    (chatId: string, messageId: string, targetChatIds: string[]) => {
      onUserInteract?.();
      setData((d) => {
        const src = d.chats.find((c) => c.id === chatId);
        const msg = src?.messages.find((m) => m.id === messageId);
        const ht = msg?.heardTask;
        if (!ht) return d;
        const newTask: PackTask = {
          id: `t-heard-${Date.now()}`,
          title: ht.title,
          subLabel: d.spaces[0]?.name || 'Team',
          spaceId: d.spaces[0]?.id || 'sp-1',
          dateKey: ht.dateKey,
          time: ht.time,
          assignee: ht.assignee,
          tone: 'lavender',
          done: false,
          reminder: '15 minutes before',
          repeat: 'Never',
          steps: [],
        };
        const sentMsg: PackChatMessage = {
          id: `csent-${Date.now()}`,
          sender: 'You',
          isSelf: true,
          text: `${dict.chats.taskSentPrefix}${ht.title} (${ht.meta})`,
          time: '10:21',
        };
        return {
          ...d,
          tasks: [newTask, ...d.tasks],
          chats: d.chats.map((c) => {
            const isTarget = targetChatIds.includes(c.id);
            const updatedMsgs = c.messages.map((m) =>
              c.id === chatId && m.id === messageId && m.heardTask
                ? { ...m, heardTask: { ...m.heardTask, added: true } }
                : m
            );
            return {
              ...c,
              preview: isTarget ? `${dict.chats.taskSentPrefix}${ht.title}` : c.preview,
              timeLabel: isTarget ? dict.common.now : c.timeLabel,
              lastTimestamp: isTarget ? Date.now() : c.lastTimestamp,
              messages: isTarget ? [...updatedMsgs, sentMsg] : updatedMsgs,
            };
          }),
        };
      });
      setActiveSheet(null);
      showFeedback(dict.feedback.taskSent);
    },
    [dict.chats.taskSentPrefix, dict.common.now, dict.feedback.taskSent, onUserInteract, showFeedback]
  );

  const toggleCallMuted = useCallback(() => {
    onUserInteract?.();
    setData((d) => ({ ...d, callMuted: !d.callMuted }));
  }, [onUserInteract]);

  const toggleCallSpeaker = useCallback(() => {
    onUserInteract?.();
    setData((d) => ({ ...d, callSpeaker: !d.callSpeaker }));
  }, [onUserInteract]);

  const addCallParticipants = useCallback((count: number) => {
    onUserInteract?.();
    setData((d) => ({ ...d, callParticipants: Math.max(2, d.callParticipants + count) }));
  }, [onUserInteract]);

  const endCall = useCallback((durationLabel: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      callParticipants: 2,
      callMuted: false,
      callSpeaker: false,
      chats: d.chats.map((c) =>
        c.isCallThread
          ? {
              ...c,
              preview: dict.chats.voiceCallLabel(durationLabel),
              timeLabel: dict.common.now,
              lastTimestamp: Date.now(),
            }
          : c
      ),
    }));
    replace('chats');
  }, [dict.chats, dict.common.now, onUserInteract, replace]);

  const incrementKeyResult = useCallback((goalId: string, krId: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      goals: d.goals.map((g) =>
        g.id === goalId
          ? {
              ...g,
              keyResults: g.keyResults.map((kr) =>
                kr.id === krId
                  ? { ...kr, current: Math.min(kr.target, kr.current + 1) }
                  : kr
              ),
            }
          : g
      ),
    }));
  }, [onUserInteract]);

  const linkTasksToGoal = useCallback((goalId: string, taskIds: string[]) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      goals: d.goals.map((g) =>
        g.id === goalId ? { ...g, linkedTaskIds: taskIds } : g
      ),
    }));
    setActiveSheet(null);
    showFeedback(dict.feedback.linkedTasks(taskIds.length));
  }, [dict.feedback, onUserInteract, showFeedback]);

  const createGoal = useCallback(
    (draft: { title: string; measure: string; dueDate: string; owner: string }) => {
      onUserInteract?.();
      const g: PackGoal = {
        id: `g-${Date.now()}`,
        title: draft.title.trim(),
        subtitle: `${draft.dueDate} · ${dict.common.daysLeft(29)}`,
        owner: draft.owner,
        measure: draft.measure,
        dueDate: draft.dueDate,
        status: 'active',
        archivedDone: 0,
        archivedTotal: 0,
        keyResults: [],
        linkedTaskIds: [],
      };
      setData((d) => ({ ...d, goals: [g, ...d.goals], activeGoalId: g.id }));
      setActiveSheet(null);
      showFeedback(dict.feedback.goalAdded);
    },
    [dict.common, dict.feedback.goalAdded, onUserInteract, showFeedback]
  );

  const finishRecording = useCallback(
    (durationSec: number, capturedLines: PackMeeting['transcript']) => {
      onUserInteract?.();
      const mins = Math.max(1, Math.round(durationSec / 60));
      const id = `m-${Date.now()}`;
      setData((d) => {
        const title = d.recordingTitleOverride || d.pack.recordingScript.defaultTitle;
        const created: PackMeeting = {
          id,
          title,
          dateLabel: `${dict.common.today}${locale === 'ar' ? '، ' : ', '}${dict.common.minutesCount(mins)}`,
          durationMin: mins,
          group: 'this-week',
          attendees: ['You', 'Ahmed', 'Mona', 'Karim'],
          keyPoints: deepClone(d.pack.recordingScript.summaryPoints),
          decisions: deepClone(d.pack.recordingScript.decisions),
          suggestedTasks: deepClone(d.pack.recordingScript.suggestedTasks),
          transcript:
            capturedLines.length > 0
              ? deepClone(capturedLines)
              : deepClone(d.pack.recordingScript.lines),
        };
        return {
          ...d,
          meetings: [created, ...d.meetings],
          activeMeetingId: id,
          recordingTitleOverride: null,
          sessionMeetingsDelta: d.sessionMeetingsDelta + 1,
        };
      });
      replace('meeting-summary');
    },
    [dict.common, locale, onUserInteract, replace]
  );

  const toggleMeetingSuggestedTask = useCallback((meetingId: string, taskId: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      meetings: d.meetings.map((m) =>
        m.id === meetingId
          ? {
              ...m,
              suggestedTasks: m.suggestedTasks.map((st) =>
                st.id === taskId ? { ...st, selected: !st.selected } : st
              ),
            }
          : m
      ),
    }));
  }, [onUserInteract]);

  const updateMeetingSuggestedTask = useCallback(
    (
      meetingId: string,
      taskId: string,
      patch: { assignee?: string; dateLabel?: string }
    ) => {
      onUserInteract?.();
      setData((d) => ({
        ...d,
        meetings: d.meetings.map((m) =>
          m.id === meetingId
            ? {
                ...m,
                suggestedTasks: m.suggestedTasks.map((st) =>
                  st.id === taskId ? { ...st, ...patch } : st
                ),
              }
            : m
        ),
      }));
    },
    [onUserInteract]
  );

  const addMeetingSuggestedTasks = useCallback((meetingId: string) => {
    onUserInteract?.();
    let count = 0;
    setData((d) => {
      const m = d.meetings.find((item) => item.id === meetingId);
      if (!m) return d;
      const chosen = m.suggestedTasks.filter((st) => st.selected);
      count = chosen.length;
      if (chosen.length === 0) return d;
      const created: PackTask[] = chosen.map((st, idx) => ({
        id: `t-mt-${Date.now()}-${idx}`,
        title: st.title,
        subLabel: d.spaces[0]?.name || 'Team',
        spaceId: d.spaces[0]?.id || 'sp-1',
        dateKey: st.dateLabel === 'Tomorrow' ? '2026-12-03' : '2026-12-04',
        time: '15:00',
        assignee: st.assignee,
        tone: 'lavender',
        done: false,
        reminder: '15 minutes before',
        repeat: 'Never',
        steps: [],
      }));
      return { ...d, tasks: [...created, ...d.tasks] };
    });
    return count;
  }, [onUserInteract]);

  const toggleTranscriptTaskLine = useCallback((meetingId: string, lineId: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      meetings: d.meetings.map((m) =>
        m.id === meetingId
          ? {
              ...m,
              transcript: m.transcript.map((l) =>
                l.id === lineId ? { ...l, checked: !l.checked } : l
              ),
            }
          : m
      ),
    }));
  }, [onUserInteract]);

  const shareMeetingSummary = useCallback((meetingId: string) => {
    onUserInteract?.();
    setData((d) => {
      const m = d.meetings.find((item) => item.id === meetingId);
      const spChat = d.chats.find((c) => c.isMainChannel) || d.chats[0];
      if (!m || !spChat) return d;
      const summaryText = dict.meetings.summaryPreview(m.title, m.keyPoints[0], m.suggestedTasks.length);
      return {
        ...d,
        chats: d.chats.map((c) =>
          c.id === spChat.id
            ? {
                ...c,
                preview: summaryText,
                timeLabel: dict.common.now,
                lastTimestamp: Date.now(),
                messages: [
                  ...c.messages,
                  { id: `ms-${Date.now()}`, sender: 'You', isSelf: true, text: summaryText, time: '10:21' },
                ],
              }
            : c
        ),
      };
    });
    setActiveSheet(null);
    showFeedback(dict.feedback.sentSummary);
  }, [dict.common.now, dict.feedback.sentSummary, dict.meetings, onUserInteract, showFeedback]);

  const toggleStageAllTasks = useCallback((projectId: string, stageId: string) => {
    onUserInteract?.();
    setData((d) => {
      const stTasks = d.tasks.filter((t) => t.projectId === projectId && t.stageId === stageId);
      const allDone = stTasks.length > 0 && stTasks.every((t) => t.done);
      const targetDone = !allDone;
      const delta = stTasks.reduce((acc, t) => (t.done === targetDone ? acc : acc + (targetDone ? 1 : -1)), 0);
      return {
        ...d,
        sessionDoneDelta: d.sessionDoneDelta + delta,
        tasks: d.tasks.map((t) =>
          t.projectId === projectId && t.stageId === stageId
            ? {
                ...t,
                done: targetDone,
                boardColumn: targetDone ? 'done' : 'todo',
                subLabel: targetDone ? 'Done' : t.subLabel === 'Done' ? undefined : t.subLabel,
              }
            : t
        ),
      };
    });
  }, [onUserInteract]);

  const createProject = useCallback(
    (draft: {
      title: string;
      template: ZekyProjectTemplate;
      spaceId: string;
      dueDate: string;
    }) => {
      onUserInteract?.();
      const tplStages = dict.projects.templateStages;
      const names = tplStages[draft.template];
      const decLbl =
        locale === 'ar' ? 'ديسمبر' : locale === 'fr' ? 'déc.' : locale === 'es' ? 'dic' : 'Dec';
      const p: PackProject = {
        id: `p-${Date.now()}`,
        title: draft.title.trim(),
        spaceId: draft.spaceId,
        dueDate: draft.dueDate,
        peopleCount: 4,
        status: 'active',
        stages: names.map((nm, idx) => ({
          id: `st-${Date.now()}-${idx}`,
          title: nm,
          dateRange: `${idx * 5 + 1} - ${idx * 5 + 5} ${decLbl}`,
          startLabel: `${idx * 5 + 1} ${decLbl}`,
          endLabel: `${idx * 5 + 5} ${decLbl}`,
          owner: 'You',
          startDay: idx * 5 + 1,
          spanDays: 5,
          archivedDone: 0,
          archivedTotal: 0,
        })),
      };
      setData((d) => ({ ...d, projects: [p, ...d.projects], activeProjectId: p.id }));
      setActiveSheet(null);
      showFeedback(dict.feedback.projectCreated);
    },
    [dict.feedback.projectCreated, dict.projects.templateStages, locale, onUserInteract, showFeedback]
  );

  const createStage = useCallback(
    (draft: {
      projectId: string;
      title: string;
      startLabel: string;
      endLabel: string;
      owner: string;
    }) => {
      onUserInteract?.();
      setData((d) => ({
        ...d,
        projects: d.projects.map((p) =>
          p.id === draft.projectId
            ? {
                ...p,
                stages: [
                  ...p.stages,
                  {
                    id: `st-${Date.now()}`,
                    title: draft.title.trim(),
                    dateRange: `${draft.startLabel} - ${draft.endLabel}`,
                    startLabel: draft.startLabel,
                    endLabel: draft.endLabel,
                    owner: draft.owner,
                    startDay: Math.min(22, p.stages.length * 4 + 2),
                    spanDays: 5,
                    archivedDone: 0,
                    archivedTotal: 0,
                  },
                ],
              }
            : p
        ),
      }));
      setActiveSheet(null);
      showFeedback(dict.feedback.stageAdded);
    },
    [dict.feedback.stageAdded, onUserInteract, showFeedback]
  );

  const setNewSpaceKind = useCallback((newSpaceKind: ZekySpaceKind) => {
    onUserInteract?.();
    setData((d) => ({ ...d, newSpaceKind }));
  }, [onUserInteract]);

  const toggleNewSpaceLinkJoin = useCallback(() => {
    onUserInteract?.();
    setData((d) => ({ ...d, newSpaceLinkJoin: !d.newSpaceLinkJoin }));
  }, [onUserInteract]);

  const setNewProjectTemplate = useCallback((newProjectTemplate: ZekyProjectTemplate) => {
    onUserInteract?.();
    setData((d) => ({ ...d, newProjectTemplate }));
  }, [onUserInteract]);

  const createSpace = useCallback((name: string) => {
    onUserInteract?.();
    const clean = name.trim();
    if (!clean) return;
    const sp: PackSpace = {
      id: `sp-${Date.now()}`,
      name: clean,
      peopleCount: 1,
      kind: data.newSpaceKind,
      archivedDone: 0,
      archivedTotal: 0,
      linkJoin: data.newSpaceLinkJoin,
    };
    setData((d) => ({ ...d, spaces: [...d.spaces, sp] }));
    setActiveSheet(null);
    showFeedback(dict.feedback.spaceCreated);
  }, [data.newSpaceKind, data.newSpaceLinkJoin, dict.feedback.spaceCreated, onUserInteract, showFeedback]);

  const joinPreviewSpace = useCallback(() => {
    onUserInteract?.();
    setData((d) => {
      if (d.spaces.some((s) => s.name === d.pack.joinPreview.name)) return d;
      return {
        ...d,
        spaces: [
          ...d.spaces,
          {
            id: `sp-join-${Date.now()}`,
            name: d.pack.joinPreview.name,
            peopleCount: d.pack.joinPreview.peopleCount,
            kind: d.pack.joinPreview.kind,
            archivedDone: 0,
            archivedTotal: 0,
            linkJoin: true,
          },
        ],
      };
    });
    setActiveSheet(null);
    showFeedback(dict.feedback.joinedSpace);
  }, [dict.feedback.joinedSpace, onUserInteract, showFeedback]);

  const setActiveRole = useCallback((activeRole: ZekyRoleTab) => {
    onUserInteract?.();
    setData((d) => ({ ...d, activeRole }));
  }, [onUserInteract]);

  const toggleRolePerm = useCallback((key: keyof RolePermissionState) => {
    onUserInteract?.();
    setData((d) => {
      const r = d.activeRole;
      return {
        ...d,
        rolePermissions: {
          ...d.rolePermissions,
          [r]: { ...d.rolePermissions[r], [key]: !d.rolePermissions[r][key] },
        },
      };
    });
  }, [onUserInteract]);

  const saveProfile = useCallback(
    (patch: {
      userName: string;
      userEmail: string;
      userPhone: string;
      userRole: string;
      company: string;
    }) => {
      onUserInteract?.();
      setData((d) => ({
        ...d,
        userName: patch.userName.trim() || d.userName,
        userEmail: patch.userEmail.trim() || d.userEmail,
        userPhone: patch.userPhone.trim() || d.userPhone,
        userRole: patch.userRole.trim() || d.userRole,
        company: patch.company.trim() || d.company,
      }));
      showFeedback(dict.feedback.saved);
      pop();
    },
    [dict.feedback.saved, onUserInteract, pop, showFeedback]
  );

  const updateSettings = useCallback((patch: Partial<ZekyLiveData['settings']>) => {
    onUserInteract?.();
    setData((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
  }, [onUserInteract]);

  const toggleNotification = useCallback((key: keyof ZekyLiveData['notifications']) => {
    onUserInteract?.();
    setData((d) => {
      if (key === 'all') {
        const next = !d.notifications.all;
        return {
          ...d,
          notifications: {
            all: next,
            taskDue: next,
            assigned: next,
            newMessage: next,
            meetingReady: next,
            goalMoves: next,
            doNotDisturb: next,
            morningBrief: next,
          },
        };
      }
      const updated = { ...d.notifications, [key]: !d.notifications[key] };
      const anyOn =
        updated.taskDue ||
        updated.assigned ||
        updated.newMessage ||
        updated.meetingReady ||
        updated.goalMoves ||
        updated.doNotDisturb ||
        updated.morningBrief;
      updated.all = anyOn;
      return { ...d, notifications: updated };
    });
  }, [onUserInteract]);

  const updateVoice = useCallback((patch: Partial<ZekyLiveData['voice']>) => {
    onUserInteract?.();
    setData((d) => ({ ...d, voice: { ...d.voice, ...patch } }));
  }, [onUserInteract]);

  const togglePrivacy = useCallback((key: keyof ZekyLiveData['privacy']) => {
    onUserInteract?.();
    setData((d) => ({ ...d, privacy: { ...d.privacy, [key]: !d.privacy[key] } }));
  }, [onUserInteract]);

  const sendSupportMessage = useCallback((text: string, autoReply?: string) => {
    const clean = text.trim();
    if (!clean) return;
    onUserInteract?.();
    setData((d) => ({
      ...d,
      supportMessages: [
        ...d.supportMessages,
        { id: `sup-u-${Date.now()}`, isSelf: true, text: clean },
      ],
    }));
    const timer = window.setTimeout(() => {
      setData((d) => ({
        ...d,
        supportMessages: [
          ...d.supportMessages,
          {
            id: `sup-a-${Date.now()}`,
            isSelf: false,
            text:
              autoReply ||
              dict.account.supportReplies[d.supportMessages.length % dict.account.supportReplies.length],
          },
        ],
      }));
    }, 950);
    timersRef.current.push(timer);
  }, [dict.account.supportReplies, onUserInteract]);

  const sendSupportVoiceNote = useCallback(() => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      supportMessages: [
        ...d.supportMessages,
        { id: `sup-v-${Date.now()}`, isSelf: true, voiceDuration: '0:05' },
      ],
    }));
  }, [onUserInteract]);

  const openSupportWithQuestion = useCallback((question: string, answer: string) => {
    onUserInteract?.();
    setData((d) => ({
      ...d,
      supportMessages: [
        ...d.supportMessages,
        { id: `sup-q-${Date.now()}`, isSelf: true, text: question },
        { id: `sup-r-${Date.now() + 1}`, isSelf: false, text: answer },
      ],
    }));
    push('support');
  }, [onUserInteract, push]);

  const currentScreenKey: ZekyScreenKey = activeSheet ?? baseScreen;

  const value: ZekyStoreContextValue = useMemo(
    () => ({
      locale,
      isRtl,
      dict,
      data,
      baseScreen,
      activeSheet,
      currentScreenKey,
      slideDir,
      nav,
      resetDemo,
      showFeedback,
      getSpaceName,
      getSpaceStats,
      getPersonalTaskCount,
      getGoalStats,
      getStageStats,
      getProjectStats,
      getOverdueCount,
      getDashboardStats,
      setSelectedDateKey,
      setTasksTab,
      setCalendarView,
      setChatsTab,
      setGoalsTab,
      setProjectsTab,
      setDashboardPeriod,
      setActiveSpaceId,
      openTaskDetail,
      openEventDetail,
      openChat,
      openMeeting,
      openGoal,
      openProject,
      openStage,
      openNewTaskSheet,
      openRecordingWithTitle,
      toggleTaskDone,
      updateTask,
      toggleTaskStep,
      addTaskStep,
      createTask,
      advanceBoardTask,
      toggleVoiceDraftChecked,
      updateVoiceDraft,
      saveVoiceDrafts,
      createEvent,
      updateEvent,
      toggleCalendarField,
      toggleVisibleCalendar,
      sendChatMessage,
      sendChatVoiceNote,
      startOrOpenChat,
      sendHeardTaskToChats,
      toggleCallMuted,
      toggleCallSpeaker,
      addCallParticipants,
      endCall,
      incrementKeyResult,
      linkTasksToGoal,
      createGoal,
      finishRecording,
      toggleMeetingSuggestedTask,
      updateMeetingSuggestedTask,
      addMeetingSuggestedTasks,
      toggleTranscriptTaskLine,
      shareMeetingSummary,
      toggleStageAllTasks,
      createProject,
      createStage,
      setNewSpaceKind,
      toggleNewSpaceLinkJoin,
      setNewProjectTemplate,
      createSpace,
      joinPreviewSpace,
      setActiveRole,
      toggleRolePerm,
      saveProfile,
      updateSettings,
      toggleNotification,
      updateVoice,
      togglePrivacy,
      sendSupportMessage,
      sendSupportVoiceNote,
      openSupportWithQuestion,
    }),
    [
      activeSheet,
      addCallParticipants,
      addMeetingSuggestedTasks,
      addTaskStep,
      advanceBoardTask,
      baseScreen,
      createEvent,
      createGoal,
      createProject,
      createSpace,
      createStage,
      createTask,
      currentScreenKey,
      data,
      dict,
      endCall,
      finishRecording,
      getDashboardStats,
      getGoalStats,
      getOverdueCount,
      getPersonalTaskCount,
      getProjectStats,
      getSpaceName,
      getSpaceStats,
      getStageStats,
      incrementKeyResult,
      isRtl,
      joinPreviewSpace,
      linkTasksToGoal,
      locale,
      nav,
      openChat,
      openEventDetail,
      openGoal,
      openMeeting,
      openNewTaskSheet,
      openProject,
      openRecordingWithTitle,
      openStage,
      openSupportWithQuestion,
      openTaskDetail,
      resetDemo,
      saveProfile,
      saveVoiceDrafts,
      sendChatMessage,
      sendChatVoiceNote,
      sendHeardTaskToChats,
      sendSupportMessage,
      sendSupportVoiceNote,
      setActiveRole,
      setActiveSpaceId,
      setCalendarView,
      setChatsTab,
      setDashboardPeriod,
      setGoalsTab,
      setNewProjectTemplate,
      setNewSpaceKind,
      setProjectsTab,
      setSelectedDateKey,
      setTasksTab,
      shareMeetingSummary,
      showFeedback,
      slideDir,
      startOrOpenChat,
      toggleCalendarField,
      toggleCallMuted,
      toggleCallSpeaker,
      toggleMeetingSuggestedTask,
      toggleNewSpaceLinkJoin,
      toggleNotification,
      togglePrivacy,
      toggleRolePerm,
      toggleStageAllTasks,
      toggleTaskDone,
      toggleTaskStep,
      toggleTranscriptTaskLine,
      toggleVisibleCalendar,
      toggleVoiceDraftChecked,
      updateEvent,
      updateMeetingSuggestedTask,
      updateSettings,
      updateTask,
      updateVoice,
      updateVoiceDraft,
    ]
  );

  return <ZekyStoreContext.Provider value={value}>{children}</ZekyStoreContext.Provider>;
};

export function useZekyStore(): ZekyStoreContextValue {
  const ctx = useContext(ZekyStoreContext);
  if (!ctx) {
    throw new Error('useZekyStore must be used inside ZekyStoreProvider');
  }
  return ctx;
}
