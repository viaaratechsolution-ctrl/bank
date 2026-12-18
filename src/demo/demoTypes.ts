export type DemoScreenId =
  | 'home'
  | 'tasks'
  | 'task-details'
  | 'create-task'
  | 'my-task'
  | 'team-chat'
  | 'performance';

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'overdue';
export type TaskStatusFilter = 'all' | 'in-progress' | 'completed' | 'pending';
export type PerformancePeriod = 'all' | 'today' | 'week' | 'month';
export type TaskTypeMode = 'task' | 'appointment' | 'todo';

export interface LocalizedText {
  ar: string;
  en: string;
  fr?: string;
  es?: string;
}

export type BilingualText = LocalizedText;

export type IndustryIconKey =
  | 'building2'
  | 'coffee'
  | 'stethoscope'
  | 'sparkles'
  | 'utensils'
  | 'graduationCap'
  | 'hotel'
  | 'wrench'
  | 'shieldCheck'
  | 'landmark';

export type TabIconKey =
  | 'layoutGrid'
  | 'listChecks'
  | 'fileCheck2'
  | 'filePlus2'
  | 'clipboardCheck'
  | 'messagesSquare'
  | 'trendingUp';

export interface IndustryTabConfig {
  id: DemoScreenId;
  num: string;
  icon: TabIconKey;
  title: BilingualText;
  description: BilingualText;
}

export interface IndustryGroupFilter {
  id: string;
  label: BilingualText;
}

export interface IndustryCategoryDef {
  id: string;
  prefix: string;
  label: BilingualText;
  defaultUnitCode: string;
}

export interface IndustryTeamMember {
  id: string;
  name: BilingualText;
  role: BilingualText;
  initials: string;
  avatar?: string;
  baseCompleted: number;
  baseTotal: number;
}

export interface TaskChecklistStep {
  id: string;
  label: BilingualText;
  done: boolean;
}

export interface TaskComment {
  id: string;
  author: BilingualText;
  text: BilingualText;
  time: BilingualText;
}

export interface TaskAttachment {
  id: string;
  name: string;
  type: 'PDF' | 'DOC' | 'IMG';
  size: string;
}

export interface IndustryTaskConfig {
  id: string;
  title: BilingualText;
  description: BilingualText;
  groupId: string;
  categoryId: string;
  refCode: string;
  unitOrItemCode: string;
  entityLabel: BilingualText;
  locationLabel: BilingualText;
  assigneeId: string;
  assignedById: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueOffsetDays: number;
  createdOffsetDays: number;
  taskType?: TaskTypeMode;
  steps: TaskChecklistStep[];
  attachments?: TaskAttachment[];
  comments?: TaskComment[];
  remindersCount?: number;
}

export interface IndustryChatMessageConfig {
  id: string;
  senderId: string;
  isSelf?: boolean;
  text?: BilingualText;
  attachedTaskId?: string;
  time: BilingualText;
}

export interface IndustryKpiConfig {
  id: string;
  label: BilingualText;
  baseValue: number;
  unit: string;
  trend: BilingualText;
  stepDelta: number;
}

export interface IndustryNotificationConfig {
  id: string;
  title: BilingualText;
  time: BilingualText;
  taskId: string;
  unread: boolean;
}

export interface ZekyIndustryProjectDef {
  id: string;
  title: LocalizedText;
  dueMonth: number;
  dueDay: number;
  stages: {
    id: string;
    title: LocalizedText;
    doneCount: number;
    totalCount: number;
    startMonth: number;
    startDay: number;
    endDay: number;
  }[];
}

export interface ZekyIndustryGoalDef {
  id: string;
  title: LocalizedText;
  subtitleDays: number;
  tab: 'mine' | 'team' | 'done';
  tasksDone: number;
  tasksTotal: number;
  keyResults: {
    id: string;
    label: LocalizedText;
    valueLabel: LocalizedText;
  }[];
}

export interface ZekyIndustryExtras {
  invitedMember?: {
    name: LocalizedText;
    role: LocalizedText;
  };
  listeningPrompt?: {
    main: LocalizedText;
    tail: LocalizedText;
    when: LocalizedText;
    person: LocalizedText;
  };
  projects?: ZekyIndustryProjectDef[];
  goals?: ZekyIndustryGoalDef[];
}

export interface IndustryConfig {
  slug: string;
  name: BilingualText;
  shortDesc: BilingualText;
  icon: IndustryIconKey;
  seo: {
    title: BilingualText;
    description: BilingualText;
    ogImage: string;
  };
  hero: {
    label: BilingualText;
    title: BilingualText;
    highlight: BilingualText;
    description: BilingualText;
  };
  trySteps: [BilingualText, BilingualText, BilingualText];
  tabs: IndustryTabConfig[];
  workspace: {
    name: BilingualText;
    subtitle: BilingualText;
    streakDays: number;
    aiInsight: BilingualText;
    quickActionTemplates: {
      title: BilingualText;
      categoryId: string;
      groupId: string;
    }[];
  };
  filters: {
    groups: IndustryGroupFilter[];
    statuses: { id: TaskStatusFilter; label: BilingualText }[];
  };
  categories: IndustryCategoryDef[];
  team: IndustryTeamMember[];
  tasks: IndustryTaskConfig[];
  chat: IndustryChatMessageConfig[];
  scriptedReplies: { senderId: string; text: BilingualText }[];
  kpis: IndustryKpiConfig[];
  notifications: IndustryNotificationConfig[];
  zeky?: ZekyIndustryExtras;
}

export interface RuntimeTask extends IndustryTaskConfig {
  progress: number;
  hasReminder: boolean;
  hasAlarm: boolean;
  notes: TaskComment[];
}

export interface RuntimeMessage extends IndustryChatMessageConfig {
  read?: boolean;
}
