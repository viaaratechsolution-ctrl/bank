import type { PackLocale } from '../../../data/packs/packBuilder';
import type {
  ZekyCalendarView,
  ZekyChatsTab,
  ZekyDashboardPeriod,
  ZekyGoalsTab,
  ZekyProjectTemplate,
  ZekyProjectsTab,
  ZekyRoleTab,
  ZekySpaceKind,
  ZekyTasksTab,
  ZekyTimeFormat,
  ZekyWeekStart,
} from '../types';

export interface PhoneFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PhoneSupportMessage {
  id: string;
  isSelf: boolean;
  text: string;
}

export interface PhoneDict {
  locale: PackLocale;
  isRtl: boolean;
  tabs: {
    today: string;
    tasks: string;
    spaces: string;
    account: string;
  };
  holdToTalk: string;
  common: {
    back: string;
    close: string;
    closeSheet: string;
    clearSearch: string;
    searchByName: string;
    search: string;
    edit: string;
    done: string;
    save: string;
    cancel: string;
    add: string;
    added: string;
    copied: string;
    copy: string;
    copyLink: string;
    share: string;
    send: string;
    join: string;
    next: string;
    yes: string;
    no: string;
    all: string;
    none: string;
    personal: string;
    team: string;
    you: string;
    nothingHere: string;
    peopleCount: (n: number) => string;
    tasksDoneOf: (done: number, total: number) => string;
    tasksCount: (n: number) => string;
    moreCount: (n: number) => string;
    minutesCount: (n: number) => string;
    daysLeft: (n: number) => string;
    now: string;
    today: string;
    tomorrow: string;
    yesterday: string;
    any: string;
    noTimeSet: string;
    lateSinceYesterday: string;
    markAsDone: string;
    completed: string;
    addStep: string;
    saveBoth: string;
    listening: string;
    heyZeky: string;
    playVoiceNote: string;
    pauseVoiceNote: string;
  };
  feedback: {
    addedTwoTasks: string;
    eventAdded: string;
    taskSent: string;
    linkedTasks: (n: number) => string;
    goalAdded: string;
    projectCreated: string;
    stageAdded: string;
    spaceCreated: string;
    joinedSpace: string;
    saved: string;
    sentSummary: string;
    copied: string;
    taskAdded: string;
    addedTasks: (n: number) => string;
    allRecordingsDeleted: string;
    voicePrintDeleted: string;
    recordingVoice: string;
    zekyHeardYou: string;
    loggedOutDemo: string;
    accountProtectedDemo: string;
  };
  home: {
    todayTitle: string;
    nextUp: string;
    overdue: string;
    dueToday: string;
    doneToday: string;
    personal: string;
    seeAll: string;
    yourSpaces: string;
    meetings: string;
    calendar: string;
    chats: string;
    goals: string;
    projects: string;
    gotItTitle: string;
    gotItTwoTasks: string;
    checkBeforeSave: string;
    gotItSubtitle: string;
    addBoth: string;
    tasksTitle: string;
    tasksTabs: Record<ZekyTasksTab, string>;
    morning: string;
    afternoon: string;
    anytime: string;
    timeline: string;
    noTasksToday: string;
    noUpcoming: string;
    noDone: string;
    noTasksDay: string;
    taskDetailTitle: string;
    who: string;
    assignedTo: string;
    when: string;
    space: string;
    project: string;
    reminder: string;
    repeat: string;
    steps: string;
    newStepPlaceholder: string;
    voiceNote: string;
    youSaidItAt: (time: string) => string;
    withPeople: (people: string) => string;
    atWord: string;
    notifications: string;
    openCalendar: string;
    more: string;
    newTaskTitle: string;
    addTask: string;
    dictateTask: string;
    taskNamePlaceholder: string;
    pickTime: string;
    lockTime: string;
    lockDate: string;
    friShort: string;
    listeningOnLock: string;
    listeningSubtitle: string;
    gotItBtn: string;
    cancelBtn: string;
    sayTaskHint: string;
    stopListening: string;
    zekyIsListening: string;
  };
  spaces: {
    title: string;
    joinWithCode: string;
    newSpace: string;
    personalRow: string;
    personalSub: (n: number) => string;
    dashboard: string;
    people: string;
    roles: string;
    organization: string;
    meetings: string;
    goals: string;
    projects: string;
    calendar: string;
    chats: string;
    thisSpace: string;
    openTasks: string;
    invite: string;
    invitePeople: string;
    inviteLink: string;
    joinCode: string;
    membersCount: (n: number) => string;
    rolesTitle: string;
    roleTabs: Record<ZekyRoleTab, string>;
    roleSubtitle: Record<ZekyRoleTab, string>;
    rolePerms: {
      addTasks: string;
      assignTasks: string;
      deleteOthers: string;
      invitePeople: string;
      changeRoles: string;
      seeDashboard: string;
      manageBilling: string;
    };
    dashboardTitle: string;
    dashboardPeriods: Record<ZekyDashboardPeriod, string>;
    tasksDoneLabel: string;
    onTimeLabel: string;
    overdueLabel: string;
    meetingsLabel: string;
    thisWeekChart: string;
    topTeam: string;
    newSpaceTitle: string;
    spaceNameLabel: string;
    spaceKindLabel: string;
    linkJoinLabel: string;
    linkJoinSub: string;
    createSpace: string;
    joinSpaceTitle: string;
    pasteInviteLink: string;
    codePlaceholder: string;
    invalidCode: string;
    tryCodeHint: string;
    foundSpace: string;
    listeningTitle: string;
    listeningHint: string;
    tapToFinish: string;
    divisionsSub: string;
    headOffice: string;
    justYou: string;
    myPersonalTasks: string;
    joinASpace: string;
    typeInstead: string;
    confirm: string;
    chatTile: string;
    inCompanyDone: (count: number, company: string, done: number, total: number) => string;
    todayInSpace: (name: string) => string;
    peopleInSpace: (count: number, name: string) => string;
    seatsCount: (spaces: number, seats: number) => string;
    permsAccess: string;
    liveTeamNumbers: string;
    divisions: string;
    addCompany: string;
    finishedOnTime: string;
    meetingsRecorded: string;
    donePerDay: string;
    doneCount: (n: number) => string;
    name: string;
    kind: string;
    enterCodeSub: string;
    inShortPeople: (short: string, count: number) => string;
  };
  calendar: {
    title: string;
    views: Record<ZekyCalendarView, string>;
    todayBtn: string;
    connect: string;
    newEvent: string;
    searchCalendar: string;
    searchEventsOrTasks: string;
    december: string;
    searchResults: string;
    itemsCount: (n: number) => string;
    toWord: string;
    withLabel: (people: string) => string;
    time: string;
    place: string;
    people: string;
    office: string;
    dayLabel: string;
    eventTitle: string;
    voiceInput: string;
    calendarSettings: string;
    eventNotes: string;
    recordMeetingSub: string;
    eventDetailsTitle: string;
    when: string;
    where: string;
    who: string;
    reminder: string;
    calendarLabel: string;
    notes: string;
    notesPlaceholder: string;
    recordMeetingBtn: string;
    addEvent: string;
    eventNameLabel: string;
    dateLabel: string;
    startLabel: string;
    endLabel: string;
    placeLabel: string;
    connectTitle: string;
    connectYourCalendar: string;
    connectBody: string;
    connectedSources: string;
    connected: string;
    connectedCount: (n: number) => string;
    notConnected: string;
    calendarsToShow: string;
    phoneCalendar: string;
    googleCalendar: string;
    outlookCalendar: string;
    addZekyEvents: string;
    addZekyEventsSub: string;
    showOnCalendar: string;
    calendars: {
      work: string;
      personal: string;
      holidays: string;
    };
    noEventsDay: string;
    allDay: string;
    addLocation: string;
    syncActive: string;
  };
  chats: {
    title: string;
    tabs: Record<ZekyChatsTab, string>;
    newChat: string;
    emptyTitle: string;
    emptySubtitle: string;
    startChat: string;
    typeMessage: string;
    voiceMessage: string;
    zekyHeardTask: string;
    addToTasks: string;
    sendToChats: string;
    addedToTasks: string;
    newChatTitle: string;
    pickPeople: string;
    sendTaskTitle: string;
    sendTo: string;
    incomingCall: string;
    calling: string;
    accept: string;
    decline: string;
    mute: string;
    muted: string;
    speaker: string;
    addPerson: string;
    endCall: string;
    voiceCallLabel: (dur: string) => string;
    youSentVoice: string;
    taskSentPrefix: string;
    newChatPreview: string;
    defaultReply: string;
    callWith: (name: string) => string;
    participantsInCall: (n: number) => string;
    encryptedNote: string;
    searchChats: string;
    teamChannel: string;
    tapOpenTeamChannel: string;
    sunShort: string;
    directMessages: string;
    newShort: string;
    noDirectMessages: string;
    noDirectMessagesSub: string;
    directChat: string;
    teamSpace: string;
    startCall: string;
    moreOptions: string;
    sendMessageStart: string;
    zekyHeardTaskIn: (sender: string) => string;
    sendMessage: string;
    sendVoiceNote: string;
    voiceCallFrom: (space: string) => string;
    onTheCall: (space: string, count: number) => string;
    zekyRecordingCall: string;
    tasksAndSummaryAfter: string;
    addToCall: string;
    addNToCall: (n: number) => string;
    startChatWith: (n: number) => string;
    sendTheTask: string;
    defaultToday11: string;
  };
  goals: {
    title: string;
    tabs: Record<ZekyGoalsTab, string>;
    newGoal: string;
    searchGoals: string;
    teamProgress: string;
    keyResults: string;
    linkedTasks: string;
    linkTask: string;
    linkATask: string;
    linkTaskToGoal: string;
    noKeyResults: string;
    noLinkedTasks: string;
    needsFocus: string;
    tasksCountLabel: (d: number, t: number) => string;
    teamProgressDesc: (total: number) => string;
    daysInRow: (n: number) => string;
    howMeasure: string;
    byWhen: string;
    whoseIsIt: string;
    goalTitle: string;
    addOne: string;
    owner: string;
    dueDate: string;
    measure: string;
    progress: string;
    newGoalTitle: string;
    goalNameLabel: string;
    addGoal: string;
    linkTaskTitle: string;
    saveLinks: (n: number) => string;
    ofTarget: (curr: number, target: number) => string;
    completedGoals: string;
    activeGoals: string;
    onTrack: string;
    behind: string;
    doneBadge: string;
    teamProgressSub: string;
  };
  meetings: {
    title: string;
    record: string;
    searchMeetings: string;
    recordMeeting: string;
    recordMeetingSub: string;
    thisWeek: string;
    lastWeek: string;
    whoInRoom: string;
    whoInRoomSub: string;
    thatIsYou: (name: string) => string;
    startRecording: string;
    recordingTitle: string;
    paused: string;
    recordingFourPeople: string;
    caughtTasksSoFar: (n: number) => string;
    flagMoment: string;
    stopRecording: string;
    resumeRecording: string;
    pauseRecording: string;
    liveTranscript: string;
    stopAndSummarize: string;
    listeningToRoom: string;
    summaryTitle: string;
    summaryTab: string;
    tasksTab: (n: number) => string;
    transcriptTab: string;
    keyPoints: string;
    decisions: string;
    suggestedTasks: string;
    reviewTasks: string;
    reviewTheTasks: string;
    zekyFoundTasks: (n: number) => string;
    nobodyYet: string;
    noDate: string;
    readTranscript: string;
    shareSummary: string;
    reviewTasksTitle: string;
    addSelected: (n: number) => string;
    transcriptTitle: string;
    searchTranscript: string;
    titleDurationMin: (title: string, min: number) => string;
    taskDetected: string;
    shareSummaryTitle: string;
    sendToSpace: (space: string) => string;
    summaryAndTasksInChat: string;
    copySummary: string;
    pdfFile: string;
    savedPdf: string;
    linkToMeeting: string;
    anyoneWithLink: string;
    shareTo: string;
    sendSummaryBtn: string;
    attendeesCount: (n: number) => string;
    attendeeSub: string;
    summaryPreview: (title: string, point: string, count: number) => string;
    noMeetings: string;
    minShort: (m: number) => string;
  };
  projects: {
    title: string;
    tabs: Record<ZekyProjectsTab, string>;
    newProject: string;
    searchProjects: string;
    stages: string;
    board: string;
    timeline: string;
    addStage: string;
    stagesDoneOf: (done: number, total: number) => string;
    dueComma: (space: string, due: string) => string;
    spacePeopleDue: (space: string, people: number, due: string) => string;
    inProgressSuffix: string;
    doneSuffix: string;
    startsPrefix: (date: string) => string;
    ownerLabel: (range: string, owner: string) => string;
    runningNow: (stage: string) => string;
    startFromTemplate: string;
    dueDate: string;
    starts: string;
    ends: string;
    owner: string;
    boardCols: {
      todo: string;
      doing: string;
      done: string;
    };
    tapToMoveHint: string;
    stageTasks: string;
    markAllDone: string;
    reopenAll: string;
    newProjectTitle: string;
    projectNameLabel: string;
    templateLabel: string;
    createProject: string;
    newStageTitle: string;
    stageNameLabel: string;
    startLabel: string;
    endLabel: string;
    noProjects: string;
    duePrefix: string;
    templateStages: Record<ZekyProjectTemplate, string[]>;
  };
  account: {
    title: string;
    roleAtCompany: (role: string, company: string) => string;
    onLabel: string;
    offLabel: string;
    teamsPlanTitle: string;
    teamsPlanSub: string;
    manage: string;
    myDetails: string;
    settings: string;
    general: string;
    tasksSection: string;
    security: string;
    defaultReminderTime: string;
    changePassword: string;
    signedInDevices: string;
    twoDevices: string;
    notifications: string;
    turnEverythingOff: string;
    tellMeWhen: string;
    quietHours: string;
    fromToTime: (from: string, to: string) => string;
    todaysTasksAt: (time: string) => string;
    yourVoice: string;
    help: string;
    support: string;
    privacy: string;
    inviteFriends: string;
    freeMonth: string;
    logOut: string;
    deleteAccount: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    roleLabel: string;
    companyLabel: string;
    saveChanges: string;
    language: string;
    appearance: string;
    weekStartsOn: string;
    timeFormat: string;
    defaultReminder: string;
    hideFinishedTasks: string;
    soundOnDone: string;
    notifAll: string;
    notifTaskDue: string;
    notifAssigned: string;
    notifNewMessage: string;
    notifMeetingReady: string;
    notifGoalMoves: string;
    notifDnd: string;
    notifMorningBrief: string;
    voicePrintActive: string;
    voicePrintSub: string;
    zekyKnowsVoice: string;
    voicePrintDeletedTitle: string;
    recordedNov12: string;
    reRecordHint: string;
    handsFreeSub: string;
    voicePrintUpdated: string;
    heyZekyLabel: string;
    listenLockedLabel: string;
    replyOutLoudLabel: string;
    accentLabel: string;
    recordVoiceAgain: string;
    testVoice: string;
    deleteVoicePrint: string;
    helpTitle: string;
    searchQuestion: string;
    askZeky: string;
    askZekySub: string;
    talkToUs: string;
    talkToUsSub: string;
    sendSuggestion: string;
    reportProblem: string;
    versionLabel: string;
    askSupportBtn: string;
    faqHeading: string;
    supportTitle: string;
    supportSub: string;
    supportTimestamp: string;
    supportPlaceholder: string;
    messagePlaceholder: string;
    privacyTitle: string;
    privacyBannerTitle: string;
    privacyBannerBody: string;
    keepRecordings: string;
    keepRecordingsSub: string;
    keepRecordings30: string;
    helpImprove: string;
    helpImproveSub: string;
    helpImproveAnon: string;
    deleteAllRecordings: string;
    downloadMyData: string;
    privacyPolicy: string;
    termsOfUse: string;
    dataExport: string;
    dataExportSub: string;
    termsPrivacy: string;
    faqs: PhoneFaqItem[];
    supportInitial: PhoneSupportMessage[];
    supportReplies: string[];
  };
}

const EN_DICT: PhoneDict = {
  locale: 'en',
  isRtl: false,
  tabs: {
    today: 'Today',
    tasks: 'Tasks',
    spaces: 'Spaces',
    account: 'Account',
  },
  holdToTalk: 'Hold to talk',
  common: {
    back: 'Back',
    close: 'Close',
    closeSheet: 'Close sheet',
    clearSearch: 'Clear search',
    searchByName: 'Search by name',
    search: 'Search',
    edit: 'Edit',
    done: 'Done',
    save: 'Save',
    cancel: 'Cancel',
    add: 'Add',
    added: 'Added',
    copied: 'Copied',
    copy: 'Copy',
    copyLink: 'Copy link',
    share: 'Share',
    send: 'Send',
    join: 'Join',
    next: 'Next',
    yes: 'Yes',
    no: 'No',
    all: 'All',
    none: 'None',
    personal: 'Personal',
    team: 'Team',
    you: 'You',
    nothingHere: 'Nothing here',
    peopleCount: (n) => `${n} ${n === 1 ? 'person' : 'people'}`,
    tasksDoneOf: (d, t) => `${d} of ${t} done`,
    tasksCount: (n) => `${n} ${n === 1 ? 'task' : 'tasks'}`,
    moreCount: (n) => `+${n} more`,
    minutesCount: (n) => `${n} ${n === 1 ? 'minute' : 'minutes'}`,
    daysLeft: (n) => `${n} days left`,
    now: 'Now',
    today: 'Today',
    tomorrow: 'Tomorrow',
    yesterday: 'Yesterday',
    any: 'Any',
    noTimeSet: 'No time set',
    lateSinceYesterday: 'Late since yesterday',
    markAsDone: 'Mark as done',
    completed: 'Completed',
    addStep: 'Add step',
    saveBoth: 'Save both',
    listening: 'Listening',
    heyZeky: 'Hey Zeky',
    playVoiceNote: 'Play voice note',
    pauseVoiceNote: 'Pause voice note',
  },
  feedback: {
    addedTwoTasks: 'Added 2 tasks',
    eventAdded: 'Event added',
    taskSent: 'Task sent',
    linkedTasks: (n) => `Linked ${n} tasks`,
    goalAdded: 'Goal added',
    projectCreated: 'Project created',
    stageAdded: 'Stage added',
    spaceCreated: 'Space created',
    joinedSpace: 'Joined space',
    saved: 'Saved',
    sentSummary: 'Sent summary',
    copied: 'Copied',
    taskAdded: 'Task added',
    addedTasks: (n) => `Added ${n} ${n === 1 ? 'task' : 'tasks'}`,
    allRecordingsDeleted: 'All recordings deleted',
    voicePrintDeleted: 'Voice print deleted',
    recordingVoice: 'Recording voice print…',
    zekyHeardYou: 'Zeky heard you clearly',
    loggedOutDemo: 'Signed out (demo)',
    accountProtectedDemo: 'Account deletion disabled in demo',
  },
  home: {
    todayTitle: 'Today',
    nextUp: 'Next up',
    overdue: 'Overdue',
    dueToday: 'Due today',
    doneToday: 'Done',
    personal: 'Personal',
    seeAll: 'See all',
    yourSpaces: 'Your spaces',
    meetings: 'Meetings',
    calendar: 'Calendar',
    chats: 'Chats',
    goals: 'Goals',
    projects: 'Projects',
    gotItTitle: 'Got it',
    gotItTwoTasks: 'Got it. Two tasks.',
    checkBeforeSave: 'Check them before I save.',
    gotItSubtitle: 'Edit before saving',
    addBoth: 'Add both',
    tasksTitle: 'Tasks',
    tasksTabs: {
      Today: 'Today',
      Upcoming: 'Upcoming',
      Overdue: 'Overdue',
      Done: 'Done',
    },
    morning: 'Morning',
    afternoon: 'Afternoon',
    anytime: 'Anytime',
    timeline: 'Timeline',
    noTasksToday: 'Nothing left today',
    noUpcoming: 'No upcoming tasks',
    noDone: 'No finished tasks yet',
    noTasksDay: 'No tasks for this day',
    taskDetailTitle: 'Task',
    who: 'Who',
    assignedTo: 'Assigned to',
    when: 'When',
    space: 'Space',
    project: 'Project',
    reminder: 'Reminder',
    repeat: 'Repeat',
    steps: 'Steps',
    newStepPlaceholder: 'New step...',
    voiceNote: 'Voice note',
    youSaidItAt: (time) => `You said it at ${time}`,
    withPeople: (people) => `With ${people}, 1 hour`,
    atWord: 'at',
    notifications: 'Notifications',
    openCalendar: 'Open calendar',
    more: 'More',
    newTaskTitle: 'New task',
    addTask: 'Add task',
    dictateTask: 'Dictate task',
    taskNamePlaceholder: 'What needs to be done?',
    pickTime: 'Time',
    lockTime: '10:20',
    lockDate: 'Wednesday, 2 December',
    friShort: 'Fri 4 Dec',
    listeningOnLock: 'Zeky is listening',
    listeningSubtitle: 'Locked screen hands-free',
    gotItBtn: 'Got it',
    cancelBtn: 'Cancel',
    sayTaskHint: 'Say your task…',
    stopListening: 'Tap to finish',
    zekyIsListening: 'Listening…',
  },
  spaces: {
    title: 'Spaces',
    joinWithCode: 'Join',
    newSpace: 'New space',
    personalRow: 'Personal',
    personalSub: (n) => `${n} private tasks`,
    dashboard: 'Dashboard',
    people: 'People',
    roles: 'Roles',
    organization: 'Organization',
    meetings: 'Meetings',
    goals: 'Goals',
    projects: 'Projects',
    calendar: 'Calendar',
    chats: 'Chats',
    thisSpace: 'This space',
    openTasks: 'Open tasks',
    invite: 'Invite',
    invitePeople: 'Invite people',
    inviteLink: 'Invite link',
    joinCode: 'Join code',
    membersCount: (n) => `${n} members`,
    rolesTitle: 'Roles',
    roleTabs: {
      Manager: 'Manager',
      Supervisor: 'Supervisor',
      Member: 'Member',
    },
    roleSubtitle: {
      Manager: 'Full workspace control',
      Supervisor: 'Leads team & reports',
      Member: 'Daily task execution',
    },
    rolePerms: {
      addTasks: 'Add tasks',
      assignTasks: 'Assign tasks',
      deleteOthers: "Delete others' tasks",
      invitePeople: 'Invite people',
      changeRoles: 'Change roles',
      seeDashboard: 'See dashboard',
      manageBilling: 'Manage billing',
    },
    dashboardTitle: 'Dashboard',
    dashboardPeriods: {
      'This week': 'This week',
      Month: 'Month',
      '3 months': '3 months',
    },
    tasksDoneLabel: 'Tasks done',
    onTimeLabel: 'On time',
    overdueLabel: 'Overdue',
    meetingsLabel: 'Meetings',
    thisWeekChart: 'Tasks completed',
    topTeam: 'Top team',
    newSpaceTitle: 'New space',
    spaceNameLabel: 'Space name',
    spaceKindLabel: 'Type',
    linkJoinLabel: 'Anyone with link can join',
    linkJoinSub: 'Shareable invite link',
    createSpace: 'Create space',
    joinSpaceTitle: 'Join a space',
    pasteInviteLink: 'Paste an invite link',
    codePlaceholder: 'Enter 8-character code',
    invalidCode: 'Code not found. Try T5WQ4821',
    tryCodeHint: 'Demo code: T5WQ4821',
    foundSpace: 'Space found',
    listeningTitle: 'Listening',
    listeningHint: 'Speak naturally — Zeky splits your tasks',
    tapToFinish: 'Tap when done',
    divisionsSub: 'Teams & units',
    headOffice: 'Head office',
    justYou: 'Just you',
    myPersonalTasks: 'My personal tasks',
    joinASpace: 'Join a space',
    typeInstead: 'Type instead',
    confirm: 'Confirm',
    chatTile: 'Chat',
    inCompanyDone: (count, company, done, total) =>
      `${count} ${count === 1 ? 'person' : 'people'} in ${company}. ${done} of ${total} tasks done this week.`,
    todayInSpace: (name) => `Today in ${name}`,
    peopleInSpace: (count, name) => `${count} people in ${name}.`,
    seatsCount: (spaces, seats) => `${spaces} spaces · ${seats} seats`,
    permsAccess: 'Permissions & access',
    liveTeamNumbers: 'Live team numbers',
    divisions: 'Divisions',
    addCompany: 'Add company',
    finishedOnTime: 'finished on time',
    meetingsRecorded: 'meetings recorded',
    donePerDay: 'Done per day',
    doneCount: (n) => `${n} done`,
    name: 'Name',
    kind: 'Kind',
    enterCodeSub: 'Enter the code your manager sent you.',
    inShortPeople: (short, count) => `${short}, ${count} people`,
  },
  calendar: {
    title: 'Calendar',
    views: {
      Month: 'Month',
      Week: 'Week',
      Day: 'Day',
    },
    todayBtn: 'Today',
    connect: 'Connect',
    newEvent: 'New event',
    searchCalendar: 'Search calendar',
    searchEventsOrTasks: 'Search events or tasks',
    december: 'December',
    searchResults: 'Search results',
    itemsCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
    toWord: 'to',
    withLabel: (people) => `, with ${people}`,
    time: 'Time',
    place: 'Place',
    people: 'People',
    office: 'Office',
    dayLabel: 'Day',
    eventTitle: 'Event title',
    voiceInput: 'Voice input',
    calendarSettings: 'Calendar settings',
    eventNotes: 'Event notes',
    recordMeetingSub: 'It writes the summary and the tasks',
    eventDetailsTitle: 'Event',
    when: 'When',
    where: 'Where',
    who: 'Who',
    reminder: 'Reminder',
    calendarLabel: 'Calendar',
    notes: 'Notes',
    notesPlaceholder: 'Add notes…',
    recordMeetingBtn: 'Record this meeting with Zeky',
    addEvent: 'Add event',
    eventNameLabel: 'Title',
    dateLabel: 'Date',
    startLabel: 'Start',
    endLabel: 'End',
    placeLabel: 'Place',
    connectTitle: 'Connect calendar',
    connectYourCalendar: 'Connect your calendar',
    connectBody:
      'See events and tasks in one place. Zeky only reads your events and never changes them without asking.',
    connectedSources: 'Sources',
    connected: 'Connected',
    connectedCount: (n) => `Connected, ${n} calendars`,
    notConnected: 'Not connected',
    calendarsToShow: 'Calendars to show',
    phoneCalendar: 'Phone calendar',
    googleCalendar: 'Google Calendar',
    outlookCalendar: 'Outlook',
    addZekyEvents: 'Add Zeky tasks to the phone calendar',
    addZekyEventsSub: 'Show scheduled tasks inline',
    showOnCalendar: 'Show on calendar',
    calendars: {
      work: 'Work',
      personal: 'Personal',
      holidays: 'Holidays',
    },
    noEventsDay: 'No events scheduled',
    allDay: 'All day',
    addLocation: 'Add place',
    syncActive: 'Synced',
  },
  chats: {
    title: 'Chats',
    tabs: {
      All: 'All',
      Spaces: 'Spaces',
      Direct: 'Direct',
    },
    newChat: 'New chat',
    emptyTitle: 'No messages yet',
    emptySubtitle: 'Say hi or hold the mic to turn speech into tasks.',
    startChat: 'Start chat',
    typeMessage: 'Message…',
    voiceMessage: 'Voice message',
    zekyHeardTask: 'Zeky heard a task',
    addToTasks: 'Add to tasks',
    sendToChats: 'Send to chat',
    addedToTasks: 'Added',
    newChatTitle: 'New chat',
    pickPeople: 'Pick people',
    sendTaskTitle: 'Send task',
    sendTo: 'Send to',
    incomingCall: 'Incoming voice call',
    calling: 'Voice call',
    accept: 'Accept',
    decline: 'Decline',
    mute: 'Mute',
    muted: 'Muted',
    speaker: 'Speaker',
    addPerson: 'Add',
    endCall: 'End',
    voiceCallLabel: (dur) => `Voice call, ${dur}`,
    youSentVoice: 'You sent a voice message',
    taskSentPrefix: 'Task sent: ',
    newChatPreview: 'New chat',
    defaultReply: 'Got it, noted!',
    callWith: (name) => name,
    participantsInCall: (n) => `${n} in call`,
    encryptedNote: 'Private team call',
    searchChats: 'Search chats',
    teamChannel: 'Team Channel',
    tapOpenTeamChannel: 'Tap to open the team channel',
    sunShort: 'Sun',
    directMessages: 'Direct Messages',
    newShort: 'New',
    noDirectMessages: 'No direct messages yet',
    noDirectMessagesSub: 'Tap "New Message" to start a conversation',
    directChat: 'Direct chat',
    teamSpace: 'Team space',
    startCall: 'Start call',
    moreOptions: 'More options',
    sendMessageStart: 'Send a message to start chatting',
    zekyHeardTaskIn: (sender) => `Zeky heard a task in ${sender}'s message`,
    sendMessage: 'Send message',
    sendVoiceNote: 'Send voice note',
    voiceCallFrom: (space) => `Voice call from ${space}`,
    onTheCall: (space, count) => `${space}, ${count} on the call`,
    zekyRecordingCall: 'Zeky is recording the call',
    tasksAndSummaryAfter: 'Tasks and a summary come after',
    addToCall: 'Add to call',
    addNToCall: (n) => `Add ${n} to call`,
    startChatWith: (n) => `Start chat with ${n}`,
    sendTheTask: 'Send the task',
    defaultToday11: 'Today at 11:00',
  },
  goals: {
    title: 'Goals',
    tabs: {
      Mine: 'Mine',
      Team: 'Team',
      Done: 'Done',
    },
    newGoal: 'New goal',
    searchGoals: 'Search goals',
    teamProgress: 'Team progress',
    keyResults: 'Key results',
    linkedTasks: 'Linked tasks',
    linkTask: 'Link task',
    linkATask: 'Link a task',
    linkTaskToGoal: 'Link a task to the goal',
    noKeyResults: 'No key results yet',
    noLinkedTasks: 'No linked tasks yet',
    needsFocus: 'Needs focus',
    tasksCountLabel: (d, t) => `${d} of ${t} tasks`,
    teamProgressDesc: (total) => `${total} tasks done this week, 12% more than last week.`,
    daysInRow: (n) => `${n} days in a row`,
    howMeasure: 'How do we measure it?',
    byWhen: 'By when?',
    whoseIsIt: 'Whose is it?',
    goalTitle: 'Goal title',
    addOne: '+1',
    owner: 'Owner',
    dueDate: 'Due',
    measure: 'Measure',
    progress: 'Progress',
    newGoalTitle: 'New goal',
    goalNameLabel: 'Goal',
    addGoal: 'Add goal',
    linkTaskTitle: 'Link tasks',
    saveLinks: (n) => `Link ${n} ${n === 1 ? 'task' : 'tasks'}`,
    ofTarget: (c, t) => `${c} of ${t}`,
    completedGoals: 'Completed',
    activeGoals: 'Active goals',
    onTrack: 'On track',
    behind: 'Behind',
    doneBadge: 'Done',
    teamProgressSub: 'Updated live from tasks',
  },
  meetings: {
    title: 'Meetings',
    record: 'Record',
    searchMeetings: 'Search meetings',
    recordMeeting: 'Record a meeting',
    recordMeetingSub: 'Zeky listens, writes the summary and pulls out the tasks.',
    thisWeek: 'This week',
    lastWeek: 'Last week',
    whoInRoom: 'Who is in the room?',
    whoInRoomSub: 'So Zeky knows who gets each task.',
    thatIsYou: (name) => `${name}, that is you`,
    startRecording: 'Start recording',
    recordingTitle: 'Recording',
    paused: 'Paused',
    recordingFourPeople: 'Recording, 4 people',
    caughtTasksSoFar: (n) => `Zeky caught ${n} ${n === 1 ? 'task' : 'tasks'} so far`,
    flagMoment: 'Flag moment',
    stopRecording: 'Stop recording',
    resumeRecording: 'Resume recording',
    pauseRecording: 'Pause recording',
    liveTranscript: 'Live transcript',
    stopAndSummarize: 'Stop & summarize',
    listeningToRoom: 'Zeky is listening to the room',
    summaryTitle: 'Meeting summary',
    summaryTab: 'Summary',
    tasksTab: (n) => `Tasks ${n}`,
    transcriptTab: 'Transcript',
    keyPoints: 'Key points',
    decisions: 'Decisions',
    suggestedTasks: 'Suggested tasks',
    reviewTasks: 'Review tasks',
    reviewTheTasks: 'Review the tasks',
    zekyFoundTasks: (n) => `Zeky found ${n} tasks. Check them before they go out to people.`,
    nobodyYet: 'Nobody yet',
    noDate: 'No date',
    readTranscript: 'Read transcript',
    shareSummary: 'Share summary',
    reviewTasksTitle: 'Review tasks',
    addSelected: (n) => `Add ${n} ${n === 1 ? 'task' : 'tasks'}`,
    transcriptTitle: 'Transcript',
    searchTranscript: 'Search transcript',
    titleDurationMin: (title, min) => `${title}, ${min} minutes`,
    taskDetected: 'Task detected',
    shareSummaryTitle: 'Share the summary',
    sendToSpace: (space) => `Send to the ${space} space`,
    summaryAndTasksInChat: 'Summary and tasks in the chat',
    copySummary: 'Copy the summary',
    pdfFile: 'PDF file',
    savedPdf: 'Saved PDF',
    linkToMeeting: 'Link to the meeting',
    anyoneWithLink: 'Anyone with the link can listen',
    shareTo: 'Share to space',
    sendSummaryBtn: 'Send summary',
    attendeesCount: (n) => `${n} in room`,
    attendeeSub: 'Speaker identified by voice',
    summaryPreview: (title, point, count) =>
      `Meeting summary — ${title}: ${point} (${count} tasks)`,
    noMeetings: 'No meetings yet',
    minShort: (m) => `${m} min`,
  },
  projects: {
    title: 'Projects',
    tabs: {
      Active: 'Active',
      Done: 'Done',
      Archive: 'Archive',
    },
    newProject: 'New project',
    searchProjects: 'Search projects',
    stages: 'Stages',
    board: 'Board',
    timeline: 'Timeline',
    addStage: 'Add stage',
    stagesDoneOf: (d, t) => `${d} of ${t} stages done`,
    dueComma: (space, due) => `${space}, due ${due}`,
    spacePeopleDue: (space, people, due) => `${space}, ${people} people, due ${due}`,
    inProgressSuffix: ', in progress',
    doneSuffix: ', done',
    startsPrefix: (date) => `, starts ${date}`,
    ownerLabel: (range, owner) => `${range}, owner ${owner}`,
    runningNow: (stage) => `${stage} is running now`,
    startFromTemplate: 'Start from a template',
    dueDate: 'Due date',
    starts: 'Starts',
    ends: 'Ends',
    owner: 'Owner',
    boardCols: {
      todo: 'To do',
      doing: 'Doing',
      done: 'Done',
    },
    tapToMoveHint: 'Tap a card to move it forward',
    stageTasks: 'Stage tasks',
    markAllDone: 'Mark all done',
    reopenAll: 'Reopen all',
    newProjectTitle: 'New project',
    projectNameLabel: 'Project name',
    templateLabel: 'Template',
    createProject: 'Create project',
    newStageTitle: 'New stage',
    stageNameLabel: 'Stage name',
    startLabel: 'Start',
    endLabel: 'End',
    noProjects: 'No projects here',
    duePrefix: 'Due',
    templateStages: {
      Blank: [],
      Campaign: ['Brief', 'Creative', 'Launch'],
      Launch: ['Prep', 'QA', 'Go live'],
      Event: ['Venue', 'Invites', 'Run'],
    },
  },
  account: {
    title: 'Account',
    roleAtCompany: (role, company) => `${role} at ${company}`,
    onLabel: 'On',
    offLabel: 'Off',
    teamsPlanTitle: 'Teams plan',
    teamsPlanSub: 'Renews 2 December 2027',
    manage: 'Manage',
    myDetails: 'My details',
    settings: 'Settings',
    general: 'General',
    tasksSection: 'Tasks',
    security: 'Security',
    defaultReminderTime: 'Default reminder time',
    changePassword: 'Change password',
    signedInDevices: 'Signed-in devices',
    twoDevices: '2 devices',
    notifications: 'Notifications',
    turnEverythingOff: 'Turn everything off at once',
    tellMeWhen: 'Tell me when',
    quietHours: 'Quiet hours',
    fromToTime: (from, to) => `From ${from} to ${to}`,
    todaysTasksAt: (time) => `Today's tasks at ${time}`,
    yourVoice: 'Your voice',
    help: 'Help',
    support: 'Support',
    privacy: 'Privacy',
    inviteFriends: 'Invite friends',
    freeMonth: 'Free month',
    logOut: 'Log out',
    deleteAccount: 'Delete my account',
    nameLabel: 'Name',
    emailLabel: 'Email',
    phoneLabel: 'Phone number',
    roleLabel: 'Role',
    companyLabel: 'Company',
    saveChanges: 'Save changes',
    language: 'Language',
    appearance: 'Appearance',
    weekStartsOn: 'Week starts on',
    timeFormat: 'Time format',
    defaultReminder: 'Default reminder',
    hideFinishedTasks: 'Hide finished tasks',
    soundOnDone: 'Sound when a task is done',
    notifAll: 'All notifications',
    notifTaskDue: 'A task is due',
    notifAssigned: 'Someone gives me a task',
    notifNewMessage: 'A new message arrives',
    notifMeetingReady: 'A meeting summary is ready',
    notifGoalMoves: 'A goal moves forward',
    notifDnd: 'Do not disturb',
    notifMorningBrief: 'Morning brief',
    voicePrintActive: 'Voice print active',
    voicePrintSub: 'Stored privately on this phone',
    zekyKnowsVoice: 'Zeky knows your voice',
    voicePrintDeletedTitle: 'Voice print deleted',
    recordedNov12: 'Recorded 12 November. It answers only you.',
    reRecordHint: 'Tap "Record my voice again" below to enable.',
    handsFreeSub: 'Hands free, without touching the phone',
    voicePrintUpdated: 'Voice print updated',
    heyZekyLabel: '“Hey Zeky”',
    listenLockedLabel: 'Listen when the phone is locked',
    replyOutLoudLabel: 'Reply out loud',
    accentLabel: 'Accent',
    recordVoiceAgain: 'Record my voice again',
    testVoice: 'Test that Zeky hears me',
    deleteVoicePrint: 'Delete my voice print',
    helpTitle: 'Help',
    searchQuestion: 'Search for your question',
    askZeky: 'Ask Zeky',
    askZekySub: 'Say your question out loud',
    talkToUs: 'Talk to us',
    talkToUsSub: 'We reply in minutes',
    sendSuggestion: 'Send a suggestion',
    reportProblem: 'Report a problem',
    versionLabel: 'Version 2.0.0',
    askSupportBtn: 'Chat with support',
    faqHeading: 'Common questions',
    supportTitle: 'Support',
    supportSub: 'Online · Nada',
    supportTimestamp: 'Today, 10:12 AM. We reply within 5 minutes.',
    supportPlaceholder: 'Write a message…',
    messagePlaceholder: 'Message',
    privacyTitle: 'Privacy',
    privacyBannerTitle: 'Your voice is yours',
    privacyBannerBody:
      'The voice print stays on your phone. Recordings are deleted as soon as the task is written.',
    keepRecordings: 'Keep meeting recordings',
    keepRecordingsSub: 'For transcript replay',
    keepRecordings30: 'For 30 days, then they are deleted',
    helpImprove: 'Help improve Zeky',
    helpImproveSub: 'Anonymous diagnostics only',
    helpImproveAnon: 'Usage data without your name',
    deleteAllRecordings: 'Delete all my recordings',
    downloadMyData: 'Download my data',
    privacyPolicy: 'Privacy policy',
    termsOfUse: 'Terms of use',
    dataExport: 'Export my data',
    dataExportSub: 'Download JSON copy',
    termsPrivacy: 'Terms & privacy policy',
    faqs: [
      {
        id: 'faq-voice',
        question: 'How do I add a task by voice?',
        answer:
          'Hold the Talk pill at the bottom of any screen and say what you need, including a date or person. Zeky turns it into tasks automatically.',
      },
      {
        id: 'faq-voice-print',
        question: 'How does Zeky know my voice?',
        answer:
          'Your voice print is stored only on your phone so Zeky only responds to you. You can re-record or delete it anytime from Account › Your voice.',
      },
      {
        id: 'faq-invite',
        question: 'How do I invite my team?',
        answer:
          'Open your Space, tap People, then copy the invite link or share the 8-character join code with your teammates.',
      },
      {
        id: 'faq-meeting',
        question: 'How do I record a meeting?',
        answer:
          'Go to Meetings inside your Space and tap Record. Zeky writes the transcript, key points, decisions, and suggested tasks live.',
      },
      {
        id: 'faq-plan',
        question: 'How do I change my plan?',
        answer:
          'Open Account and tap Manage on your Teams plan card to view billing options and seats.',
      },
    ],
    supportInitial: [
      { id: 'sup-1', isSelf: false, text: 'Hi Sara, this is Nada from the Zeky team. How can I help?' },
      { id: 'sup-2', isSelf: true, text: 'Zeky does not hear me when the phone is locked' },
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
      { id: 'sup-5', isSelf: true, text: 'That worked, thank you' },
      { id: 'sup-6', isSelf: false, text: 'Any time.' },
    ],
    supportReplies: [
      'Got it. Our team has logged your message and will follow up shortly.',
      'Open Account › Your voice and toggle "Listen when the phone is locked" to test hands-free mode.',
      'Everything looks synced on our side. Let us know if you need anything else.',
      'Thanks for the feedback! I have shared it with the product team.',
    ],
  },
};

const AR_DICT: PhoneDict = {
  locale: 'ar',
  isRtl: true,
  tabs: {
    today: 'اليوم',
    tasks: 'المهام',
    spaces: 'المساحات',
    account: 'الحساب',
  },
  holdToTalk: 'اضغط وتحدث',
  common: {
    back: 'رجوع',
    close: 'إغلاق',
    closeSheet: 'إغلاق النافذة',
    clearSearch: 'مسح البحث',
    searchByName: 'ابحث بالاسم',
    search: 'بحث',
    edit: 'تعديل',
    done: 'تمت',
    save: 'حفظ',
    cancel: 'إلغاء',
    add: 'إضافة',
    added: 'أُضيفت',
    copied: 'تم النسخ',
    copy: 'نسخ',
    copyLink: 'نسخ الرابط',
    share: 'مشاركة',
    send: 'إرسال',
    join: 'انضمام',
    next: 'التالي',
    yes: 'نعم',
    no: 'لا',
    all: 'الكل',
    none: 'لا يوجد',
    personal: 'شخصي',
    team: 'الفريق',
    you: 'أنت',
    nothingHere: 'لا يوجد شيء هنا',
    peopleCount: (n) => (n === 1 ? 'شخص واحد' : n === 2 ? 'شخصان' : `${n} أشخاص`),
    tasksDoneOf: (d, t) => `${d} من ${t} منجزة`,
    tasksCount: (n) => (n === 1 ? 'مهمة واحدة' : n === 2 ? 'مهمتان' : `${n} مهام`),
    moreCount: (n) => `+${n} أخرى`,
    minutesCount: (n) => (n === 1 ? 'دقيقة واحدة' : n === 2 ? 'دقيقتان' : `${n} دقائق`),
    daysLeft: (n) => `متبقي ${n} يوماً`,
    now: 'الآن',
    today: 'اليوم',
    tomorrow: 'غداً',
    yesterday: 'أمس',
    any: 'أي وقت',
    noTimeSet: 'بدون وقت',
    lateSinceYesterday: 'متأخرة منذ الأمس',
    markAsDone: 'تحديد كمنجزة',
    completed: 'مكتملة',
    addStep: 'إضافة خطوة',
    saveBoth: 'حفظ الاثنتين',
    listening: 'يستمع…',
    heyZeky: 'يا زيكي',
    playVoiceNote: 'تشغيل الملاحظة الصوتية',
    pauseVoiceNote: 'إيقاف الملاحظة الصوتية',
  },
  feedback: {
    addedTwoTasks: 'تمت إضافة مهمتين',
    eventAdded: 'تمت إضافة الموعد',
    taskSent: 'تم إرسال المهمة',
    linkedTasks: (n) => `تم ربط ${n} مهام`,
    goalAdded: 'تمت إضافة الهدف',
    projectCreated: 'تم إنشاء المشروع',
    stageAdded: 'تمت إضافة المرحلة',
    spaceCreated: 'تم إنشاء المساحة',
    joinedSpace: 'تم الانضمام للمساحة',
    saved: 'تم الحفظ',
    sentSummary: 'تم إرسال الملخص',
    copied: 'تم النسخ',
    taskAdded: 'تمت إضافة المهمة',
    addedTasks: (n) => (n === 1 ? 'تمت إضافة مهمة' : n === 2 ? 'تمت إضافة مهمتين' : `تمت إضافة ${n} مهام`),
    allRecordingsDeleted: 'تم حذف جميع التسجيلات',
    voicePrintDeleted: 'تم حذف بصمة الصوت',
    recordingVoice: 'جارٍ تسجيل بصمة الصوت…',
    zekyHeardYou: 'سمعك زيكي بوضوح',
    loggedOutDemo: 'تم تسجيل الخروج (تجريبي)',
    accountProtectedDemo: 'حذف الحساب معطّل في العرض التجريبي',
  },
  home: {
    todayTitle: 'اليوم',
    nextUp: 'القادم',
    overdue: 'متأخرة',
    dueToday: 'اليوم',
    doneToday: 'منجزة',
    personal: 'شخصي',
    seeAll: 'عرض الكل',
    yourSpaces: 'مساحاتك',
    meetings: 'الاجتماعات',
    calendar: 'التقويم',
    chats: 'المحادثات',
    goals: 'الأهداف',
    projects: 'المشاريع',
    gotItTitle: 'تم الفهم',
    gotItTwoTasks: 'فهمت. مهمتان.',
    checkBeforeSave: 'راجعهما قبل الحفظ.',
    gotItSubtitle: 'عدّل قبل الحفظ',
    addBoth: 'إضافة الاثنتين',
    tasksTitle: 'المهام',
    tasksTabs: {
      Today: 'اليوم',
      Upcoming: 'القادمة',
      Overdue: 'متأخرة',
      Done: 'المنجزة',
    },
    morning: 'الصباح',
    afternoon: 'بعد الظهر',
    anytime: 'أي وقت',
    timeline: 'الجدول الزمني',
    noTasksToday: 'لا مهام متبقية اليوم',
    noUpcoming: 'لا مهام قادمة',
    noDone: 'لا مهام منجزة بعد',
    noTasksDay: 'لا مهام لهذا اليوم',
    taskDetailTitle: 'مهمة',
    who: 'المسؤول',
    assignedTo: 'مُسندة إلى',
    when: 'الوقت',
    space: 'المساحة',
    project: 'المشروع',
    reminder: 'التذكير',
    repeat: 'التكرار',
    steps: 'الخطوات',
    newStepPlaceholder: 'خطوة جديدة...',
    voiceNote: 'ملاحظة صوتية',
    youSaidItAt: (time) => `قلتها الساعة ${time}`,
    withPeople: (people) => `مع ${people}، ساعة واحدة`,
    atWord: 'الساعة',
    notifications: 'الإشعارات',
    openCalendar: 'فتح التقويم',
    more: 'المزيد',
    newTaskTitle: 'مهمة جديدة',
    addTask: 'إضافة مهمة',
    dictateTask: 'إملاء مهمة',
    taskNamePlaceholder: 'ما الذي يجب إنجازه؟',
    pickTime: 'الوقت',
    lockTime: '10:20',
    lockDate: 'الأربعاء، 2 ديسمبر',
    friShort: 'الجمعة 4 ديسمبر',
    listeningOnLock: 'زيكي يستمع',
    listeningSubtitle: 'استماع أثناء قفل الشاشة',
    gotItBtn: 'تم الفهم',
    cancelBtn: 'إلغاء',
    sayTaskHint: 'تحدث بمهمتك…',
    stopListening: 'اضغط للإنهاء',
    zekyIsListening: 'يستمع…',
  },
  spaces: {
    title: 'المساحات',
    joinWithCode: 'انضمام',
    newSpace: 'مساحة جديدة',
    personalRow: 'شخصي',
    personalSub: (n) => `${n} مهام خاصة`,
    dashboard: 'لوحة الأداء',
    people: 'الأشخاص',
    roles: 'الأدوار',
    organization: 'الهيكل',
    meetings: 'الاجتماعات',
    goals: 'الأهداف',
    projects: 'المشاريع',
    calendar: 'التقويم',
    chats: 'المحادثات',
    thisSpace: 'هذه المساحة',
    openTasks: 'المهام المفتوحة',
    invite: 'دعوة',
    invitePeople: 'دعوة أشخاص',
    inviteLink: 'رابط الدعوة',
    joinCode: 'رمز الانضمام',
    membersCount: (n) => `${n} أعضاء`,
    rolesTitle: 'الأدوار',
    roleTabs: {
      Manager: 'مدير',
      Supervisor: 'مشرف',
      Member: 'عضو',
    },
    roleSubtitle: {
      Manager: 'تحكم كامل بالمساحة',
      Supervisor: 'قيادة الفريق والتقارير',
      Member: 'تنفيذ المهام اليومية',
    },
    rolePerms: {
      addTasks: 'إضافة المهام',
      assignTasks: 'تعيين المهام',
      deleteOthers: 'حذف مهام الآخرين',
      invitePeople: 'دعوة أشخاص',
      changeRoles: 'تغيير الأدوار',
      seeDashboard: 'عرض لوحة الأداء',
      manageBilling: 'إدارة الاشتراك',
    },
    dashboardTitle: 'لوحة الأداء',
    dashboardPeriods: {
      'This week': 'هذا الأسبوع',
      Month: 'الشهر',
      '3 months': '3 أشهر',
    },
    tasksDoneLabel: 'مهام منجزة',
    onTimeLabel: 'في الوقت',
    overdueLabel: 'متأخرة',
    meetingsLabel: 'الاجتماعات',
    thisWeekChart: 'المهام المكتملة',
    topTeam: 'الأكثر إنجازاً',
    newSpaceTitle: 'مساحة جديدة',
    spaceNameLabel: 'اسم المساحة',
    spaceKindLabel: 'النوع',
    linkJoinLabel: 'يمكن لأي شخص لديه الرابط الانضمام',
    linkJoinSub: 'رابط دعوة قابل للمشاركة',
    createSpace: 'إنشاء مساحة',
    joinSpaceTitle: 'الانضمام لمساحة',
    pasteInviteLink: 'الصق رابط الدعوة',
    codePlaceholder: 'أدخل الرمز من 8 أحرف',
    invalidCode: 'الرمز غير صحيح. جرّب T5WQ4821',
    tryCodeHint: 'رمز تجريبي: T5WQ4821',
    foundSpace: 'تم العثور على المساحة',
    listeningTitle: 'يستمع',
    listeningHint: 'تحدث بطبيعتك — زيكي يقسّم مهامك تلقائياً',
    tapToFinish: 'اضغط عند الانتهاء',
    divisionsSub: 'الفرق والوحدات',
    headOffice: 'المقر الرئيسي',
    justYou: 'لك وحدك',
    myPersonalTasks: 'مهامي الشخصية',
    joinASpace: 'الانضمام لمساحة',
    typeInstead: 'اكتب بدلاً من الصوت',
    confirm: 'تأكيد',
    chatTile: 'المحادثة',
    inCompanyDone: (count, company, done, total) =>
      `${count} أشخاص في ${company}. ${done} من ${total} مهام منجزة هذا الأسبوع.`,
    todayInSpace: (name) => `اليوم في ${name}`,
    peopleInSpace: (count, name) => `${count} أشخاص في ${name}.`,
    seatsCount: (spaces, seats) => `${spaces} مساحات · ${seats} مقعداً`,
    permsAccess: 'الصلاحيات والوصول',
    liveTeamNumbers: 'أرقام الفريق المباشرة',
    divisions: 'الأقسام',
    addCompany: 'إضافة شركة',
    finishedOnTime: 'أُنجزت في وقتها',
    meetingsRecorded: 'اجتماعات مسجّلة',
    donePerDay: 'المنجز يومياً',
    doneCount: (n) => `${n} منجزة`,
    name: 'الاسم',
    kind: 'النوع',
    enterCodeSub: 'أدخل الرمز الذي أرسله مديرك.',
    inShortPeople: (short, count) => `${short}، ${count} أشخاص`,
  },
  calendar: {
    title: 'التقويم',
    views: {
      Month: 'شهري',
      Week: 'أسبوعي',
      Day: 'يومي',
    },
    todayBtn: 'اليوم',
    connect: 'ربط',
    newEvent: 'موعد جديد',
    searchCalendar: 'بحث في التقويم',
    searchEventsOrTasks: 'ابحث في المواعيد أو المهام',
    december: 'ديسمبر',
    searchResults: 'نتائج البحث',
    itemsCount: (n) => (n === 1 ? 'عنصر واحد' : n === 2 ? 'عنصران' : `${n} عناصر`),
    toWord: 'إلى',
    withLabel: (people) => `، مع ${people}`,
    time: 'الوقت',
    place: 'المكان',
    people: 'الحضور',
    office: 'المكتب',
    dayLabel: 'اليوم',
    eventTitle: 'عنوان الموعد',
    voiceInput: 'إدخال صوتي',
    calendarSettings: 'إعدادات التقويم',
    eventNotes: 'ملاحظات الموعد',
    recordMeetingSub: 'يكتب الملخص والمهام تلقائياً',
    eventDetailsTitle: 'تفاصيل الموعد',
    when: 'الوقت',
    where: 'المكان',
    who: 'الحضور',
    reminder: 'التذكير',
    calendarLabel: 'التقويم',
    notes: 'الملاحظات',
    notesPlaceholder: 'أضف ملاحظات…',
    recordMeetingBtn: 'سجّل هذا الاجتماع عبر زيكي',
    addEvent: 'إضافة موعد',
    eventNameLabel: 'العنوان',
    dateLabel: 'التاريخ',
    startLabel: 'البداية',
    endLabel: 'النهاية',
    placeLabel: 'المكان',
    connectTitle: 'ربط التقويم',
    connectYourCalendar: 'اربط تقويمك',
    connectBody:
      'شاهد مواعيدك ومهامك في مكان واحد. زيكي يقرأ مواعيدك فقط ولا يغيّرها أبداً دون إذنك.',
    connectedSources: 'المصادر',
    connected: 'متصل',
    connectedCount: (n) => `متصل، ${n} تقاويم`,
    notConnected: 'غير متصل',
    calendarsToShow: 'التقاويم المعروضة',
    phoneCalendar: 'تقويم الهاتف',
    googleCalendar: 'تقويم Google',
    outlookCalendar: 'Outlook',
    addZekyEvents: 'إضافة مهام زيكي إلى تقويم الهاتف',
    addZekyEventsSub: 'عرض المهام المجدولة داخل التقويم',
    showOnCalendar: 'عرض على التقويم',
    calendars: {
      work: 'العمل',
      personal: 'شخصي',
      holidays: 'الإجازات',
    },
    noEventsDay: 'لا توجد مواعيد مجدولة',
    allDay: 'طوال اليوم',
    addLocation: 'أضف مكاناً',
    syncActive: 'متزامن',
  },
  chats: {
    title: 'المحادثات',
    tabs: {
      All: 'الكل',
      Spaces: 'المساحات',
      Direct: 'مباشرة',
    },
    newChat: 'محادثة جديدة',
    emptyTitle: 'لا توجد رسائل بعد',
    emptySubtitle: 'ابدأ التحية أو اضغط وتحدث لتحويل الصوت إلى مهام.',
    startChat: 'ابدأ محادثة',
    typeMessage: 'اكتب رسالة…',
    voiceMessage: 'رسالة صوتية',
    zekyHeardTask: 'التقط زيكي مهمة',
    addToTasks: 'إضافة للمهام',
    sendToChats: 'إرسال لمحادثة',
    addedToTasks: 'أُضيفت',
    newChatTitle: 'محادثة جديدة',
    pickPeople: 'اختر الأشخاص',
    sendTaskTitle: 'إرسال مهمة',
    sendTo: 'إرسال إلى',
    incomingCall: 'مكالمة صوتية واردة',
    calling: 'مكالمة صوتية',
    accept: 'رد',
    decline: 'رفض',
    mute: 'كتم',
    muted: 'مكتوم',
    speaker: 'مكبر الصوت',
    addPerson: 'إضافة',
    endCall: 'إنهاء',
    voiceCallLabel: (dur) => `مكالمة صوتية، ${dur}`,
    youSentVoice: 'أرسلت رسالة صوتية',
    taskSentPrefix: 'تم إرسال مهمة: ',
    newChatPreview: 'محادثة جديدة',
    defaultReply: 'تم، سجّلتها!',
    callWith: (name) => name,
    participantsInCall: (n) => `${n} في المكالمة`,
    encryptedNote: 'مكالمة فريق خاصة',
    searchChats: 'بحث في المحادثات',
    teamChannel: 'قناة الفريق',
    tapOpenTeamChannel: 'اضغط لفتح قناة الفريق',
    sunShort: 'الأحد',
    directMessages: 'الرسائل المباشرة',
    newShort: 'جديدة',
    noDirectMessages: 'لا توجد رسائل مباشرة بعد',
    noDirectMessagesSub: 'اضغط "جديدة" لبدء محادثة',
    directChat: 'محادثة مباشرة',
    teamSpace: 'مساحة فريق',
    startCall: 'بدء مكالمة',
    moreOptions: 'خيارات أخرى',
    sendMessageStart: 'أرسل رسالة لبدء المحادثة',
    zekyHeardTaskIn: (sender) => `التقط زيكي مهمة من رسالة ${sender}`,
    sendMessage: 'إرسال رسالة',
    sendVoiceNote: 'إرسال رسالة صوتية',
    voiceCallFrom: (space) => `مكالمة صوتية من ${space}`,
    onTheCall: (space, count) => `${space}، ${count} في المكالمة`,
    zekyRecordingCall: 'زيكي يسجّل المكالمة',
    tasksAndSummaryAfter: 'المهام والملخص جاهزان بعدها',
    addToCall: 'إضافة للمكالمة',
    addNToCall: (n) => `إضافة ${n} للمكالمة`,
    startChatWith: (n) => `بدء محادثة مع ${n}`,
    sendTheTask: 'إرسال المهمة',
    defaultToday11: 'اليوم الساعة 11:00 ص',
  },
  goals: {
    title: 'الأهداف',
    tabs: {
      Mine: 'أهدافي',
      Team: 'الفريق',
      Done: 'المنجزة',
    },
    newGoal: 'هدف جديد',
    searchGoals: 'بحث في الأهداف',
    teamProgress: 'تقدّم الفريق',
    keyResults: 'النتائج الرئيسية',
    linkedTasks: 'المهام المرتبطة',
    linkTask: 'ربط مهمة',
    linkATask: 'ربط مهمة',
    linkTaskToGoal: 'ربط مهمة بالهدف',
    noKeyResults: 'لا توجد نتائج رئيسية بعد',
    noLinkedTasks: 'لا توجد مهام مرتبطة بعد',
    needsFocus: 'يحتاج تركيزاً',
    tasksCountLabel: (d, t) => `${d} من ${t} مهام`,
    teamProgressDesc: (total) => `${total} مهام منجزة هذا الأسبوع، بزيادة 12% عن الأسبوع الماضي.`,
    daysInRow: (n) => `${n} أيام متتالية`,
    howMeasure: 'كيف نقيسه؟',
    byWhen: 'بحلول متى؟',
    whoseIsIt: 'لمن هذا الهدف؟',
    goalTitle: 'عنوان الهدف',
    addOne: '+1',
    owner: 'المسؤول',
    dueDate: 'الاستحقاق',
    measure: 'القياس',
    progress: 'التقدّم',
    newGoalTitle: 'هدف جديد',
    goalNameLabel: 'الهدف',
    addGoal: 'إضافة هدف',
    linkTaskTitle: 'ربط مهام',
    saveLinks: (n) => `ربط ${n} مهام`,
    ofTarget: (c, t) => `${c} من ${t}`,
    completedGoals: 'المكتملة',
    activeGoals: 'الأهداف النشطة',
    onTrack: 'في المسار',
    behind: 'متأخر',
    doneBadge: 'منجز',
    teamProgressSub: 'يتحدّث تلقائياً من المهام',
  },
  meetings: {
    title: 'الاجتماعات',
    record: 'تسجيل',
    searchMeetings: 'بحث في الاجتماعات',
    recordMeeting: 'سجّل اجتماعاً',
    recordMeetingSub: 'زيكي يستمع، يكتب الملخص ويستخرج المهام.',
    thisWeek: 'هذا الأسبوع',
    lastWeek: 'الأسبوع الماضي',
    whoInRoom: 'من في الاجتماع؟',
    whoInRoomSub: 'ليعرف زيكي من يتولى كل مهمة.',
    thatIsYou: (name) => `${name}، هذا أنت`,
    startRecording: 'بدء التسجيل',
    recordingTitle: 'جارٍ التسجيل',
    paused: 'متوقف مؤقتاً',
    recordingFourPeople: 'جارٍ التسجيل، 4 أشخاص',
    caughtTasksSoFar: (n) => (n === 1 ? 'التقط زيكي مهمة حتى الآن' : n === 2 ? 'التقط زيكي مهمتين حتى الآن' : `التقط زيكي ${n} مهام حتى الآن`),
    flagMoment: 'تحديد لحظة',
    stopRecording: 'إيقاف التسجيل',
    resumeRecording: 'استئناف التسجيل',
    pauseRecording: 'إيقاف مؤقت',
    liveTranscript: 'النص المباشر',
    stopAndSummarize: 'إيقاف وتلخيص',
    listeningToRoom: 'زيكي يستمع إلى الاجتماع',
    summaryTitle: 'ملخص الاجتماع',
    summaryTab: 'الملخص',
    tasksTab: (n) => `المهام ${n}`,
    transcriptTab: 'النص',
    keyPoints: 'النقاط الرئيسية',
    decisions: 'القرارات',
    suggestedTasks: 'المهام المقترحة',
    reviewTasks: 'مراجعة المهام',
    reviewTheTasks: 'راجع المهام',
    zekyFoundTasks: (n) => `اكتشف زيكي ${n} مهام. راجعها قبل إرسالها للفريق.`,
    nobodyYet: 'غير محدد بعد',
    noDate: 'بدون تاريخ',
    readTranscript: 'قراءة النص',
    shareSummary: 'مشاركة الملخص',
    reviewTasksTitle: 'مراجعة المهام',
    addSelected: (n) => (n === 1 ? 'إضافة مهمة' : n === 2 ? 'إضافة مهمتين' : `إضافة ${n} مهام`),
    transcriptTitle: 'النص الكامل',
    searchTranscript: 'بحث في النص',
    titleDurationMin: (title, min) => `${title}، ${min} دقيقة`,
    taskDetected: 'مهمة ملتقطة',
    shareSummaryTitle: 'مشاركة الملخص',
    sendToSpace: (space) => `إرسال إلى مساحة ${space}`,
    summaryAndTasksInChat: 'الملخص والمهام في المحادثة',
    copySummary: 'نسخ الملخص',
    pdfFile: 'ملف PDF',
    savedPdf: 'تم حفظ ملف PDF',
    linkToMeeting: 'رابط الاجتماع',
    anyoneWithLink: 'يمكن لأي شخص لديه الرابط الاستماع',
    shareTo: 'مشاركة في مساحة',
    sendSummaryBtn: 'إرسال الملخص',
    attendeesCount: (n) => `${n} في الاجتماع`,
    attendeeSub: 'تعرّف على المتحدث بالصوت',
    summaryPreview: (title, point, count) => `ملخص الاجتماع — ${title}: ${point} (${count} مهام)`,
    noMeetings: 'لا توجد اجتماعات بعد',
    minShort: (m) => `${m} دقيقة`,
  },
  projects: {
    title: 'المشاريع',
    tabs: {
      Active: 'النشطة',
      Done: 'المنجزة',
      Archive: 'الأرشيف',
    },
    newProject: 'مشروع جديد',
    searchProjects: 'بحث في المشاريع',
    stages: 'المراحل',
    board: 'اللوحة',
    timeline: 'الخط الزمني',
    addStage: 'إضافة مرحلة',
    stagesDoneOf: (d, t) => `${d} من ${t} مراحل منجزة`,
    dueComma: (space, due) => `${space}، الموعد ${due}`,
    spacePeopleDue: (space, people, due) => `${space}، ${people} أشخاص، الموعد ${due}`,
    inProgressSuffix: '، قيد التنفيذ',
    doneSuffix: '، تمت',
    startsPrefix: (date) => `، تبدأ ${date}`,
    ownerLabel: (range, owner) => `${range}، المسؤول ${owner}`,
    runningNow: (stage) => `${stage} قيد التنفيذ الآن`,
    startFromTemplate: 'ابدأ من قالب',
    dueDate: 'تاريخ الاستحقاق',
    starts: 'البداية',
    ends: 'النهاية',
    owner: 'المسؤول',
    boardCols: {
      todo: 'للتنفيذ',
      doing: 'جارٍ',
      done: 'تمت',
    },
    tapToMoveHint: 'اضغط على البطاقة لنقلها للمرحلة التالية',
    stageTasks: 'مهام المرحلة',
    markAllDone: 'إنهاء الكل',
    reopenAll: 'إعادة فتح الكل',
    newProjectTitle: 'مشروع جديد',
    projectNameLabel: 'اسم المشروع',
    templateLabel: 'القالب',
    createProject: 'إنشاء مشروع',
    newStageTitle: 'مرحلة جديدة',
    stageNameLabel: 'اسم المرحلة',
    startLabel: 'البداية',
    endLabel: 'النهاية',
    noProjects: 'لا توجد مشاريع هنا',
    duePrefix: 'الموعد',
    templateStages: {
      Blank: [],
      Campaign: ['الملخص', 'الإبداع', 'الإطلاق'],
      Launch: ['التجهيز', 'الاختبار', 'التشغيل'],
      Event: ['المكان', 'الدعوات', 'التنفيذ'],
    },
  },
  account: {
    title: 'الحساب',
    roleAtCompany: (role, company) => `${role} في ${company}`,
    onLabel: 'مفعّل',
    offLabel: 'متوقف',
    teamsPlanTitle: 'باقة الفرق',
    teamsPlanSub: 'تتجدد 2 ديسمبر 2027',
    manage: 'إدارة',
    myDetails: 'بياناتي',
    settings: 'الإعدادات',
    general: 'عام',
    tasksSection: 'المهام',
    security: 'الأمان',
    defaultReminderTime: 'وقت التذكير الافتراضي',
    changePassword: 'تغيير كلمة المرور',
    signedInDevices: 'الأجهزة المسجّلة',
    twoDevices: 'جهازان',
    notifications: 'الإشعارات',
    turnEverythingOff: 'إيقاف الكل دفعة واحدة',
    tellMeWhen: 'أبلغني عند',
    quietHours: 'ساعات الهدوء',
    fromToTime: (from, to) => `من ${from} إلى ${to}`,
    todaysTasksAt: (time) => `مهام اليوم الساعة ${time}`,
    yourVoice: 'صوتك',
    help: 'المساعدة',
    support: 'الدعم',
    privacy: 'الخصوصية',
    inviteFriends: 'دعوة الأصدقاء',
    freeMonth: 'شهر مجاني',
    logOut: 'تسجيل الخروج',
    deleteAccount: 'حذف حسابي',
    nameLabel: 'الاسم',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'رقم الهاتف',
    roleLabel: 'الدور',
    companyLabel: 'الشركة',
    saveChanges: 'حفظ التغييرات',
    language: 'اللغة',
    appearance: 'المظهر',
    weekStartsOn: 'بداية الأسبوع',
    timeFormat: 'تنسيق الوقت',
    defaultReminder: 'التذكير الافتراضي',
    hideFinishedTasks: 'إخفاء المهام المنجزة',
    soundOnDone: 'صوت عند إنجاز مهمة',
    notifAll: 'جميع الإشعارات',
    notifTaskDue: 'اقتراب موعد مهمة',
    notifAssigned: 'إسناد مهمة إليك',
    notifNewMessage: 'وصول رسالة جديدة',
    notifMeetingReady: 'جاهزية ملخص اجتماع',
    notifGoalMoves: 'تقدّم هدف',
    notifDnd: 'عدم الإزعاج',
    notifMorningBrief: 'ملخص الصباح',
    voicePrintActive: 'بصمة الصوت مفعّلة',
    voicePrintSub: 'محفوظة بخصوصية على هاتفك',
    zekyKnowsVoice: 'زيكي يعرف صوتك',
    voicePrintDeletedTitle: 'تم حذف بصمة الصوت',
    recordedNov12: 'سُجّلت 12 نوفمبر. يستجيب لك وحدك.',
    reRecordHint: 'اضغط "إعادة تسجيل صوتي" بالأسفل للتفعيل.',
    handsFreeSub: 'بدون لمس الهاتف',
    voicePrintUpdated: 'تم تحديث بصمة الصوت',
    heyZekyLabel: '«يا زيكي»',
    listenLockedLabel: 'الاستماع أثناء قفل الشاشة',
    replyOutLoudLabel: 'الرد بصوت مسموع',
    accentLabel: 'اللهجة',
    recordVoiceAgain: 'إعادة تسجيل صوتي',
    testVoice: 'اختبار أن زيكي يسمعني',
    deleteVoicePrint: 'حذف بصمة صوتي',
    helpTitle: 'المساعدة',
    searchQuestion: 'ابحث عن سؤالك',
    askZeky: 'اسأل زيكي',
    askZekySub: 'اطرح سؤالك بصوتك',
    talkToUs: 'تحدث معنا',
    talkToUsSub: 'نرد خلال دقائق',
    sendSuggestion: 'إرسال اقتراح',
    reportProblem: 'الإبلاغ عن مشكلة',
    versionLabel: 'الإصدار 2.0.0',
    askSupportBtn: 'تحدث مع الدعم',
    faqHeading: 'الأسئلة الشائعة',
    supportTitle: 'الدعم',
    supportSub: 'متاح الآن · ندى',
    supportTimestamp: 'اليوم، 10:12 ص. نرد خلال 5 دقائق.',
    supportPlaceholder: 'اكتب رسالة…',
    messagePlaceholder: 'رسالة',
    privacyTitle: 'الخصوصية',
    privacyBannerTitle: 'صوتك ملكك',
    privacyBannerBody:
      'تبقى بصمة الصوت على هاتفك فقط. تُحذف التسجيلات فور كتابة المهمة.',
    keepRecordings: 'حفظ تسجيلات الاجتماعات',
    keepRecordingsSub: 'لإعادة تشغيل النص الصوتي',
    keepRecordings30: 'لمدة 30 يوماً ثم تُحذف تلقائياً',
    helpImprove: 'المساعدة في تحسين زيكي',
    helpImproveSub: 'تشخيصات مجهولة فقط',
    helpImproveAnon: 'بيانات استخدام دون اسمك',
    deleteAllRecordings: 'حذف جميع تسجيلاتي',
    downloadMyData: 'تنزيل بياناتي',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfUse: 'شروط الاستخدام',
    dataExport: 'تصدير بياناتي',
    dataExportSub: 'تنزيل نسخة JSON',
    termsPrivacy: 'الشروط وسياسة الخصوصية',
    faqs: [
      {
        id: 'faq-voice',
        question: 'كيف أضيف مهمة بالصوت؟',
        answer:
          'اضغط مطولاً على زر "اضغط وتحدث" أسفل أي شاشة وقل ما تحتاج مع اليوم أو الشخص. يحوّله زيكي إلى مهام تلقائياً.',
      },
      {
        id: 'faq-voice-print',
        question: 'كيف يتعرّف زيكي على صوتي؟',
        answer:
          'تُحفظ بصمة صوتك على هاتفك فقط ليستجيب لك زيكي وحدك. يمكنك إعادة تسجيلها أو حذفها من الحساب › صوتك.',
      },
      {
        id: 'faq-invite',
        question: 'كيف أدعو فريقي؟',
        answer:
          'افتح مساحتك واضغط على الأشخاص، ثم انسخ رابط الدعوة أو شارك رمز الانضمام المكوّن من 8 أحرف.',
      },
      {
        id: 'faq-meeting',
        question: 'كيف أسجّل اجتماعاً؟',
        answer:
          'اذهب إلى الاجتماعات داخل مساحتك واضغط تسجيل. يكتب زيكي النص والنقاط والقرارات والمهام المقترحة مباشرة.',
      },
      {
        id: 'faq-plan',
        question: 'كيف أغيّر الباقة؟',
        answer:
          'افتح الحساب واضغط إدارة في بطاقة باقة الفرق لعرض خيارات الاشتراك والمقاعد.',
      },
    ],
    supportInitial: [
      { id: 'sup-1', isSelf: false, text: 'أهلاً سارة، معك ندى من فريق زيكي. كيف أساعدك؟' },
      { id: 'sup-2', isSelf: true, text: 'زيكي لا يسمعني عندما تكون الشاشة مقفلة' },
      {
        id: 'sup-3',
        isSelf: false,
        text: 'تم. افتحي "صوتك" من الحساب وفعّلي "الاستماع أثناء قفل الشاشة".',
      },
      {
        id: 'sup-4',
        isSelf: false,
        text: 'إذا استمرت المشكلة، أعيدي تسجيل صوتك في مكان هادئ.',
      },
      { id: 'sup-5', isSelf: true, text: 'اشتغلت تمام، شكراً لك' },
      { id: 'sup-6', isSelf: false, text: 'في أي وقت.' },
    ],
    supportReplies: [
      'تم، سجّل فريقنا رسالتك وسنتابع معك فوراً.',
      'افتح الحساب › صوتك وفعّل "الاستماع أثناء قفل الشاشة" لتجربة الوضع الحر.',
      'كل شيء متزامن من جانبنا. أخبرنا إذا احتجت أي مساعدة.',
      'شكراً لملاحظتك! شاركناها مع فريق المنتج.',
    ],
  },
};

export function getPhoneDict(locale: PackLocale): PhoneDict {
  return locale === 'ar' ? AR_DICT : EN_DICT;
}

const AR_PEOPLE_MAP: Record<string, string> = {
  You: 'أنت',
  Sara: 'سارة',
  Ahmed: 'أحمد',
  'Ahmed Ali': 'أحمد علي',
  Mona: 'منى',
  'Mona Hassan': 'منى حسن',
  Karim: 'كريم',
  'Karim Samy': 'كريم سامي',
  Nour: 'نور',
  'Nour Khaled': 'نور خالد',
  Omar: 'عمر',
  'Omar Adel': 'عمر عادل',
  Zeky: 'زيكي',
};

export function localizePerson(name: string, locale: PackLocale): string {
  if (locale !== 'ar') return name;
  return AR_PEOPLE_MAP[name] ?? name;
}

export function localizePeopleList(csv: string, locale: PackLocale): string {
  if (locale !== 'ar') return csv;
  return csv
    .split(',')
    .map((p) => localizePerson(p.trim(), locale))
    .join('، ');
}

const AR_REMINDER_MAP: Record<string, string> = {
  '15 minutes before': 'قبل 15 دقيقة',
  '5 minutes before': 'قبل 5 دقائق',
  '1 hour before': 'قبل ساعة',
  '1 day before': 'قبل يوم',
  Never: 'أبداً',
};

export function localizeReminder(val: string, locale: PackLocale): string {
  if (locale !== 'ar') return val;
  return AR_REMINDER_MAP[val] ?? val;
}

const AR_REPEAT_MAP: Record<string, string> = {
  Never: 'أبداً',
  Daily: 'يومياً',
  Weekly: 'أسبوعياً',
  Monthly: 'شهرياً',
};

export function localizeRepeat(val: string, locale: PackLocale): string {
  if (locale !== 'ar') return val;
  return AR_REPEAT_MAP[val] ?? val;
}

const AR_SETTING_MAP: Record<string, string> = {
  English: 'English',
  Arabic: 'العربية',
  French: 'Français',
  Spanish: 'Español',
  Light: 'فاتح',
  Dark: 'داكن',
  System: 'النظام',
  Saturday: 'السبت',
  Sunday: 'الأحد',
  Monday: 'الإثنين',
  '12 hour': '12 ساعة',
  '24 hour': '24 ساعة',
  'Egyptian English': 'الإنجليزية المصرية',
  'US English': 'الإنجليزية الأمريكية',
  'UK English': 'الإنجليزية البريطانية',
  'Egyptian Arabic': 'العربية المصرية',
  Percentage: 'نسبة مئوية',
  Number: 'رقم',
  'Tasks done': 'مهام منجزة',
  Currency: 'عملة',
  'Work team': 'فريق عمل',
  Project: 'مشروع',
  Personal: 'شخصي',
  Family: 'عائلة',
  Club: 'نادي',
  Friends: 'أصدقاء',
  Blank: 'فارغ',
  Campaign: 'حملة',
  Launch: 'إطلاق',
  Event: 'فعالية',
  Tomorrow: 'غداً',
  Today: 'اليوم',
  Yesterday: 'أمس',
  'Thu 3 Dec': 'الخميس 3 ديسمبر',
  'Fri 4 Dec': 'الجمعة 4 ديسمبر',
  'Sat 5 Dec': 'السبت 5 ديسمبر',
  'Next week': 'الأسبوع القادم',
  '31 December': '31 ديسمبر',
  '15 January': '15 يناير',
  '31 January': '31 يناير',
  '15 February': '15 فبراير',
  '1 March': '1 مارس',
  '31 March': '31 مارس',
  '1 Dec': '1 ديسمبر',
  '5 Dec': '5 ديسمبر',
  '10 Dec': '10 ديسمبر',
  '15 Dec': '15 ديسمبر',
  '20 Dec': '20 ديسمبر',
  Done: 'تمت',
  Manager: 'مدير',
  Supervisor: 'مشرف',
  Member: 'عضو',
  Thursday: 'الخميس',
  Wednesday: 'الأربعاء',
  'No date': 'بدون تاريخ',
  'Nobody yet': 'غير محدد بعد',
  'Ahmed, Mona and you': 'أحمد ومنى وأنت',
  'Ahmed and Mona': 'أحمد ومنى',
  'Karim and you': 'كريم وأنت',
  'Whole team': 'الفريق بالكامل',
  'Just you': 'لك وحدك',
  Office: 'المكتب',
  '1 hour before': 'قبل ساعة',
};

export function localizeOption(val: string, locale: PackLocale): string {
  if (locale !== 'ar') return val;
  return AR_SETTING_MAP[val] ?? val;
}

export function localizeSpaceKind(kind: ZekySpaceKind, locale: PackLocale): string {
  return localizeOption(kind, locale);
}

export function localizeProjectTemplate(tpl: ZekyProjectTemplate, locale: PackLocale): string {
  return localizeOption(tpl, locale);
}

export function localizeRoleTab(role: ZekyRoleTab, locale: PackLocale): string {
  return getPhoneDict(locale).spaces.roleTabs[role];
}

export function localizeWeekStart(ws: ZekyWeekStart, locale: PackLocale): string {
  return localizeOption(ws, locale);
}

export function localizeTimeFormat(tf: ZekyTimeFormat, locale: PackLocale): string {
  return localizeOption(tf, locale);
}

export function localizeSubLabel(val: string | undefined, locale: PackLocale): string | undefined {
  if (!val) return val;
  if (locale !== 'ar') return val;
  if (val === 'Done') return 'تمت';
  if (val === 'Personal') return 'شخصي';
  if (val === 'Tomorrow') return 'غداً';
  if (val === 'Today') return 'اليوم';
  return val;
}
