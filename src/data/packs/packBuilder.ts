import {
  ContentPack,
  PackDashboardDataset,
  PackTask,
  PackProjectStage,
} from './types';

export type PackLocale = 'en' | 'ar';

export interface PackSeedInput {
  id: string;
  short: string;
  company: string;
  marketingName: string;
  softwareName: string;
  userRole: string;
  emailDomain: string;
  inviteCode: string;
  phoneNumber: string;
  spaces: [string, string, string];
  joinPreviewName: string;
  mainMeeting: string;
  mainMeetingPlace: string;
  mainGoal: string;
  mainGoalKr1: { label: string; current: number; target: number };
  mainGoalKr2: { label: string; current: number; target: number };
  secondGoal: string;
  doneGoal: string;
  mainProject: string;
  stages: [string, string, string, string, string];
  secondProject: string;
  doneProject: string;
  archiveProject: string;
  // Tasks
  doneMorningTask: string;
  amberQuoteTask: string;
  redOverdueTask: string;
  lavenderPlanTask: string;
  personalTask: string;
  shootTask: string;
  upcoming1: string;
  upcoming2: string;
  upcoming3: string;
  upcoming4: string;
  voiceFirstPart: string;
  voiceSecondPart: string;
  voiceChip1: string;
  voiceTask1Title: string;
  voiceTask2Title: string;
  // Stage task titles (20 tasks across 5 stages — stages 1..5 each get 4 real tasks)
  stageTasks: [
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string]
  ];
  // Meetings (5 meetings)
  meetings: [string, string, string, string, string];
  // Chat
  chatPreview1: string;
  chatPreview2: string;
  chatHeardTaskTitle: string;
  chatMsg1: string;
  chatMsg2: string;
  chatReplies: [string, string, string];
  // Placeholders typed in sheets
  placeholders: {
    newTask: string;
    newEvent: string;
    newGoal: string;
    newProject: string;
    newStage: string;
    newSpace: string;
  };
  // Events
  holiday1: string;
  holiday2: string;
  // Optional overrides for exact verbatim All pack
  userEmailOverride?: string;
  dashboardOverride?: Record<'This week' | 'Month' | '3 months', PackDashboardDataset>;
}

export function buildPackFromSeed(s: PackSeedInput, locale: PackLocale = 'en'): ContentPack {
  const isAr = locale === 'ar';
  const [sp1, sp2, sp3] = s.spaces;
  const userName = isAr ? `${s.short} زيكي` : `${s.short} Zeky`;
  const userEmail = s.userEmailOverride ?? `sara@${s.emailDomain}`;
  const mainMeetingId = 'm-1';

  const makeStage = (
    idx: number,
    title: string,
    dateRange: string,
    startLabel: string,
    endLabel: string,
    owner: string,
    startDay: number,
    spanDays: number,
    archivedDone: number,
    archivedTotal: number
  ): PackProjectStage => ({
    id: `st-${idx + 1}`,
    title,
    dateRange,
    startLabel,
    endLabel,
    owner,
    startDay,
    spanDays,
    archivedDone,
    archivedTotal,
  });

  const dec = isAr ? 'ديسمبر' : 'Dec';
  const nov = isAr ? 'نوفمبر' : 'Nov';
  const oct = isAr ? 'أكتوبر' : 'Oct';
  const jan = isAr ? 'يناير' : 'Jan';

  const stages: PackProjectStage[] = [
    makeStage(0, s.stages[0], `1 - 4 ${dec}`, `1 ${dec}`, `4 ${dec}`, 'Ahmed', 1, 5, 2, 2),
    makeStage(1, s.stages[1], `4 - 8 ${dec}`, `4 ${dec}`, `8 ${dec}`, 'Mona', 4, 5, 2, 2),
    makeStage(2, s.stages[2], `8 - 14 ${dec}`, `8 ${dec}`, `14 ${dec}`, 'Mona', 8, 7, 1, 2),
    makeStage(3, s.stages[3], `14 - 20 ${dec}`, `14 ${dec}`, `20 ${dec}`, 'Karim', 14, 6, 0, 1),
    makeStage(4, s.stages[4], `20 - 24 ${dec}`, `20 ${dec}`, `24 ${dec}`, 'You', 20, 5, 0, 1),
  ];

  // Real seeded tasks (20+ real tasks: Nov 30 .. Dec 6 + null, all 5 stages have 4 tasks each)
  const tasks: PackTask[] = [
    // Today (6 tasks shown on Tasks › Today & Timeline)
    {
      id: 't-main',
      title: s.mainMeeting,
      subLabel: isAr ? 'مع أحمد ومنى، ساعة واحدة' : `With Ahmed and Mona, 1 hour`,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-1',
      goalId: 'g-1',
      boardColumn: 'doing',
      dateKey: '2026-12-02',
      time: '11:00',
      durationMin: 60,
      assignee: 'You',
      tone: 'blue',
      done: false,
      hasVoiceNote: true,
      voiceNoteTime: '08:42',
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [
        { id: 'step-1', title: isAr ? 'تجهيز العرض' : 'Prepare the deck', done: true },
        { id: 'step-2', title: isAr ? 'مراجعة الأسعار' : 'Check the prices', done: false },
      ],
    },
    {
      id: 't-done-morning',
      title: s.doneMorningTask,
      subLabel: 'Done',
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-1',
      goalId: 'g-1',
      boardColumn: 'done',
      dateKey: '2026-12-02',
      time: '09:10',
      durationMin: 30,
      assignee: 'You',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [{ id: 'dm-1', title: isAr ? 'تأكيد موعد التسليم' : 'Confirm delivery time', done: true }],
    },
    {
      id: 't-quote',
      title: s.amberQuoteTask,
      subLabel: isAr ? `${sp2}، خلال 3 ساعات` : `${sp2}, due in 3 hours`,
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-2',
      goalId: 'g-1',
      boardColumn: 'doing',
      dateKey: '2026-12-02',
      time: '13:30',
      durationMin: 45,
      assignee: 'Ahmed',
      tone: 'amber',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [
        { id: 'q-1', title: isAr ? 'التحقق من البنود' : 'Verify line items', done: true },
        { id: 'q-2', title: isAr ? 'إرفاق الملف المحدّث' : 'Attach updated sheet', done: false },
      ],
    },
    {
      id: 't-overdue',
      title: s.redOverdueTask,
      subLabel: isAr ? 'متأخرة منذ الأمس' : 'Late since yesterday',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      goalId: 'g-1',
      boardColumn: 'todo',
      dateKey: '2026-12-01', // Before NOW (2026-12-02 10:20) -> Overdue 1 live!
      time: '16:00',
      durationMin: 30,
      assignee: 'Ahmed',
      tone: 'red',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [{ id: 'ov-1', title: isAr ? 'مراجعة المسودة النهائية' : 'Review final draft', done: false }],
    },
    {
      id: 't-plan',
      title: s.lavenderPlanTask,
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-2',
      goalId: 'g-2',
      boardColumn: 'todo',
      dateKey: '2026-12-02',
      time: '17:30',
      durationMin: 45,
      assignee: 'Mona',
      tone: 'lavender',
      done: false,
      reminder: '1 hour before',
      repeat: 'Weekly',
      steps: [{ id: 'pl-1', title: isAr ? 'تحديث قائمة الأسبوع القادم' : 'Update next week list', done: false }],
    },
    {
      id: 't-personal',
      title: s.personalTask,
      subLabel: isAr ? 'شخصي' : 'Personal',
      spaceId: 'personal',
      dateKey: null,
      time: null,
      assignee: 'You',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    // Upcoming tasks across Dec 3..Dec 6
    {
      id: 't-shoot',
      title: s.shootTask,
      subLabel: isAr ? 'غداً' : 'Tomorrow',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-03',
      time: '10:00',
      durationMin: 60,
      assignee: 'Karim',
      tone: 'blue',
      done: false,
      reminder: '1 hour before',
      repeat: 'Never',
      steps: [{ id: 'sh-1', title: isAr ? 'مراجعة قائمة التجهيز' : 'Check setup checklist', done: false }],
    },
    {
      id: 't-up-1',
      title: s.upcoming1,
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      boardColumn: 'doing',
      dateKey: '2026-12-03',
      time: '15:00',
      assignee: 'Mona',
      tone: 'lavender',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-up-2',
      title: s.upcoming2,
      subLabel: sp2,
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-04',
      time: '11:30',
      assignee: 'Nour',
      tone: 'amber',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-up-3',
      title: s.upcoming3,
      subLabel: sp3,
      spaceId: 'sp-3',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'todo',
      dateKey: '2026-12-05',
      time: '12:00',
      assignee: 'Omar',
      tone: 'lavender',
      done: false,
      reminder: '1 day before',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-up-4',
      title: s.upcoming4,
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'todo',
      dateKey: '2026-12-06',
      time: '14:00',
      assignee: 'You',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    // Done tasks across Nov 30 & Dec 1 (so every strip day has >= 1 item & Done >= 4)
    {
      id: 't-done-2',
      title: s.stageTasks[0][0],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-1',
      boardColumn: 'done',
      dateKey: '2026-11-30',
      time: '10:00',
      assignee: 'Ahmed',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-done-3',
      title: s.stageTasks[0][1],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-1',
      boardColumn: 'done',
      dateKey: '2026-11-30',
      time: '14:00',
      assignee: 'Mona',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-done-4',
      title: s.stageTasks[1][0],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-2',
      boardColumn: 'done',
      dateKey: '2026-12-01',
      time: '11:00',
      assignee: 'Mona',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-done-5',
      title: s.stageTasks[1][1],
      subLabel: 'Done',
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-2',
      boardColumn: 'done',
      dateKey: '2026-12-01',
      time: '15:30',
      assignee: 'Karim',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    // Extra stage tasks so Stage 3, 4, 5 each have 3–5 real tasks
    {
      id: 't-st3-1',
      title: s.stageTasks[2][0],
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      boardColumn: 'todo',
      dateKey: '2026-12-08',
      time: '10:30',
      assignee: 'Mona',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st3-2',
      title: s.stageTasks[2][1],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      boardColumn: 'done',
      dateKey: '2026-12-09',
      time: '13:00',
      assignee: 'Ahmed',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st4-1',
      title: s.stageTasks[3][0],
      subLabel: sp2,
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-14',
      time: '10:00',
      assignee: 'Karim',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st4-2',
      title: s.stageTasks[3][1],
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-15',
      time: '12:00',
      assignee: 'Nour',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st5-1',
      title: s.stageTasks[4][0],
      subLabel: sp3,
      spaceId: 'sp-3',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'todo',
      dateKey: '2026-12-20',
      time: '11:00',
      assignee: 'Omar',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st5-2',
      title: s.stageTasks[4][1],
      subLabel: sp3,
      spaceId: 'sp-3',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'done',
      dateKey: '2026-12-21',
      time: '15:00',
      assignee: 'You',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
  ];

  // Compute space archived offsets so initial numbers match 12/20, 5/14, 5/6
  const sp1RealDone = tasks.filter((t) => t.spaceId === 'sp-1' && t.done).length;
  const sp1RealTotal = tasks.filter((t) => t.spaceId === 'sp-1').length;
  const sp2RealDone = tasks.filter((t) => t.spaceId === 'sp-2' && t.done).length;
  const sp2RealTotal = tasks.filter((t) => t.spaceId === 'sp-2').length;
  const sp3RealDone = tasks.filter((t) => t.spaceId === 'sp-3' && t.done).length;
  const sp3RealTotal = tasks.filter((t) => t.spaceId === 'sp-3').length;

  const events = [
    {
      id: 'ev-main',
      title: s.mainMeeting,
      dateKey: '2026-12-02',
      startTime: '11:00',
      endTime: '12:00',
      place: s.mainMeetingPlace,
      people: 'Ahmed, Mona',
      reminder: '15 minutes before',
      calendar: 'work' as const,
      notes: isAr
        ? 'مراجعة المخرجات الرئيسية وجدول الأسبوع القادم قبل الاعتماد.'
        : 'Review key deliverables and next week schedule before signing off.',
      spaceId: 'sp-1',
      isMainMeeting: true,
    },
    {
      id: 'ev-2',
      title: s.meetings[1],
      dateKey: '2026-12-03',
      startTime: '10:00',
      endTime: '10:45',
      place: isAr ? 'مكتب المعادي' : 'Maadi office',
      people: 'Ahmed, Karim',
      reminder: '15 minutes before',
      calendar: 'work' as const,
      notes: isAr ? 'متابعة أسبوعية للبنود المفتوحة.' : 'Weekly check-in on open items.',
      spaceId: 'sp-2',
    },
    {
      id: 'ev-3',
      title: s.meetings[2],
      dateKey: '2026-12-05',
      startTime: '14:00',
      endTime: '15:00',
      place: isAr ? 'مكالمة أونلاين' : 'Online call',
      people: 'Mona, Nour',
      reminder: '1 hour before',
      calendar: 'personal' as const,
      notes: isAr ? 'تنسيق سريع قبل الأسبوع القادم.' : 'Quick alignment before next week.',
      spaceId: 'sp-1',
    },
    {
      id: 'ev-hol-1',
      title: s.holiday1,
      dateKey: '2026-12-12',
      startTime: '09:00',
      endTime: '17:00',
      place: isAr ? 'على مستوى الشركة' : 'Company-wide',
      people: isAr ? 'جميع الموظفين' : 'All staff',
      reminder: '1 day before',
      calendar: 'holidays' as const,
      notes: isAr ? 'إجازة مجدولة للشركة.' : 'Scheduled company holiday.',
      spaceId: 'sp-3',
    },
    {
      id: 'ev-hol-2',
      title: s.holiday2,
      dateKey: '2026-12-25',
      startTime: '09:00',
      endTime: '17:00',
      place: isAr ? 'على مستوى الشركة' : 'Company-wide',
      people: isAr ? 'جميع الموظفين' : 'All staff',
      reminder: '1 day before',
      calendar: 'holidays' as const,
      notes: isAr ? 'عطلة نهاية العام.' : 'Year-end holiday break.',
      spaceId: 'sp-3',
    },
  ];

  const makeMeeting = (
    idx: number,
    title: string,
    dateLabel: string,
    durationMin: number,
    group: 'this-week' | 'last-week'
  ) => ({
    id: idx === 0 ? mainMeetingId : `m-${idx + 1}`,
    title,
    dateLabel,
    durationMin,
    group,
    attendees: ['You', 'Ahmed', 'Mona', 'Karim'],
    keyPoints: isAr
      ? [
          `مواءمة النطاق والأولويات لـ ${title}.`,
          `تأكيد مواعيد المراحل بين ${sp1} و${sp2}.`,
          `تحديد المسؤولين عن المتابعات المستحقة هذا الأسبوع.`,
        ]
      : [
          `Aligned scope and priorities for ${title.toLowerCase()}.`,
          `Confirmed timeline milestones across ${sp1} and ${sp2}.`,
          `Assigned owners for pending follow-ups due this week.`,
        ],
    decisions: isAr
      ? [
          `المضي قدماً في الخطة المعتمدة لـ ${s.mainProject}.`,
          `عقد المتابعة القادمة مع ${sp3} يوم الإثنين الساعة 10:00.`,
        ]
      : [
          `Proceed with the approved plan for ${s.mainProject}.`,
          `Hold the next check-in with ${sp3} on Monday at 10:00.`,
        ],
    suggestedTasks: [
      { id: `${idx}-st-1`, title: s.stageTasks[0][0], assignee: 'You', dateLabel: 'Tomorrow', selected: true },
      { id: `${idx}-st-2`, title: s.stageTasks[1][0], assignee: 'Mona', dateLabel: 'Thu 3 Dec', selected: true },
      { id: `${idx}-st-3`, title: s.stageTasks[2][0], assignee: 'Ahmed', dateLabel: 'Fri 4 Dec', selected: true },
      { id: `${idx}-st-4`, title: s.stageTasks[3][0], assignee: 'Karim', dateLabel: 'Sat 5 Dec', selected: true },
      { id: `${idx}-st-5`, title: s.stageTasks[4][0], assignee: 'Nour', dateLabel: 'Next week', selected: false },
    ],
    transcript: isAr
      ? [
          { id: `${idx}-tr-1`, speaker: 'Ahmed', time: '00:18', text: `لنبدأ ${title} بتحديث الحالة الحالية.` },
          { id: `${idx}-tr-2`, speaker: 'Mona', time: '01:05', text: `سننتهي من ${s.stageTasks[1][0]} بحلول الغد.`, isTask: true, checked: true },
          { id: `${idx}-tr-3`, speaker: 'You', time: '02:14', text: `يرجى إرسال العرض المحدّث إلى ${sp3} قبل الظهر.`, isTask: true, checked: true },
          { id: `${idx}-tr-4`, speaker: 'Karim', time: '03:40', text: `سأتولى ${s.stageTasks[3][0]} بمجرد التأكيد.` },
          { id: `${idx}-tr-5`, speaker: 'Ahmed', time: '04:22', text: `ممتاز، نراجع التقدّم صباح الإثنين.` },
        ]
      : [
          { id: `${idx}-tr-1`, speaker: 'Ahmed', time: '00:18', text: `Let us start ${title.toLowerCase()} with our status update.` },
          { id: `${idx}-tr-2`, speaker: 'Mona', time: '01:05', text: `We will finalize ${s.stageTasks[1][0].toLowerCase()} by tomorrow.`, isTask: true, checked: true },
          { id: `${idx}-tr-3`, speaker: 'You', time: '02:14', text: `Please send the updated deck to ${sp3} before noon.`, isTask: true, checked: true },
          { id: `${idx}-tr-4`, speaker: 'Karim', time: '03:40', text: `I can handle ${s.stageTasks[3][0].toLowerCase()} once confirmed.` },
          { id: `${idx}-tr-5`, speaker: 'Ahmed', time: '04:22', text: `Great, let us review progress on Monday morning.` },
        ],
  });

  const barLabels = isAr
    ? ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']
    : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const ahmedFull = isAr ? 'أحمد علي' : 'Ahmed Ali';
  const monaFull = isAr ? 'منى حسن' : 'Mona Hassan';

  const dashboard: Record<'This week' | 'Month' | '3 months', PackDashboardDataset> =
    s.dashboardOverride ?? {
      'This week': {
        tasksDone: 48,
        onTimePct: 86,
        overdue: 3,
        meetingsRecorded: 5,
        bars: [
          { label: barLabels[0], pct: 38, active: false },
          { label: barLabels[1], pct: 58, active: false },
          { label: barLabels[2], pct: 46, active: false },
          { label: barLabels[3], pct: 92, active: true },
          { label: barLabels[4], pct: 64, active: false },
          { label: barLabels[5], pct: 36, active: false },
          { label: barLabels[6], pct: 28, active: false },
        ],
        team: [
          { id: 'ahmed', name: ahmedFull, done: 14 },
          { id: 'sara', name: userName, done: 12 },
          { id: 'mona', name: monaFull, done: 9 },
        ],
      },
      Month: {
        tasksDone: 186,
        onTimePct: 91,
        overdue: 6,
        meetingsRecorded: 18,
        bars: [
          { label: barLabels[0], pct: 54, active: false },
          { label: barLabels[1], pct: 72, active: false },
          { label: barLabels[2], pct: 80, active: false },
          { label: barLabels[3], pct: 96, active: true },
          { label: barLabels[4], pct: 68, active: false },
          { label: barLabels[5], pct: 48, active: false },
          { label: barLabels[6], pct: 42, active: false },
        ],
        team: [
          { id: 'ahmed', name: ahmedFull, done: 52 },
          { id: 'sara', name: userName, done: 46 },
          { id: 'mona', name: monaFull, done: 39 },
        ],
      },
      '3 months': {
        tasksDone: 524,
        onTimePct: 88,
        overdue: 9,
        meetingsRecorded: 51,
        bars: [
          { label: barLabels[0], pct: 62, active: false },
          { label: barLabels[1], pct: 75, active: false },
          { label: barLabels[2], pct: 70, active: false },
          { label: barLabels[3], pct: 88, active: true },
          { label: barLabels[4], pct: 78, active: false },
          { label: barLabels[5], pct: 58, active: false },
          { label: barLabels[6], pct: 50, active: false },
        ],
        team: [
          { id: 'ahmed', name: ahmedFull, done: 148 },
          { id: 'sara', name: userName, done: 132 },
          { id: 'mona', name: monaFull, done: 118 },
        ],
      },
    };

  return {
    id: s.id,
    short: s.short,
    company: s.company,
    marketingName: s.marketingName,
    softwareName: s.softwareName,
    userName,
    userRole: s.userRole,
    emailDomain: s.emailDomain,
    userEmail,
    userPhone: s.phoneNumber,
    inviteLink: `zeky.app/j/${s.inviteCode}`,
    spaces: [
      {
        id: 'sp-1',
        name: sp1,
        peopleCount: 8,
        kind: 'Work team',
        archivedDone: Math.max(0, 12 - sp1RealDone),
        archivedTotal: Math.max(0, 20 - sp1RealTotal),
        linkJoin: true,
      },
      {
        id: 'sp-2',
        name: sp2,
        peopleCount: 5,
        kind: 'Work team',
        archivedDone: Math.max(0, 5 - sp2RealDone),
        archivedTotal: Math.max(0, 14 - sp2RealTotal),
        linkJoin: true,
      },
      {
        id: 'sp-3',
        name: sp3,
        peopleCount: 3,
        kind: 'Work team',
        archivedDone: Math.max(0, 5 - sp3RealDone),
        archivedTotal: Math.max(0, 6 - sp3RealTotal),
        linkJoin: false,
      },
    ],
    joinPreview: {
      name: s.joinPreviewName,
      peopleCount: 4,
      kind: 'Work team',
    },
    personalArchivedCount: 6, // + 1 real personal task = 7 tasks
    divisions: [
      { id: 'div-1', name: s.marketingName, members: 14, subtitle: isAr ? 'العمليات الرئيسية' : 'Main operations' },
      { id: 'div-2', name: s.softwareName, members: 8, subtitle: isAr ? 'الأنظمة الداخلية' : 'Internal systems' },
    ],
    tasks,
    events,
    meetings: [
      makeMeeting(0, s.meetings[0], isAr ? 'اليوم، 42 دقيقة' : 'Today, 42 minutes', 42, 'this-week'),
      makeMeeting(1, s.meetings[1], isAr ? 'أمس، 28 دقيقة' : 'Yesterday, 28 minutes', 28, 'this-week'),
      makeMeeting(2, s.meetings[2], isAr ? 'الإثنين 30 نوفمبر، 35 دقيقة' : 'Mon 30 Nov, 35 minutes', 35, 'this-week'),
      makeMeeting(3, s.meetings[3], isAr ? 'الخميس 26 نوفمبر، 22 دقيقة' : 'Thu 26 Nov, 22 minutes', 22, 'last-week'),
      makeMeeting(4, s.meetings[4], isAr ? 'الثلاثاء 24 نوفمبر، 48 دقيقة' : 'Tue 24 Nov, 48 minutes', 48, 'last-week'),
    ],
    recordingScript: {
      defaultTitle: s.mainMeeting,
      lines: isAr
        ? [
            { id: 'rec-1', speaker: 'Ahmed', time: '00:04', text: `لنؤكد البنود ذات الأولوية لـ ${s.mainMeeting}.` },
            { id: 'rec-2', speaker: 'Mona', time: '00:08', text: `سأرسل الملفات المحدّثة إلى ${sp1} بحلول الغد.`, isTask: true, checked: true },
            { id: 'rec-3', speaker: 'Karim', time: '00:12', text: `احجز جلسة المراجعة مع ${sp2} يوم الخميس.`, isTask: true, checked: true },
            { id: 'rec-4', speaker: 'You', time: '00:16', text: `متابعة العرض المعلّق قبل نهاية اليوم.`, isTask: true, checked: true },
          ]
        : [
            { id: 'rec-1', speaker: 'Ahmed', time: '00:04', text: `Let us confirm the priority items for ${s.mainMeeting.toLowerCase()}.` },
            { id: 'rec-2', speaker: 'Mona', time: '00:08', text: `I will send the updated files to ${sp1} by tomorrow.`, isTask: true, checked: true },
            { id: 'rec-3', speaker: 'Karim', time: '00:12', text: `Book the review session with ${sp2} for Thursday.`, isTask: true, checked: true },
            { id: 'rec-4', speaker: 'You', time: '00:16', text: `Follow up on the pending quote before end of day.`, isTask: true, checked: true },
          ],
      summaryPoints: isAr
        ? [
            `تمت مراجعة المراحل الرئيسية لمشروع ${s.mainProject}.`,
            `تنسيق مواعيد التسليم بين ${sp1} و${sp2}.`,
            `تأكيد موعد المتابعة القادمة وقائمة المسؤولين.`,
          ]
        : [
            `Reviewed key milestones for ${s.mainProject}.`,
            `Synced handoff dates between ${sp1} and ${sp2}.`,
            `Confirmed next check-in time and owner list.`,
          ],
      decisions: isAr
        ? [
            `تثبيت المستهدفات الحالية لهدف ${s.mainGoal}.`,
            `مشاركة الملخص الأسبوعي تلقائياً مع ${sp3}.`,
          ]
        : [
            `Lock current targets for ${s.mainGoal}.`,
            `Share weekly summary automatically with ${sp3}.`,
          ],
      suggestedTasks: [
        { id: 'rs-1', title: s.stageTasks[0][0], assignee: 'You', dateLabel: 'Tomorrow', selected: true },
        { id: 'rs-2', title: s.stageTasks[1][0], assignee: 'Mona', dateLabel: 'Thu 3 Dec', selected: true },
        { id: 'rs-3', title: s.stageTasks[2][0], assignee: 'Ahmed', dateLabel: 'Fri 4 Dec', selected: true },
        { id: 'rs-4', title: s.stageTasks[3][0], assignee: 'Karim', dateLabel: 'Sat 5 Dec', selected: true },
        { id: 'rs-5', title: s.stageTasks[4][0], assignee: 'Nour', dateLabel: 'Next week', selected: false },
      ],
    },
    chats: [
      {
        id: 'ch-sp1',
        name: sp1,
        kind: 'space',
        participantsLabel: isAr ? '8 أشخاص' : '8 people',
        preview: s.chatPreview1,
        timeLabel: '10:42',
        lastTimestamp: 600,
        unread: 3,
        isMainChannel: true,
        messages: [
          { id: 'cm-1', sender: 'Mona', isSelf: false, text: s.chatMsg1, time: '10:36' },
          { id: 'cm-2', sender: 'Ahmed', isSelf: false, voiceDuration: '0:12', time: '10:38' },
          {
            id: 'cm-3',
            sender: 'Zeky',
            isSelf: false,
            heardTask: {
              title: s.chatHeardTaskTitle,
              meta: isAr ? 'غداً، 11:00' : 'Tomorrow, 11:00',
              dateKey: '2026-12-03',
              time: '11:00',
              assignee: 'Ahmed',
              added: false,
            },
          },
          { id: 'cm-4', sender: 'You', isSelf: true, text: s.chatMsg2, time: '10:41' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-ahmed',
        name: isAr ? 'أحمد علي' : 'Ahmed Ali',
        kind: 'direct',
        preview: s.chatPreview2,
        timeLabel: '10:15',
        lastTimestamp: 500,
        unread: 1,
        isCallThread: true,
        messages: [
          { id: 'ca-1', sender: 'Ahmed', isSelf: false, text: s.chatPreview2, time: '10:15' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-sp2',
        name: sp2,
        kind: 'space',
        participantsLabel: isAr ? '5 أشخاص' : '5 people',
        preview: isAr ? 'أرسل كريم رسالة صوتية' : 'Karim sent a voice message',
        timeLabel: '9:50',
        lastTimestamp: 400,
        unread: 0,
        messages: [
          { id: 'cs-1', sender: 'Karim', isSelf: false, voiceDuration: '0:09', time: '09:50' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-mona',
        name: isAr ? 'منى حسن' : 'Mona Hassan',
        kind: 'direct',
        preview: isAr ? 'شكراً جزيلاً' : 'Thanks so much',
        timeLabel: isAr ? 'أمس' : 'Yesterday',
        lastTimestamp: 300,
        unread: 0,
        messages: [
          { id: 'cmo-1', sender: 'Mona', isSelf: false, text: isAr ? 'شكراً جزيلاً' : 'Thanks so much', time: '16:20' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-sp3',
        name: sp3,
        kind: 'space',
        participantsLabel: isAr ? '3 أشخاص' : '3 people',
        preview: isAr ? 'كتب زيكي 4 مهام من الاجتماع' : 'Zeky wrote 4 tasks from the meeting',
        timeLabel: isAr ? 'أمس' : 'Yesterday',
        lastTimestamp: 200,
        unread: 0,
        messages: [
          {
            id: 'cmg-1',
            sender: 'Omar',
            isSelf: false,
            text: isAr ? 'كتب زيكي 4 مهام من الاجتماع' : 'Zeky wrote 4 tasks from the meeting',
            time: '14:10',
          },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-karim',
        name: isAr ? 'كريم سامي' : 'Karim Samy',
        kind: 'direct',
        preview: isAr ? 'أنا في طريقي' : "I'm on my way",
        timeLabel: isAr ? 'السبت' : 'Saturday',
        lastTimestamp: 100,
        unread: 0,
        messages: [
          { id: 'ck-1', sender: 'Karim', isSelf: false, text: isAr ? 'أنا في طريقي' : "I'm on my way", time: '11:05' },
        ],
        scriptedReplies: s.chatReplies,
      },
    ],
    goals: [
      {
        id: 'g-1',
        title: s.mainGoal,
        subtitle: isAr ? 'الربع الرابع · متبقي 29 يوماً' : 'Q4 · 29 days left',
        owner: 'You',
        measure: 'Percentage',
        dueDate: isAr ? '31 ديسمبر' : '31 December',
        status: 'active',
        archivedDone: 5,
        archivedTotal: 10,
        keyResults: [
          { id: 'kr-1', label: s.mainGoalKr1.label, current: s.mainGoalKr1.current, target: s.mainGoalKr1.target },
          { id: 'kr-2', label: s.mainGoalKr2.label, current: s.mainGoalKr2.current, target: s.mainGoalKr2.target },
        ],
        linkedTaskIds: ['t-main', 't-done-morning', 't-quote', 't-overdue'],
      },
      {
        id: 'g-2',
        title: s.secondGoal,
        subtitle: isAr ? 'الربع الرابع · متبقي 29 يوماً' : 'Q4 · 29 days left',
        owner: 'Mona',
        measure: 'Tasks done',
        dueDate: isAr ? '31 ديسمبر' : '31 December',
        status: 'active',
        archivedDone: 4,
        archivedTotal: 10,
        keyResults: [
          { id: 'kr-3', label: isAr ? 'المراجعات الأسبوعية المنجزة' : 'Weekly reviews completed', current: 3, target: 6 },
        ],
        linkedTaskIds: ['t-plan'],
      },
      {
        id: 'g-3',
        title: s.doneGoal,
        subtitle: isAr ? 'مكتمل الشهر الماضي' : 'Completed last month',
        owner: 'Ahmed',
        measure: 'Percentage',
        dueDate: isAr ? '30 نوفمبر' : '30 November',
        status: 'done',
        archivedDone: 8,
        archivedTotal: 8,
        keyResults: [
          { id: 'kr-4', label: isAr ? 'اعتماد القائمة النهائية' : 'Final checklist signed', current: 10, target: 10 },
        ],
        linkedTaskIds: [],
      },
    ],
    projects: [
      {
        id: 'p-1',
        title: s.mainProject,
        spaceId: 'sp-1',
        dueDate: `24 ${dec}`,
        peopleCount: 6,
        status: 'active',
        stages,
      },
      {
        id: 'p-2',
        title: s.secondProject,
        spaceId: 'sp-2',
        dueDate: `15 ${jan}`,
        peopleCount: 4,
        status: 'active',
        stages: [
          makeStage(10, isAr ? 'الانطلاقة' : 'Kickoff', `1 - 5 ${dec}`, `1 ${dec}`, `5 ${dec}`, 'Ahmed', 1, 5, 1, 2),
          makeStage(11, isAr ? 'الإطلاق' : 'Rollout', `6 - 15 ${dec}`, `6 ${dec}`, `15 ${dec}`, 'Mona', 6, 9, 0, 2),
        ],
      },
      {
        id: 'p-3',
        title: s.doneProject,
        spaceId: 'sp-3',
        dueDate: `20 ${nov}`,
        peopleCount: 5,
        status: 'done',
        stages: [
          makeStage(20, isAr ? 'الملخص' : 'Summary', `1 - 10 ${nov}`, `1 ${nov}`, `10 ${nov}`, 'You', 1, 10, 4, 4),
        ],
      },
      {
        id: 'p-4',
        title: s.archiveProject,
        spaceId: 'sp-1',
        dueDate: `10 ${oct}`,
        peopleCount: 3,
        status: 'archive',
        stages: [
          makeStage(30, isAr ? 'الإغلاق' : 'Wrap-up', `1 - 10 ${oct}`, `1 ${oct}`, `10 ${oct}`, 'Karim', 1, 10, 3, 3),
        ],
      },
    ],
    voiceCommand: {
      firstPart: s.voiceFirstPart,
      secondPart: s.voiceSecondPart,
      chips: [s.voiceChip1, isAr ? 'أحمد' : 'Ahmed'],
      draftTasks: [
        {
          id: 'vt-1',
          title: s.voiceTask1Title,
          dateKey: '2026-12-03',
          dayLabel: 'Tomorrow',
          time: '11:00',
          assignee: 'You',
          spaceId: 'sp-1',
          checked: false,
        },
        {
          id: 'vt-2',
          title: s.voiceTask2Title,
          dateKey: '2026-12-02',
          dayLabel: 'Today',
          time: '17:00',
          assignee: 'Ahmed',
          spaceId: 'sp-1',
          checked: false,
        },
      ],
      lockText: isAr
        ? `يا زيكي، ${s.voiceFirstPart.replace(/[،,]$/, '')}`
        : `Hey Zeky, ${s.voiceFirstPart.charAt(0).toLowerCase()}${s.voiceFirstPart.slice(1).replace(/,$/, '')}`,
    },
    sheetPlaceholders: s.placeholders,
    dashboard,
  };
}
