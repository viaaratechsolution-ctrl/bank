import {
  ZekyBoardColumn,
  ZekyDashboardPeriod,
  ZekySpaceKind,
} from '../../demo/app/types';

export interface PackTaskStep {
  id: string;
  title: string;
  done: boolean;
}

export interface PackTask {
  id: string;
  title: string;
  subLabel?: string; // optional override for timeline/subtitle
  spaceId: string;
  projectId?: string;
  stageId?: string;
  goalId?: string;
  boardColumn?: ZekyBoardColumn;
  dateKey: string | null; // null = "No time set" / Any
  time: string | null; // "HH:MM" 24h or null
  durationMin?: number;
  assignee: string; // e.g. "You", "Ahmed", "Mona", "Karim", "Nour"
  tone: 'blue' | 'amber' | 'red' | 'lavender' | 'gray';
  done: boolean;
  hasVoiceNote?: boolean;
  voiceNoteTime?: string; // e.g. "08:42"
  reminder: string;
  repeat: string;
  steps: PackTaskStep[];
}

export interface PackEvent {
  id: string;
  title: string;
  dateKey: string;
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  place: string;
  people: string;
  reminder: string;
  calendar: 'work' | 'personal' | 'holidays';
  notes: string;
  spaceId: string;
  isMainMeeting?: boolean;
}

export interface PackSpace {
  id: string;
  name: string;
  peopleCount: number;
  kind: ZekySpaceKind;
  archivedDone: number;
  archivedTotal: number;
  linkJoin?: boolean;
}

export interface PackChatMessage {
  id: string;
  sender: string;
  isSelf: boolean;
  text?: string;
  voiceDuration?: string; // e.g. "0:12"
  heardTask?: {
    title: string;
    meta: string;
    dateKey: string;
    time: string;
    assignee: string;
    added: boolean;
  };
  time?: string;
}

export interface PackChatThread {
  id: string;
  name: string;
  kind: 'space' | 'direct';
  participantsLabel?: string;
  preview: string;
  timeLabel: string;
  lastTimestamp: number;
  unread: number;
  messages: PackChatMessage[];
  scriptedReplies: string[];
  isMainChannel?: boolean;
  isCallThread?: boolean;
}

export interface PackGoalKeyResult {
  id: string;
  label: string;
  current: number;
  target: number;
  unit?: string;
}

export interface PackGoal {
  id: string;
  title: string;
  subtitle: string;
  owner: string;
  measure: string;
  dueDate: string;
  status: 'active' | 'done';
  archivedDone: number;
  archivedTotal: number;
  keyResults: PackGoalKeyResult[];
  linkedTaskIds: string[];
}

export interface PackMeetingSuggestedTask {
  id: string;
  title: string;
  assignee: string;
  dateLabel: string;
  selected: boolean;
}

export interface PackTranscriptLine {
  id: string;
  speaker: string;
  time: string;
  text: string;
  isTask?: boolean;
  checked?: boolean;
}

export interface PackMeeting {
  id: string;
  title: string;
  dateLabel: string;
  durationMin: number;
  group: 'this-week' | 'last-week';
  attendees: string[];
  keyPoints: string[];
  decisions: string[];
  suggestedTasks: PackMeetingSuggestedTask[];
  transcript: PackTranscriptLine[];
}

export interface PackProjectStage {
  id: string;
  title: string;
  dateRange: string;
  startLabel: string;
  endLabel: string;
  owner: string;
  startDay: number; // for timeline positioning (1..28)
  spanDays: number;
  archivedDone: number;
  archivedTotal: number;
}

export interface PackProject {
  id: string;
  title: string;
  spaceId: string;
  dueDate: string;
  peopleCount: number;
  status: 'active' | 'done' | 'archive';
  stages: PackProjectStage[];
}

export interface PackDashboardDataset {
  tasksDone: number;
  onTimePct: number;
  overdue: number;
  meetingsRecorded: number;
  bars: { label: string; pct: number; active: boolean }[];
  team: { id: string; name: string; done: number }[];
}

export interface PackVoiceDraftTask {
  id: string;
  title: string;
  dateKey: string;
  dayLabel: string;
  time: string;
  assignee: string;
  spaceId: string;
  checked: boolean;
}

export interface PackDivision {
  id: string;
  name: string;
  members: number;
  subtitle: string;
}

export interface ContentPack {
  id: string;
  short: string;
  company: string;
  marketingName: string;
  softwareName: string;
  userName: string;
  userRole: string;
  emailDomain: string;
  userEmail: string;
  userPhone: string;
  inviteLink: string;
  spaces: PackSpace[];
  joinPreview: {
    name: string;
    peopleCount: number;
    kind: ZekySpaceKind;
  };
  personalArchivedCount: number;
  divisions: PackDivision[];
  tasks: PackTask[];
  events: PackEvent[];
  meetings: PackMeeting[];
  recordingScript: {
    defaultTitle: string;
    lines: PackTranscriptLine[];
    summaryPoints: string[];
    decisions: string[];
    suggestedTasks: PackMeetingSuggestedTask[];
  };
  chats: PackChatThread[];
  goals: PackGoal[];
  projects: PackProject[];
  voiceCommand: {
    firstPart: string;
    secondPart: string;
    chips: [string, string];
    draftTasks: [PackVoiceDraftTask, PackVoiceDraftTask];
    lockText: string;
  };
  sheetPlaceholders: {
    newTask: string;
    newEvent: string;
    newGoal: string;
    newProject: string;
    newStage: string;
    newSpace: string;
  };
  dashboard: Record<ZekyDashboardPeriod, PackDashboardDataset>;
}
