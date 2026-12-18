export type ZekyBaseScreenId =
  // Home & Tasks (4 base)
  | 'today'
  | 'tasks'
  | 'task-detail'
  | 'listening-lock'
  // Spaces (7 base)
  | 'spaces'
  | 'listening'
  | 'space-marketing'
  | 'people'
  | 'org-mekk'
  | 'roles'
  | 'dashboard'
  // Calendar (4 base)
  | 'calendar-month'
  | 'calendar-day'
  | 'event-details'
  | 'connect-calendar'
  // Chats & Calls (5 base)
  | 'chats'
  | 'chat-empty'
  | 'chat-marketing'
  | 'incoming-call'
  | 'active-call'
  // Goals (3 base)
  | 'goals'
  | 'goal-detail'
  | 'team-progress'
  // Meetings (5 base)
  | 'meetings'
  | 'recording'
  | 'meeting-summary'
  | 'review-tasks'
  | 'transcript'
  // Projects (5 base)
  | 'projects'
  | 'project-stages'
  | 'project-board'
  | 'stage-design'
  | 'project-timeline'
  // Account (8 base)
  | 'account'
  | 'my-details'
  | 'settings'
  | 'notifications'
  | 'your-voice'
  | 'help'
  | 'support'
  | 'privacy';

export type ZekySheetId =
  // Home & Tasks (2 sheets)
  | 'got-it'
  | 'new-task'
  // Spaces (2 sheets)
  | 'new-space'
  | 'join-space'
  // Calendar (1 sheet)
  | 'new-event'
  // Chats & Calls (2 sheets)
  | 'new-chat'
  | 'send-task'
  // Goals (2 sheets)
  | 'new-goal'
  | 'link-task'
  // Meetings (2 sheets)
  | 'who-in-room'
  | 'share-summary'
  // Projects (2 sheets)
  | 'new-project'
  | 'new-stage';

export type ZekyScreenKey = ZekyBaseScreenId | ZekySheetId;

export type ZekyRoleTab = 'Manager' | 'Supervisor' | 'Member';
export type ZekySpaceKind = 'Work team' | 'Family' | 'Project' | 'Friends';
export type ZekyProjectTemplate = 'Blank' | 'Campaign' | 'Launch' | 'Event';
export type ZekyDashboardPeriod = 'This week' | 'Month' | '3 months';
export type ZekyTasksTab = 'Today' | 'Upcoming' | 'Overdue' | 'Done';
export type ZekyChatsTab = 'All' | 'Spaces' | 'Direct';
export type ZekyGoalsTab = 'Mine' | 'Team' | 'Done';
export type ZekyProjectsTab = 'Active' | 'Done' | 'Archive';
export type ZekyCalendarView = 'Month' | 'Week' | 'Day';
export type ZekyBoardColumn = 'todo' | 'doing' | 'done';
export type ZekyWeekStart = 'Saturday' | 'Sunday' | 'Monday';
export type ZekyTimeFormat = '12 hour' | '24 hour';

export interface RolePermissionState {
  addTasks: boolean;
  assignTasks: boolean;
  deleteOthers: boolean;
  invitePeople: boolean;
  changeRoles: boolean;
  seeDashboard: boolean;
  manageBilling: boolean;
}

export const DARK_SCREENS = new Set<ZekyBaseScreenId>([
  'listening',
  'listening-lock',
  'incoming-call',
  'active-call',
  'recording',
  'your-voice',
]);

export const TAB_BAR_SCREENS = new Set<ZekyBaseScreenId>([
  'today',
  'tasks',
  'spaces',
  'space-marketing',
  'account',
]);

export const SHEET_PARENT_MAP: Record<ZekySheetId, ZekyBaseScreenId> = {
  'got-it': 'today',
  'new-task': 'tasks',
  'new-space': 'spaces',
  'join-space': 'spaces',
  'new-event': 'calendar-month',
  'new-chat': 'chats',
  'send-task': 'chat-marketing',
  'new-goal': 'goals',
  'link-task': 'goal-detail',
  'who-in-room': 'meetings',
  'share-summary': 'meeting-summary',
  'new-project': 'projects',
  'new-stage': 'project-stages',
};

export function isSheetId(key: ZekyScreenKey): key is ZekySheetId {
  return key in SHEET_PARENT_MAP;
}

export interface ZekyNavActions {
  push: (screen: ZekyBaseScreenId) => void;
  pop: () => void;
  replace: (screen: ZekyBaseScreenId) => void;
  resetToTab: (screen: ZekyBaseScreenId) => void;
  openSheet: (sheet: ZekySheetId) => void;
  closeSheet: () => void;
  jumpToKey: (key: ZekyScreenKey) => void;
}
