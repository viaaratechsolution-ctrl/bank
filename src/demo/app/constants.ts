import { ZekyRoleTab, ZekyTimeFormat, ZekyWeekStart } from './types';

export const NOW_DATE_KEY = '2026-12-02'; // Wednesday 2 December
export const NOW_DAY = 2; // 2 December
export const NOW_MINUTES = 10 * 60 + 20; // 10:20 AM

export const FIXED_PEOPLE = [
  { id: 'sara', firstName: 'Sara', fullName: 'Sara', role: 'Manager' as ZekyRoleTab, initials: 'SZ', isSelf: true },
  { id: 'ahmed', firstName: 'Ahmed', fullName: 'Ahmed Ali', role: 'Supervisor' as ZekyRoleTab, initials: 'AA' },
  { id: 'mona', firstName: 'Mona', fullName: 'Mona Hassan', role: 'Member' as ZekyRoleTab, initials: 'MH' },
  { id: 'karim', firstName: 'Karim', fullName: 'Karim Samy', role: 'Member' as ZekyRoleTab, initials: 'KS' },
  { id: 'nour', firstName: 'Nour', fullName: 'Nour Khaled', role: 'Member' as ZekyRoleTab, initials: 'NK' },
  { id: 'omar', firstName: 'Omar', fullName: 'Omar Adel', role: 'Member' as ZekyRoleTab, initials: 'OA' },
];

export const ROLE_TABS: ZekyRoleTab[] = ['Manager', 'Supervisor', 'Member'];

export const REMINDER_PRESETS = [
  '15 minutes before',
  '5 minutes before',
  '1 hour before',
  '1 day before',
  'Never',
];

export const REPEAT_PRESETS = ['Never', 'Daily', 'Weekly', 'Monthly'];

export const TIME_PRESETS = ['09:00', '10:00', '11:00', '13:30', '15:00', '17:00', '17:30'];

export const DAY_PRESETS = [
  { key: '2026-11-30', label: 'Monday 30 November', short: 'Mon 30 Nov' },
  { key: '2026-12-01', label: 'Yesterday', short: 'Yesterday' },
  { key: '2026-12-02', label: 'Today', short: 'Today' },
  { key: '2026-12-03', label: 'Tomorrow', short: 'Tomorrow' },
  { key: '2026-12-04', label: 'Friday 4 December', short: 'Fri 4 Dec' },
  { key: '2026-12-05', label: 'Saturday 5 December', short: 'Sat 5 Dec' },
  { key: '2026-12-06', label: 'Sunday 6 December', short: 'Sun 6 Dec' },
];

export const LANGUAGE_PRESETS = ['English', 'Arabic', 'French', 'Spanish'];
export const APPEARANCE_PRESETS = ['Light', 'Dark', 'System'];
export const WEEK_START_PRESETS: ZekyWeekStart[] = ['Saturday', 'Sunday', 'Monday'];
export const TIME_FORMAT_PRESETS: ZekyTimeFormat[] = ['12 hour', '24 hour'];
export const DEFAULT_REMINDER_TIME_PRESETS = ['08:00', '09:00', '10:00', '12:00'];
export const ACCENT_PRESETS = ['Egyptian English', 'US English', 'UK English', 'Egyptian Arabic'];

export const GOAL_MEASURE_PRESETS = ['Percentage', 'Number', 'Tasks done', 'Currency'];
export const GOAL_DUE_PRESETS = ['31 December', '15 January', '31 January', '31 March'];
export const PROJECT_DUE_PRESETS = ['15 January', '31 January', '15 February', '1 March'];
export const STAGE_DATE_PRESETS = ['1 Dec', '5 Dec', '10 Dec', '15 Dec', '20 Dec'];

export const VALID_JOIN_CODES = ['T5WQ4821'];
export const DEFAULT_JOIN_CODE = 'T5WQ4821';

export const HELP_FAQS = [
  {
    id: 'faq-voice',
    question: 'How do I add a task by voice?',
    answer: 'Hold the Talk pill at the bottom of any screen and say what you need, including a date or person. Zeky turns it into tasks automatically.',
  },
  {
    id: 'faq-voice-print',
    question: 'How does Zeky know my voice?',
    answer: 'Your voice print is stored only on your phone so Zeky only responds to you. You can re-record or delete it anytime from Account › Your voice.',
  },
  {
    id: 'faq-invite',
    question: 'How do I invite my team?',
    answer: 'Open your Space, tap People, then copy the invite link or share the 8-character join code with your teammates.',
  },
  {
    id: 'faq-meeting',
    question: 'How do I record a meeting?',
    answer: 'Go to Meetings inside your Space and tap Record. Zeky writes the transcript, key points, decisions, and suggested tasks live.',
  },
  {
    id: 'faq-plan',
    question: 'How do I change my plan?',
    answer: 'Open Account and tap Manage on your Teams plan card to view billing options and seats.',
  },
];

export const SUPPORT_AGENT_REPLIES = [
  'Got it. Our team has logged your message and will follow up shortly.',
  'Open Account › Your voice and toggle "Listen when the phone is locked" to test hands-free mode.',
  'Everything looks synced on our side. Let us know if you need anything else.',
  'Thanks for the feedback! I have shared it with the product team.',
];

export const SUPPORT_INITIAL_MESSAGES = [
  {
    id: 'sup-1',
    isSelf: false,
    text: 'Hi Sara, this is Nada from the Zeky team. How can I help?',
  },
  {
    id: 'sup-2',
    isSelf: true,
    text: 'Zeky does not hear me when the phone is locked',
  },
  {
    id: 'sup-3',
    isSelf: false,
    text: 'Got it. Open "Your voice" from Account and turn on "Listen when the phone is locked".',
  },
  {
    id: 'sup-4',
    isSelf: false,
    text: 'If it still does not work, record your voice again somewhere quiet.',
  },
  {
    id: 'sup-5',
    isSelf: true,
    text: 'That worked, thank you',
  },
  {
    id: 'sup-6',
    isSelf: false,
    text: 'Any time.',
  },
];

export const UI_LABELS = {
  holdToTalk: 'Hold to talk',
  listening: 'Listening',
  nothingHere: 'Nothing here',
  copied: 'Copied',
  added: 'Added',
  addStep: 'Add step',
  markAsDone: 'Mark as done',
  saveBoth: 'Save both',
  edit: 'Edit',
  done: 'Done',
  addTask: 'Add task',
  addEvent: 'Add event',
  addGoal: 'Add goal',
  addStage: 'Add stage',
  createSpace: 'Create space',
  createProject: 'Create project',
  join: 'Join',
  pasteInviteLink: 'Paste an invite link',
  recordMeetingBtn: 'Record this meeting with Zeky',
  teamsPlanTitle: 'Teams plan',
  teamsPlanSub: 'Renews 2 December 2027',
  manage: 'Manage',
  inviteFriends: 'Invite friends',
  freeMonth: 'Free month',
  logOut: 'Log out',
  deleteAccount: 'Delete my account',
  deleteVoicePrint: 'Delete my voice print',
  recordVoiceAgain: 'Record my voice again',
  testVoice: 'Test that Zeky hears me',
  deleteAllRecordings: 'Delete all my recordings',
  supportTimestamp: 'Today, 10:12 AM. We reply within 5 minutes.',
  privacyBannerTitle: 'Your voice is yours',
  privacyBannerBody: 'The voice print stays on your phone. Recordings are deleted as soon as the task is written.',
};

export const MONTH_DAYS_DEC_2026 = Array.from({ length: 31 }, (_, i) => i + 1);

export const STRIP_DAYS = [
  { dateKey: '2026-11-30', dayNum: 30, weekday: 'Mon', letter: 'M' },
  { dateKey: '2026-12-01', dayNum: 1, weekday: 'Tue', letter: 'T' },
  { dateKey: '2026-12-02', dayNum: 2, weekday: 'Wed', letter: 'W' },
  { dateKey: '2026-12-03', dayNum: 3, weekday: 'Thu', letter: 'T' },
  { dateKey: '2026-12-04', dayNum: 4, weekday: 'Fri', letter: 'F' },
  { dateKey: '2026-12-05', dayNum: 5, weekday: 'Sat', letter: 'S' },
  { dateKey: '2026-12-06', dayNum: 6, weekday: 'Sun', letter: 'S' },
];
