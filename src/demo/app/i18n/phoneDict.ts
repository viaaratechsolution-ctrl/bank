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

const FR_DICT: PhoneDict = {
  locale: 'fr',
  isRtl: false,
  tabs: {
    today: 'Aujourd’hui',
    tasks: 'Tâches',
    spaces: 'Espaces',
    account: 'Compte',
  },
  holdToTalk: 'Maintenir pour parler',
  common: {
    back: 'Retour',
    close: 'Fermer',
    closeSheet: 'Fermer la fenêtre',
    clearSearch: 'Effacer la recherche',
    searchByName: 'Rechercher par nom',
    search: 'Rechercher',
    edit: 'Modifier',
    done: 'Fait',
    save: 'Enregistrer',
    cancel: 'Annuler',
    add: 'Ajouter',
    added: 'Ajoutée',
    copied: 'Copié',
    copy: 'Copier',
    copyLink: 'Copier le lien',
    share: 'Partager',
    send: 'Envoyer',
    join: 'Rejoindre',
    next: 'Suivant',
    yes: 'Oui',
    no: 'Non',
    all: 'Tout',
    none: 'Aucun',
    personal: 'Personnel',
    team: 'Équipe',
    you: 'Vous',
    nothingHere: 'Rien ici',
    peopleCount: (n) => `${n} ${n === 1 ? 'personne' : 'personnes'}`,
    tasksDoneOf: (d, t) => `${d} sur ${t} faites`,
    tasksCount: (n) => `${n} ${n === 1 ? 'tâche' : 'tâches'}`,
    moreCount: (n) => `+${n} de plus`,
    minutesCount: (n) => `${n} ${n === 1 ? 'minute' : 'minutes'}`,
    daysLeft: (n) => `${n} jours restants`,
    now: 'Maintenant',
    today: 'Aujourd’hui',
    tomorrow: 'Demain',
    yesterday: 'Hier',
    any: 'Libre',
    noTimeSet: 'Aucune heure',
    lateSinceYesterday: 'En retard depuis hier',
    markAsDone: 'Marquer comme fait',
    completed: 'Terminée',
    addStep: 'Ajouter une étape',
    saveBoth: 'Enregistrer les deux',
    listening: 'Écoute…',
    heyZeky: 'Dis Zeky',
    playVoiceNote: 'Lire le mémo vocal',
    pauseVoiceNote: 'Mettre le mémo en pause',
  },
  feedback: {
    addedTwoTasks: '2 tâches ajoutées',
    eventAdded: 'Événement ajouté',
    taskSent: 'Tâche envoyée',
    linkedTasks: (n) => `${n} tâches liées`,
    goalAdded: 'Objectif ajouté',
    projectCreated: 'Projet créé',
    stageAdded: 'Étape ajoutée',
    spaceCreated: 'Espace créé',
    joinedSpace: 'Espace rejoint',
    saved: 'Enregistré',
    sentSummary: 'Résumé envoyé',
    copied: 'Copié',
    taskAdded: 'Tâche ajoutée',
    addedTasks: (n) => `${n} ${n === 1 ? 'tâche ajoutée' : 'tâches ajoutées'}`,
    allRecordingsDeleted: 'Tous les enregistrements supprimés',
    voicePrintDeleted: 'Empreinte vocale supprimée',
    recordingVoice: 'Enregistrement vocal…',
    zekyHeardYou: 'Zeky vous a bien entendu',
    loggedOutDemo: 'Déconnecté (démo)',
    accountProtectedDemo: 'Suppression désactivée dans la démo',
  },
  home: {
    todayTitle: 'Aujourd’hui',
    nextUp: 'À suivre',
    overdue: 'En retard',
    dueToday: 'Aujourd’hui',
    doneToday: 'Faites',
    personal: 'Personnel',
    seeAll: 'Tout voir',
    yourSpaces: 'Vos espaces',
    meetings: 'Réunions',
    calendar: 'Calendrier',
    chats: 'Messages',
    goals: 'Objectifs',
    projects: 'Projets',
    gotItTitle: 'Compris',
    gotItTwoTasks: 'Compris. Deux tâches.',
    checkBeforeSave: 'Vérifiez avant d’enregistrer.',
    gotItSubtitle: 'Modifier avant d’enregistrer',
    addBoth: 'Ajouter les deux',
    tasksTitle: 'Tâches',
    tasksTabs: {
      Today: 'Aujourd’hui',
      Upcoming: 'À venir',
      Overdue: 'En retard',
      Done: 'Faites',
    },
    morning: 'Matin',
    afternoon: 'Après-midi',
    anytime: 'À tout moment',
    timeline: 'Chronologie',
    noTasksToday: 'Rien de prévu aujourd’hui',
    noUpcoming: 'Aucune tâche à venir',
    noDone: 'Aucune tâche terminée',
    noTasksDay: 'Aucune tâche ce jour-là',
    taskDetailTitle: 'Tâche',
    who: 'Responsable',
    assignedTo: 'Assignée à',
    when: 'Quand',
    space: 'Espace',
    project: 'Projet',
    reminder: 'Rappel',
    repeat: 'Répéter',
    steps: 'Étapes',
    newStepPlaceholder: 'Nouvelle étape...',
    voiceNote: 'Note vocale',
    youSaidItAt: (time) => `Dit à ${time}`,
    withPeople: (people) => `Avec ${people}, 1 heure`,
    atWord: 'à',
    notifications: 'Notifications',
    openCalendar: 'Ouvrir le calendrier',
    more: 'Plus',
    newTaskTitle: 'Nouvelle tâche',
    addTask: 'Ajouter la tâche',
    dictateTask: 'Dicter une tâche',
    taskNamePlaceholder: 'Que faut-il faire ?',
    pickTime: 'Heure',
    lockTime: '10:20',
    lockDate: 'Mercredi 2 décembre',
    friShort: 'Ven 4 déc.',
    listeningOnLock: 'Zeky vous écoute',
    listeningSubtitle: 'Écoute écran verrouillé',
    gotItBtn: 'Compris',
    cancelBtn: 'Annuler',
    sayTaskHint: 'Dictez votre tâche…',
    stopListening: 'Appuyer pour finir',
    zekyIsListening: 'Écoute…',
  },
  spaces: {
    title: 'Espaces',
    joinWithCode: 'Rejoindre',
    newSpace: 'Nouvel espace',
    personalRow: 'Personnel',
    personalSub: (n) => `${n} tâches privées`,
    dashboard: 'Tableau de bord',
    people: 'Équipe',
    roles: 'Rôles',
    organization: 'Organisation',
    meetings: 'Réunions',
    goals: 'Objectifs',
    projects: 'Projets',
    calendar: 'Calendrier',
    chats: 'Messages',
    thisSpace: 'Cet espace',
    openTasks: 'Tâches ouvertes',
    invite: 'Inviter',
    invitePeople: 'Inviter des personnes',
    inviteLink: 'Lien d’invitation',
    joinCode: 'Code d’accès',
    membersCount: (n) => `${n} membres`,
    rolesTitle: 'Rôles',
    roleTabs: {
      Manager: 'Directeur',
      Supervisor: 'Superviseur',
      Member: 'Membre',
    },
    roleSubtitle: {
      Manager: 'Contrôle total de l’espace',
      Supervisor: 'Gère l’équipe et les suivis',
      Member: 'Exécution des tâches quotidiennes',
    },
    rolePerms: {
      addTasks: 'Ajouter des tâches',
      assignTasks: 'Assigner des tâches',
      deleteOthers: 'Supprimer les tâches d’autrui',
      invitePeople: 'Inviter des personnes',
      changeRoles: 'Changer les rôles',
      seeDashboard: 'Voir le tableau de bord',
      manageBilling: 'Gérer la facturation',
    },
    dashboardTitle: 'Tableau de bord',
    dashboardPeriods: {
      'This week': 'Cette semaine',
      Month: 'Mois',
      '3 months': '3 mois',
    },
    tasksDoneLabel: 'Tâches faites',
    onTimeLabel: 'À temps',
    overdueLabel: 'En retard',
    meetingsLabel: 'Réunions',
    thisWeekChart: 'Tâches terminées',
    topTeam: 'Meilleure équipe',
    newSpaceTitle: 'Nouvel espace',
    spaceNameLabel: 'Nom de l’espace',
    spaceKindLabel: 'Type',
    linkJoinLabel: 'Tout détenteur du lien peut rejoindre',
    linkJoinSub: 'Lien d’invitation partageable',
    createSpace: 'Créer l’espace',
    joinSpaceTitle: 'Rejoindre un espace',
    pasteInviteLink: 'Coller un lien d’invitation',
    codePlaceholder: 'Code à 8 caractères',
    invalidCode: 'Code introuvable. Essayez T5WQ4821',
    tryCodeHint: 'Code démo : T5WQ4821',
    foundSpace: 'Espace trouvé',
    listeningTitle: 'Écoute',
    listeningHint: 'Parlez naturellement — Zeky découpe vos tâches',
    tapToFinish: 'Appuyez une fois fini',
    divisionsSub: 'Équipes & pôles',
    headOffice: 'Siège social',
    justYou: 'Juste vous',
    myPersonalTasks: 'Mes tâches personnelles',
    joinASpace: 'Rejoindre un espace',
    typeInstead: 'Saisir au clavier',
    confirm: 'Confirmer',
    chatTile: 'Message',
    inCompanyDone: (count, company, done, total) =>
      `${count} ${count === 1 ? 'personne' : 'personnes'} chez ${company}. ${done} sur ${total} tâches faites cette semaine.`,
    todayInSpace: (name) => `Aujourd’hui dans ${name}`,
    peopleInSpace: (count, name) => `${count} personnes dans ${name}.`,
    seatsCount: (spaces, seats) => `${spaces} espaces · ${seats} places`,
    permsAccess: 'Droits & accès',
    liveTeamNumbers: 'Chiffres en direct',
    divisions: 'Pôles',
    addCompany: 'Ajouter une société',
    finishedOnTime: 'terminées à temps',
    meetingsRecorded: 'réunions enregistrées',
    donePerDay: 'Faites par jour',
    doneCount: (n) => `${n} faites`,
    name: 'Nom',
    kind: 'Type',
    enterCodeSub: 'Saisissez le code envoyé par votre responsable.',
    inShortPeople: (short, count) => `${short}, ${count} personnes`,
  },
  calendar: {
    title: 'Calendrier',
    views: {
      Month: 'Mois',
      Week: 'Semaine',
      Day: 'Jour',
    },
    todayBtn: 'Auj.',
    connect: 'Connecter',
    newEvent: 'Nouvel événement',
    searchCalendar: 'Rechercher dans le calendrier',
    searchEventsOrTasks: 'Rechercher événements ou tâches',
    december: 'Décembre',
    searchResults: 'Résultats de recherche',
    itemsCount: (n) => `${n} ${n === 1 ? 'élément' : 'éléments'}`,
    toWord: 'à',
    withLabel: (people) => `, avec ${people}`,
    time: 'Heure',
    place: 'Lieu',
    people: 'Personnes',
    office: 'Bureau',
    dayLabel: 'Jour',
    eventTitle: 'Titre de l’événement',
    voiceInput: 'Saisie vocale',
    calendarSettings: 'Réglages calendrier',
    eventNotes: 'Notes de l’événement',
    recordMeetingSub: 'Rédige le résumé et les tâches',
    eventDetailsTitle: 'Événement',
    when: 'Quand',
    where: 'Où',
    who: 'Avec qui',
    reminder: 'Rappel',
    calendarLabel: 'Calendrier',
    notes: 'Notes',
    notesPlaceholder: 'Ajouter des notes…',
    recordMeetingBtn: 'Enregistrer cette réunion avec Zeky',
    addEvent: 'Ajouter',
    eventNameLabel: 'Titre',
    dateLabel: 'Date',
    startLabel: 'Début',
    endLabel: 'Fin',
    placeLabel: 'Lieu',
    connectTitle: 'Connecter un agenda',
    connectYourCalendar: 'Connectez votre calendrier',
    connectBody:
      'Voyez événements et tâches au même endroit. Zeky lit vos événements sans jamais les modifier sans accord.',
    connectedSources: 'Sources',
    connected: 'Connecté',
    connectedCount: (n) => `Connecté, ${n} agendas`,
    notConnected: 'Non connecté',
    calendarsToShow: 'Agendas affichés',
    phoneCalendar: 'Agenda du téléphone',
    googleCalendar: 'Google Agenda',
    outlookCalendar: 'Outlook',
    addZekyEvents: 'Ajouter les tâches Zeky à l’agenda',
    addZekyEventsSub: 'Afficher les tâches planifiées',
    showOnCalendar: 'Afficher au calendrier',
    calendars: {
      work: 'Travail',
      personal: 'Personnel',
      holidays: 'Congés',
    },
    noEventsDay: 'Aucun événement prévu',
    allDay: 'Toute la journée',
    addLocation: 'Ajouter un lieu',
    syncActive: 'Synchronisé',
  },
  chats: {
    title: 'Messages',
    tabs: {
      All: 'Tous',
      Spaces: 'Espaces',
      Direct: 'Directs',
    },
    newChat: 'Nouvelle discussion',
    emptyTitle: 'Aucun message',
    emptySubtitle: 'Dites bonjour ou maintenez le micro pour créer des tâches.',
    startChat: 'Démarrer',
    typeMessage: 'Message…',
    voiceMessage: 'Message vocal',
    zekyHeardTask: 'Zeky a détecté une tâche',
    addToTasks: 'Ajouter aux tâches',
    sendToChats: 'Envoyer au chat',
    addedToTasks: 'Ajoutée',
    newChatTitle: 'Nouvelle discussion',
    pickPeople: 'Choisir des membres',
    sendTaskTitle: 'Envoyer la tâche',
    sendTo: 'Envoyer à',
    incomingCall: 'Appel vocal entrant',
    calling: 'Appel vocal',
    accept: 'Répondre',
    decline: 'Refuser',
    mute: 'Muet',
    muted: 'Muet',
    speaker: 'Haut-parleur',
    addPerson: 'Ajouter',
    endCall: 'Raccrocher',
    voiceCallLabel: (dur) => `Appel vocal, ${dur}`,
    youSentVoice: 'Vous avez envoyé un vocal',
    taskSentPrefix: 'Tâche envoyée : ',
    newChatPreview: 'Nouvelle discussion',
    defaultReply: 'Bien reçu, c’est noté !',
    callWith: (name) => name,
    participantsInCall: (n) => `${n} en appel`,
    encryptedNote: 'Appel d’équipe privé',
    searchChats: 'Rechercher discussions',
    teamChannel: 'Canal d’équipe',
    tapOpenTeamChannel: 'Appuyer pour ouvrir le canal',
    sunShort: 'Dim',
    directMessages: 'Messages directs',
    newShort: 'Nouveau',
    noDirectMessages: 'Aucun message direct',
    noDirectMessagesSub: 'Appuyez sur « Nouveau » pour démarrer',
    directChat: 'Discussion directe',
    teamSpace: 'Espace d’équipe',
    startCall: 'Lancer un appel',
    moreOptions: 'Plus d’options',
    sendMessageStart: 'Envoyez un message pour démarrer',
    zekyHeardTaskIn: (sender) => `Zeky a capté une tâche de ${sender}`,
    sendMessage: 'Envoyer le message',
    sendVoiceNote: 'Envoyer un vocal',
    voiceCallFrom: (space) => `Appel vocal depuis ${space}`,
    onTheCall: (space, count) => `${space}, ${count} en ligne`,
    zekyRecordingCall: 'Zeky enregistre l’appel',
    tasksAndSummaryAfter: 'Tâches et résumé générés ensuite',
    addToCall: 'Ajouter à l’appel',
    addNToCall: (n) => `Ajouter ${n} à l’appel`,
    startChatWith: (n) => `Discuter avec ${n}`,
    sendTheTask: 'Envoyer la tâche',
    defaultToday11: 'Aujourd’hui à 11:00',
  },
  goals: {
    title: 'Objectifs',
    tabs: {
      Mine: 'Mes objectifs',
      Team: 'Équipe',
      Done: 'Atteints',
    },
    newGoal: 'Nouvel objectif',
    searchGoals: 'Rechercher des objectifs',
    teamProgress: 'Avancement équipe',
    keyResults: 'Résultats clés',
    linkedTasks: 'Tâches liées',
    linkTask: 'Lier tâche',
    linkATask: 'Lier une tâche',
    linkTaskToGoal: 'Lier une tâche à l’objectif',
    noKeyResults: 'Aucun résultat clé',
    noLinkedTasks: 'Aucune tâche liée',
    needsFocus: 'À surveiller',
    tasksCountLabel: (d, t) => `${d} sur ${t} tâches`,
    teamProgressDesc: (total) => `${total} tâches faites cette semaine, +12 % vs la semaine passée.`,
    daysInRow: (n) => `${n} jours d’affilée`,
    howMeasure: 'Comment le mesurer ?',
    byWhen: 'Pour quand ?',
    whoseIsIt: 'À qui appartient-il ?',
    goalTitle: 'Titre de l’objectif',
    addOne: '+1',
    owner: 'Responsable',
    dueDate: 'Échéance',
    measure: 'Mesure',
    progress: 'Avancement',
    newGoalTitle: 'Nouvel objectif',
    goalNameLabel: 'Objectif',
    addGoal: 'Ajouter l’objectif',
    linkTaskTitle: 'Lier des tâches',
    saveLinks: (n) => `Lier ${n} ${n === 1 ? 'tâche' : 'tâches'}`,
    ofTarget: (c, t) => `${c} sur ${t}`,
    completedGoals: 'Atteints',
    activeGoals: 'Objectifs actifs',
    onTrack: 'En bonne voie',
    behind: 'En retard',
    doneBadge: 'Atteint',
    teamProgressSub: 'Mis à jour en direct',
  },
  meetings: {
    title: 'Réunions',
    record: 'Enregistrer',
    searchMeetings: 'Rechercher réunions',
    recordMeeting: 'Enregistrer une réunion',
    recordMeetingSub: 'Zeky écoute, rédige le résumé et extrait les tâches.',
    thisWeek: 'Cette semaine',
    lastWeek: 'Semaine dernière',
    whoInRoom: 'Qui est présent ?',
    whoInRoomSub: 'Pour que Zeky sache à qui assigner chaque tâche.',
    thatIsYou: (name) => `${name}, c’est vous`,
    startRecording: 'Démarrer',
    recordingTitle: 'Enregistrement',
    paused: 'En pause',
    recordingFourPeople: 'Enregistrement, 4 personnes',
    caughtTasksSoFar: (n) => `Zeky a capté ${n} ${n === 1 ? 'tâche' : 'tâches'}`,
    flagMoment: 'Marquer un moment',
    stopRecording: 'Arrêter',
    resumeRecording: 'Reprendre',
    pauseRecording: 'Pause',
    liveTranscript: 'Transcription directe',
    stopAndSummarize: 'Arrêter et résumer',
    listeningToRoom: 'Zeky écoute la salle',
    summaryTitle: 'Résumé réunion',
    summaryTab: 'Résumé',
    tasksTab: (n) => `Tâches ${n}`,
    transcriptTab: 'Texte',
    keyPoints: 'Points clés',
    decisions: 'Décisions',
    suggestedTasks: 'Tâches suggérées',
    reviewTasks: 'Revoir les tâches',
    reviewTheTasks: 'Revoir les tâches',
    zekyFoundTasks: (n) => `Zeky a repéré ${n} tâches. Vérifiez avant envoi.`,
    nobodyYet: 'Personne encore',
    noDate: 'Sans date',
    readTranscript: 'Lire la transcription',
    shareSummary: 'Partager le résumé',
    reviewTasksTitle: 'Revoir les tâches',
    addSelected: (n) => `Ajouter ${n} ${n === 1 ? 'tâche' : 'tâches'}`,
    transcriptTitle: 'Transcription',
    searchTranscript: 'Rechercher dans le texte',
    titleDurationMin: (title, min) => `${title}, ${min} minutes`,
    taskDetected: 'Tâche détectée',
    shareSummaryTitle: 'Partager le résumé',
    sendToSpace: (space) => `Envoyer dans l’espace ${space}`,
    summaryAndTasksInChat: 'Résumé et tâches dans le chat',
    copySummary: 'Copier le résumé',
    pdfFile: 'Fichier PDF',
    savedPdf: 'PDF enregistré',
    linkToMeeting: 'Lien de la réunion',
    anyoneWithLink: 'Tout détenteur du lien peut écouter',
    shareTo: 'Partager dans l’espace',
    sendSummaryBtn: 'Envoyer le résumé',
    attendeesCount: (n) => `${n} présents`,
    attendeeSub: 'Voix identifiée automatiquement',
    summaryPreview: (title, point, count) =>
      `Résumé — ${title} : ${point} (${count} tâches)`,
    noMeetings: 'Aucune réunion',
    minShort: (m) => `${m} min`,
  },
  projects: {
    title: 'Projets',
    tabs: {
      Active: 'Actifs',
      Done: 'Terminés',
      Archive: 'Archives',
    },
    newProject: 'Nouveau projet',
    searchProjects: 'Rechercher projets',
    stages: 'Étapes',
    board: 'Tableau',
    timeline: 'Planning',
    addStage: 'Ajouter une étape',
    stagesDoneOf: (d, t) => `${d} sur ${t} étapes faites`,
    dueComma: (space, due) => `${space}, échéance ${due}`,
    spacePeopleDue: (space, people, due) => `${space}, ${people} personnes, échéance ${due}`,
    inProgressSuffix: ', en cours',
    doneSuffix: ', fait',
    startsPrefix: (date) => `, début ${date}`,
    ownerLabel: (range, owner) => `${range}, resp. ${owner}`,
    runningNow: (stage) => `${stage} en cours maintenant`,
    startFromTemplate: 'Partir d’un modèle',
    dueDate: 'Échéance',
    starts: 'Début',
    ends: 'Fin',
    owner: 'Responsable',
    boardCols: {
      todo: 'À faire',
      doing: 'En cours',
      done: 'Fait',
    },
    tapToMoveHint: 'Appuyez sur une carte pour l’avancer',
    stageTasks: 'Tâches de l’étape',
    markAllDone: 'Tout terminer',
    reopenAll: 'Tout rouvrir',
    newProjectTitle: 'Nouveau projet',
    projectNameLabel: 'Nom du projet',
    templateLabel: 'Modèle',
    createProject: 'Créer le projet',
    newStageTitle: 'Nouvelle étape',
    stageNameLabel: 'Nom de l’étape',
    startLabel: 'Début',
    endLabel: 'Fin',
    noProjects: 'Aucun projet ici',
    duePrefix: 'Échéance',
    templateStages: {
      Blank: [],
      Campaign: ['Brief', 'Création', 'Lancement'],
      Launch: ['Prépa', 'Tests', 'Mise en ligne'],
      Event: ['Lieu', 'Invitations', 'Jour J'],
    },
  },
  account: {
    title: 'Compte',
    roleAtCompany: (role, company) => `${role} chez ${company}`,
    onLabel: 'Activé',
    offLabel: 'Désactivé',
    teamsPlanTitle: 'Forfait Équipes',
    teamsPlanSub: 'Renouvelé le 2 déc. 2027',
    manage: 'Gérer',
    myDetails: 'Mes infos',
    settings: 'Paramètres',
    general: 'Général',
    tasksSection: 'Tâches',
    security: 'Sécurité',
    defaultReminderTime: 'Heure de rappel par défaut',
    changePassword: 'Changer le mot de passe',
    signedInDevices: 'Appareils connectés',
    twoDevices: '2 appareils',
    notifications: 'Notifications',
    turnEverythingOff: 'Tout couper d’un coup',
    tellMeWhen: 'M’alerter quand',
    quietHours: 'Heures calmes',
    fromToTime: (from, to) => `De ${from} à ${to}`,
    todaysTasksAt: (time) => `Tâches du jour à ${time}`,
    yourVoice: 'Votre voix',
    help: 'Aide',
    support: 'Support',
    privacy: 'Confidentialité',
    inviteFriends: 'Inviter des amis',
    freeMonth: '1 mois offert',
    logOut: 'Se déconnecter',
    deleteAccount: 'Supprimer mon compte',
    nameLabel: 'Nom',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    roleLabel: 'Poste',
    companyLabel: 'Entreprise',
    saveChanges: 'Enregistrer',
    language: 'Langue',
    appearance: 'Apparence',
    weekStartsOn: 'Début de semaine',
    timeFormat: 'Format de l’heure',
    defaultReminder: 'Rappel par défaut',
    hideFinishedTasks: 'Masquer les tâches faites',
    soundOnDone: 'Son quand une tâche est faite',
    notifAll: 'Toutes les notifications',
    notifTaskDue: 'Une tâche arrive à échéance',
    notifAssigned: 'On me confie une tâche',
    notifNewMessage: 'Un nouveau message arrive',
    notifMeetingReady: 'Un résumé de réunion est prêt',
    notifGoalMoves: 'Un objectif progresse',
    notifDnd: 'Ne pas déranger',
    notifMorningBrief: 'Brief du matin',
    voicePrintActive: 'Empreinte vocale active',
    voicePrintSub: 'Stockée en privé sur ce téléphone',
    zekyKnowsVoice: 'Zeky reconnaît votre voix',
    voicePrintDeletedTitle: 'Empreinte vocale supprimée',
    recordedNov12: 'Enregistrée le 12 novembre. Ne répond qu’à vous.',
    reRecordHint: 'Appuyez sur « Réenregistrer ma voix » pour activer.',
    handsFreeSub: 'Mains libres, sans toucher au téléphone',
    voicePrintUpdated: 'Empreinte vocale mise à jour',
    heyZekyLabel: '« Dis Zeky »',
    listenLockedLabel: 'Écouter écran verrouillé',
    replyOutLoudLabel: 'Répondre à voix haute',
    accentLabel: 'Accent',
    recordVoiceAgain: 'Réenregistrer ma voix',
    testVoice: 'Tester que Zeky m’entend',
    deleteVoicePrint: 'Supprimer mon empreinte',
    helpTitle: 'Aide',
    searchQuestion: 'Rechercher une question',
    askZeky: 'Demander à Zeky',
    askZekySub: 'Posez votre question à voix haute',
    talkToUs: 'Nous parler',
    talkToUsSub: 'Réponse en quelques minutes',
    sendSuggestion: 'Envoyer une suggestion',
    reportProblem: 'Signaler un problème',
    versionLabel: 'Version 2.0.0',
    askSupportBtn: 'Écrire au support',
    faqHeading: 'Questions fréquentes',
    supportTitle: 'Support',
    supportSub: 'En ligne · Nada',
    supportTimestamp: 'Aujourd’hui à 10:12. Réponse sous 5 min.',
    supportPlaceholder: 'Écrire un message…',
    messagePlaceholder: 'Message',
    privacyTitle: 'Confidentialité',
    privacyBannerTitle: 'Votre voix vous appartient',
    privacyBannerBody:
      'L’empreinte reste sur votre téléphone. Les audios sont supprimés dès la création de la tâche.',
    keepRecordings: 'Garder les audios de réunion',
    keepRecordingsSub: 'Pour réécouter la transcription',
    keepRecordings30: 'Pendant 30 jours puis supprimés',
    helpImprove: 'Aider à améliorer Zeky',
    helpImproveSub: 'Diagnostics anonymes uniquement',
    helpImproveAnon: 'Données d’usage sans votre nom',
    deleteAllRecordings: 'Supprimer tous mes audios',
    downloadMyData: 'Télécharger mes données',
    privacyPolicy: 'Politique de confidentialité',
    termsOfUse: 'Conditions d’utilisation',
    dataExport: 'Exporter mes données',
    dataExportSub: 'Télécharger copie JSON',
    termsPrivacy: 'Conditions & confidentialité',
    faqs: [
      {
        id: 'faq-voice',
        question: 'Comment ajouter une tâche à la voix ?',
        answer:
          'Maintenez le bouton « Maintenir pour parler » en bas de l’écran et dites ce qu’il faut faire avec un jour ou un collègue.',
      },
      {
        id: 'faq-voice-print',
        question: 'Comment Zeky reconnaît-il ma voix ?',
        answer:
          'Votre empreinte vocale reste uniquement sur votre téléphone pour ne répondre qu’à vous. Gérez-la dans Compte › Votre voix.',
      },
      {
        id: 'faq-invite',
        question: 'Comment inviter mon équipe ?',
        answer:
          'Ouvrez votre espace, touchez Équipe puis copiez le lien d’invitation ou partagez le code à 8 caractères.',
      },
      {
        id: 'faq-meeting',
        question: 'Comment enregistrer une réunion ?',
        answer:
          'Allez dans Réunions puis touchez Enregistrer. Zeky génère en direct la transcription, les points clés et les tâches.',
      },
      {
        id: 'faq-plan',
        question: 'Comment changer de forfait ?',
        answer:
          'Ouvrez Compte puis touchez Gérer sur la carte Forfait Équipes pour voir les options et places.',
      },
    ],
    supportInitial: [
      { id: 'sup-1', isSelf: false, text: 'Bonjour Sara, ici Nada de l’équipe Zeky. Comment puis-je vous aider ?' },
      { id: 'sup-2', isSelf: true, text: 'Zeky ne m’entend pas quand le téléphone est verrouillé' },
      {
        id: 'sup-3',
        isSelf: false,
        text: 'Compris. Ouvrez « Votre voix » dans Compte et activez « Écouter écran verrouillé ».',
      },
      {
        id: 'sup-4',
        isSelf: false,
        text: 'Si le souci persiste, réenregistrez votre voix dans un endroit calme.',
      },
      { id: 'sup-5', isSelf: true, text: 'Ça fonctionne, merci beaucoup' },
      { id: 'sup-6', isSelf: false, text: 'Avec plaisir.' },
    ],
    supportReplies: [
      'Bien reçu. Notre équipe a noté votre message et reviendra vite vers vous.',
      'Ouvrez Compte › Votre voix et activez « Écouter écran verrouillé » pour tester le mains libres.',
      'Tout est synchronisé de notre côté. Dites-nous si vous avez besoin d’autre chose.',
      'Merci pour votre retour ! Nous l’avons partagé avec l’équipe produit.',
    ],
  },
};

const ES_DICT: PhoneDict = {
  locale: 'es',
  isRtl: false,
  tabs: {
    today: 'Hoy',
    tasks: 'Tareas',
    spaces: 'Espacios',
    account: 'Cuenta',
  },
  holdToTalk: 'Mantén para hablar',
  common: {
    back: 'Atrás',
    close: 'Cerrar',
    closeSheet: 'Cerrar ventana',
    clearSearch: 'Borrar búsqueda',
    searchByName: 'Buscar por nombre',
    search: 'Buscar',
    edit: 'Editar',
    done: 'Hecho',
    save: 'Guardar',
    cancel: 'Cancelar',
    add: 'Añadir',
    added: 'Añadida',
    copied: 'Copiado',
    copy: 'Copiar',
    copyLink: 'Copiar enlace',
    share: 'Compartir',
    send: 'Enviar',
    join: 'Unirse',
    next: 'Siguiente',
    yes: 'Sí',
    no: 'No',
    all: 'Todo',
    none: 'Ninguno',
    personal: 'Personal',
    team: 'Equipo',
    you: 'Tú',
    nothingHere: 'Nada por aquí',
    peopleCount: (n) => `${n} ${n === 1 ? 'persona' : 'personas'}`,
    tasksDoneOf: (d, t) => `${d} de ${t} hechas`,
    tasksCount: (n) => `${n} ${n === 1 ? 'tarea' : 'tareas'}`,
    moreCount: (n) => `+${n} más`,
    minutesCount: (n) => `${n} ${n === 1 ? 'minuto' : 'minutos'}`,
    daysLeft: (n) => `quedan ${n} días`,
    now: 'Ahora',
    today: 'Hoy',
    tomorrow: 'Mañana',
    yesterday: 'Ayer',
    any: 'Libre',
    noTimeSet: 'Sin hora',
    lateSinceYesterday: 'Atrasada desde ayer',
    markAsDone: 'Marcar hecha',
    completed: 'Completada',
    addStep: 'Añadir paso',
    saveBoth: 'Guardar ambas',
    listening: 'Escuchando…',
    heyZeky: 'Oye Zeky',
    playVoiceNote: 'Reproducir nota de voz',
    pauseVoiceNote: 'Pausar nota de voz',
  },
  feedback: {
    addedTwoTasks: '2 tareas añadidas',
    eventAdded: 'Evento añadido',
    taskSent: 'Tarea enviada',
    linkedTasks: (n) => `${n} tareas vinculadas`,
    goalAdded: 'Meta añadida',
    projectCreated: 'Proyecto creado',
    stageAdded: 'Etapa añadida',
    spaceCreated: 'Espacio creado',
    joinedSpace: 'Unido al espacio',
    saved: 'Guardado',
    sentSummary: 'Resumen enviado',
    copied: 'Copiado',
    taskAdded: 'Tarea añadida',
    addedTasks: (n) => `${n} ${n === 1 ? 'tarea añadida' : 'tareas añadidas'}`,
    allRecordingsDeleted: 'Grabaciones eliminadas',
    voicePrintDeleted: 'Huella de voz eliminada',
    recordingVoice: 'Grabando huella de voz…',
    zekyHeardYou: 'Zeky te escuchó claro',
    loggedOutDemo: 'Sesión cerrada (demo)',
    accountProtectedDemo: 'Eliminación desactivada en demo',
  },
  home: {
    todayTitle: 'Hoy',
    nextUp: 'Lo que sigue',
    overdue: 'Atrasadas',
    dueToday: 'Hoy',
    doneToday: 'Hechas',
    personal: 'Personal',
    seeAll: 'Ver todo',
    yourSpaces: 'Tus espacios',
    meetings: 'Reuniones',
    calendar: 'Calendario',
    chats: 'Chats',
    goals: 'Metas',
    projects: 'Proyectos',
    gotItTitle: 'Entendido',
    gotItTwoTasks: 'Entendido. Dos tareas.',
    checkBeforeSave: 'Revísalas antes de guardar.',
    gotItSubtitle: 'Editar antes de guardar',
    addBoth: 'Añadir ambas',
    tasksTitle: 'Tareas',
    tasksTabs: {
      Today: 'Hoy',
      Upcoming: 'Próximas',
      Overdue: 'Atrasadas',
      Done: 'Hechas',
    },
    morning: 'Mañana',
    afternoon: 'Tarde',
    anytime: 'Cualquier hora',
    timeline: 'Agenda',
    noTasksToday: 'Nada pendiente hoy',
    noUpcoming: 'Sin tareas próximas',
    noDone: 'Aún sin tareas hechas',
    noTasksDay: 'Sin tareas este día',
    taskDetailTitle: 'Tarea',
    who: 'Quién',
    assignedTo: 'Asignada a',
    when: 'Cuándo',
    space: 'Espacio',
    project: 'Proyecto',
    reminder: 'Recordatorio',
    repeat: 'Repetir',
    steps: 'Pasos',
    newStepPlaceholder: 'Nuevo paso...',
    voiceNote: 'Nota de voz',
    youSaidItAt: (time) => `Lo dijiste a las ${time}`,
    withPeople: (people) => `Con ${people}, 1 hora`,
    atWord: 'a las',
    notifications: 'Notificaciones',
    openCalendar: 'Abrir calendario',
    more: 'Más',
    newTaskTitle: 'Nueva tarea',
    addTask: 'Añadir tarea',
    dictateTask: 'Dictar tarea',
    taskNamePlaceholder: '¿Qué hay que hacer?',
    pickTime: 'Hora',
    lockTime: '10:20',
    lockDate: 'Miércoles, 2 de diciembre',
    friShort: 'Vie 4 dic',
    listeningOnLock: 'Zeky está escuchando',
    listeningSubtitle: 'Manos libres en pantalla bloqueada',
    gotItBtn: 'Entendido',
    cancelBtn: 'Cancelar',
    sayTaskHint: 'Di tu tarea…',
    stopListening: 'Toca para terminar',
    zekyIsListening: 'Escuchando…',
  },
  spaces: {
    title: 'Espacios',
    joinWithCode: 'Unirse',
    newSpace: 'Nuevo espacio',
    personalRow: 'Personal',
    personalSub: (n) => `${n} tareas privadas`,
    dashboard: 'Panel',
    people: 'Equipo',
    roles: 'Roles',
    organization: 'Organización',
    meetings: 'Reuniones',
    goals: 'Metas',
    projects: 'Proyectos',
    calendar: 'Calendario',
    chats: 'Chats',
    thisSpace: 'Este espacio',
    openTasks: 'Tareas abiertas',
    invite: 'Invitar',
    invitePeople: 'Invitar personas',
    inviteLink: 'Enlace de invitación',
    joinCode: 'Código de acceso',
    membersCount: (n) => `${n} miembros`,
    rolesTitle: 'Roles',
    roleTabs: {
      Manager: 'Director',
      Supervisor: 'Supervisor',
      Member: 'Miembro',
    },
    roleSubtitle: {
      Manager: 'Control total del espacio',
      Supervisor: 'Lidera equipo y reportes',
      Member: 'Ejecución de tareas diarias',
    },
    rolePerms: {
      addTasks: 'Añadir tareas',
      assignTasks: 'Asignar tareas',
      deleteOthers: 'Borrar tareas de otros',
      invitePeople: 'Invitar personas',
      changeRoles: 'Cambiar roles',
      seeDashboard: 'Ver el panel',
      manageBilling: 'Gestionar pagos',
    },
    dashboardTitle: 'Panel',
    dashboardPeriods: {
      'This week': 'Esta semana',
      Month: 'Mes',
      '3 months': '3 meses',
    },
    tasksDoneLabel: 'Tareas hechas',
    onTimeLabel: 'A tiempo',
    overdueLabel: 'Atrasadas',
    meetingsLabel: 'Reuniones',
    thisWeekChart: 'Tareas completadas',
    topTeam: 'Mejor equipo',
    newSpaceTitle: 'Nuevo espacio',
    spaceNameLabel: 'Nombre del espacio',
    spaceKindLabel: 'Tipo',
    linkJoinLabel: 'Cualquiera con el enlace puede unirse',
    linkJoinSub: 'Enlace compartible',
    createSpace: 'Crear espacio',
    joinSpaceTitle: 'Unirse a un espacio',
    pasteInviteLink: 'Pega un enlace',
    codePlaceholder: 'Código de 8 caracteres',
    invalidCode: 'Código no encontrado. Prueba T5WQ4821',
    tryCodeHint: 'Código demo: T5WQ4821',
    foundSpace: 'Espacio encontrado',
    listeningTitle: 'Escuchando',
    listeningHint: 'Habla natural — Zeky separa tus tareas',
    tapToFinish: 'Toca al terminar',
    divisionsSub: 'Equipos y áreas',
    headOffice: 'Sede central',
    justYou: 'Solo tú',
    myPersonalTasks: 'Mis tareas personales',
    joinASpace: 'Unirse a un espacio',
    typeInstead: 'Escribir en su lugar',
    confirm: 'Confirmar',
    chatTile: 'Chat',
    inCompanyDone: (count, company, done, total) =>
      `${count} ${count === 1 ? 'persona' : 'personas'} en ${company}. ${done} de ${total} hechas esta semana.`,
    todayInSpace: (name) => `Hoy en ${name}`,
    peopleInSpace: (count, name) => `${count} personas en ${name}.`,
    seatsCount: (spaces, seats) => `${spaces} espacios · ${seats} puestos`,
    permsAccess: 'Permisos y acceso',
    liveTeamNumbers: 'Datos en vivo',
    divisions: 'Áreas',
    addCompany: 'Añadir empresa',
    finishedOnTime: 'hechas a tiempo',
    meetingsRecorded: 'reuniones grabadas',
    donePerDay: 'Hechas por día',
    doneCount: (n) => `${n} hechas`,
    name: 'Nombre',
    kind: 'Tipo',
    enterCodeSub: 'Ingresa el código que te envió tu director.',
    inShortPeople: (short, count) => `${short}, ${count} personas`,
  },
  calendar: {
    title: 'Calendario',
    views: {
      Month: 'Mes',
      Week: 'Semana',
      Day: 'Día',
    },
    todayBtn: 'Hoy',
    connect: 'Conectar',
    newEvent: 'Nuevo evento',
    searchCalendar: 'Buscar en calendario',
    searchEventsOrTasks: 'Buscar eventos o tareas',
    december: 'Diciembre',
    searchResults: 'Resultados de búsqueda',
    itemsCount: (n) => `${n} ${n === 1 ? 'elemento' : 'elementos'}`,
    toWord: 'a',
    withLabel: (people) => `, con ${people}`,
    time: 'Hora',
    place: 'Lugar',
    people: 'Personas',
    office: 'Oficina',
    dayLabel: 'Día',
    eventTitle: 'Título del evento',
    voiceInput: 'Entrada de voz',
    calendarSettings: 'Ajustes calendario',
    eventNotes: 'Notas del evento',
    recordMeetingSub: 'Escribe el resumen y las tareas',
    eventDetailsTitle: 'Evento',
    when: 'Cuándo',
    where: 'Dónde',
    who: 'Quién',
    reminder: 'Recordatorio',
    calendarLabel: 'Calendario',
    notes: 'Notas',
    notesPlaceholder: 'Añadir notas…',
    recordMeetingBtn: 'Grabar esta reunión con Zeky',
    addEvent: 'Añadir',
    eventNameLabel: 'Título',
    dateLabel: 'Fecha',
    startLabel: 'Inicio',
    endLabel: 'Fin',
    placeLabel: 'Lugar',
    connectTitle: 'Conectar agenda',
    connectYourCalendar: 'Conecta tu calendario',
    connectBody:
      'Ve eventos y tareas en un lugar. Zeky solo lee tus eventos y nunca los cambia sin permiso.',
    connectedSources: 'Fuentes',
    connected: 'Conectado',
    connectedCount: (n) => `Conectado, ${n} agendas`,
    notConnected: 'Sin conectar',
    calendarsToShow: 'Agendas visibles',
    phoneCalendar: 'Calendario del teléfono',
    googleCalendar: 'Google Calendar',
    outlookCalendar: 'Outlook',
    addZekyEvents: 'Añadir tareas de Zeky al teléfono',
    addZekyEventsSub: 'Ver tareas agendadas juntas',
    showOnCalendar: 'Mostrar en calendario',
    calendars: {
      work: 'Trabajo',
      personal: 'Personal',
      holidays: 'Feriados',
    },
    noEventsDay: 'Sin eventos agendados',
    allDay: 'Todo el día',
    addLocation: 'Añadir lugar',
    syncActive: 'Sincronizado',
  },
  chats: {
    title: 'Chats',
    tabs: {
      All: 'Todos',
      Spaces: 'Espacios',
      Direct: 'Directos',
    },
    newChat: 'Nuevo chat',
    emptyTitle: 'Aún sin mensajes',
    emptySubtitle: 'Saluda o mantén el micrófono para crear tareas hablando.',
    startChat: 'Iniciar chat',
    typeMessage: 'Mensaje…',
    voiceMessage: 'Nota de voz',
    zekyHeardTask: 'Zeky captó una tarea',
    addToTasks: 'Añadir a tareas',
    sendToChats: 'Enviar al chat',
    addedToTasks: 'Añadida',
    newChatTitle: 'Nuevo chat',
    pickPeople: 'Elegir personas',
    sendTaskTitle: 'Enviar tarea',
    sendTo: 'Enviar a',
    incomingCall: 'Llamada de voz entrante',
    calling: 'Llamada de voz',
    accept: 'Responder',
    decline: 'Rechazar',
    mute: 'Silenciar',
    muted: 'Silenciado',
    speaker: 'Altavoz',
    addPerson: 'Añadir',
    endCall: 'Colgar',
    voiceCallLabel: (dur) => `Llamada de voz, ${dur}`,
    youSentVoice: 'Enviaste una nota de voz',
    taskSentPrefix: 'Tarea enviada: ',
    newChatPreview: 'Nuevo chat',
    defaultReply: '¡Recibido, anotado!',
    callWith: (name) => name,
    participantsInCall: (n) => `${n} en llamada`,
    encryptedNote: 'Llamada privada de equipo',
    searchChats: 'Buscar chats',
    teamChannel: 'Canal de equipo',
    tapOpenTeamChannel: 'Toca para abrir el canal',
    sunShort: 'Dom',
    directMessages: 'Mensajes directos',
    newShort: 'Nuevo',
    noDirectMessages: 'Sin mensajes directos aún',
    noDirectMessagesSub: 'Toca "Nuevo" para iniciar un chat',
    directChat: 'Chat directo',
    teamSpace: 'Espacio de equipo',
    startCall: 'Iniciar llamada',
    moreOptions: 'Más opciones',
    sendMessageStart: 'Envía un mensaje para empezar',
    zekyHeardTaskIn: (sender) => `Zeky captó una tarea de ${sender}`,
    sendMessage: 'Enviar mensaje',
    sendVoiceNote: 'Enviar nota de voz',
    voiceCallFrom: (space) => `Llamada de ${space}`,
    onTheCall: (space, count) => `${space}, ${count} en llamada`,
    zekyRecordingCall: 'Zeky está grabando la llamada',
    tasksAndSummaryAfter: 'Las tareas y el resumen salen al colgar',
    addToCall: 'Añadir a llamada',
    addNToCall: (n) => `Añadir ${n} a llamada`,
    startChatWith: (n) => `Iniciar chat con ${n}`,
    sendTheTask: 'Enviar la tarea',
    defaultToday11: 'Hoy a las 11:00',
  },
  goals: {
    title: 'Metas',
    tabs: {
      Mine: 'Mías',
      Team: 'Equipo',
      Done: 'Logradas',
    },
    newGoal: 'Nueva meta',
    searchGoals: 'Buscar metas',
    teamProgress: 'Avance del equipo',
    keyResults: 'Resultados clave',
    linkedTasks: 'Tareas vinculadas',
    linkTask: 'Vincular',
    linkATask: 'Vincular una tarea',
    linkTaskToGoal: 'Vincular tarea a la meta',
    noKeyResults: 'Sin resultados clave',
    noLinkedTasks: 'Sin tareas vinculadas',
    needsFocus: 'Requiere foco',
    tasksCountLabel: (d, t) => `${d} de ${t} tareas`,
    teamProgressDesc: (total) => `${total} tareas hechas esta semana, +12% que la pasada.`,
    daysInRow: (n) => `${n} días seguidos`,
    howMeasure: '¿Cómo lo medimos?',
    byWhen: '¿Para cuándo?',
    whoseIsIt: '¿De quién es?',
    goalTitle: 'Título de la meta',
    addOne: '+1',
    owner: 'Responsable',
    dueDate: 'Fecha límite',
    measure: 'Medida',
    progress: 'Avance',
    newGoalTitle: 'Nueva meta',
    goalNameLabel: 'Meta',
    addGoal: 'Añadir meta',
    linkTaskTitle: 'Vincular tareas',
    saveLinks: (n) => `Vincular ${n} ${n === 1 ? 'tarea' : 'tareas'}`,
    ofTarget: (c, t) => `${c} de ${t}`,
    completedGoals: 'Logradas',
    activeGoals: 'Metas activas',
    onTrack: 'En marcha',
    behind: 'Atrasada',
    doneBadge: 'Lograda',
    teamProgressSub: 'Actualizado en vivo',
  },
  meetings: {
    title: 'Reuniones',
    record: 'Grabar',
    searchMeetings: 'Buscar reuniones',
    recordMeeting: 'Grabar una reunión',
    recordMeetingSub: 'Zeky escucha, escribe el resumen y extrae las tareas.',
    thisWeek: 'Esta semana',
    lastWeek: 'Semana pasada',
    whoInRoom: '¿Quién está en la sala?',
    whoInRoomSub: 'Para saber a quién asignar cada tarea.',
    thatIsYou: (name) => `${name}, eres tú`,
    startRecording: 'Iniciar grabación',
    recordingTitle: 'Grabando',
    paused: 'En pausa',
    recordingFourPeople: 'Grabando, 4 personas',
    caughtTasksSoFar: (n) => `Zeky captó ${n} ${n === 1 ? 'tarea' : 'tareas'}`,
    flagMoment: 'Marcar momento',
    stopRecording: 'Detener',
    resumeRecording: 'Reanudar',
    pauseRecording: 'Pausar',
    liveTranscript: 'Transcripción en vivo',
    stopAndSummarize: 'Detener y resumir',
    listeningToRoom: 'Zeky está escuchando la sala',
    summaryTitle: 'Resumen reunión',
    summaryTab: 'Resumen',
    tasksTab: (n) => `Tareas ${n}`,
    transcriptTab: 'Texto',
    keyPoints: 'Puntos clave',
    decisions: 'Decisiones',
    suggestedTasks: 'Tareas sugeridas',
    reviewTasks: 'Revisar tareas',
    reviewTheTasks: 'Revisar las tareas',
    zekyFoundTasks: (n) => `Zeky detectó ${n} tareas. Revísalas antes de enviar.`,
    nobodyYet: 'Nadie aún',
    noDate: 'Sin fecha',
    readTranscript: 'Leer transcripción',
    shareSummary: 'Compartir resumen',
    reviewTasksTitle: 'Revisar tareas',
    addSelected: (n) => `Añadir ${n} ${n === 1 ? 'tarea' : 'tareas'}`,
    transcriptTitle: 'Transcripción',
    searchTranscript: 'Buscar en texto',
    titleDurationMin: (title, min) => `${title}, ${min} minutos`,
    taskDetected: 'Tarea detectada',
    shareSummaryTitle: 'Compartir el resumen',
    sendToSpace: (space) => `Enviar al espacio ${space}`,
    summaryAndTasksInChat: 'Resumen y tareas en el chat',
    copySummary: 'Copiar resumen',
    pdfFile: 'Archivo PDF',
    savedPdf: 'PDF guardado',
    linkToMeeting: 'Enlace a la reunión',
    anyoneWithLink: 'Cualquiera con el enlace puede oír',
    shareTo: 'Compartir en espacio',
    sendSummaryBtn: 'Enviar resumen',
    attendeesCount: (n) => `${n} en sala`,
    attendeeSub: 'Voz identificada automáticamente',
    summaryPreview: (title, point, count) =>
      `Resumen — ${title}: ${point} (${count} tareas)`,
    noMeetings: 'Sin reuniones aún',
    minShort: (m) => `${m} min`,
  },
  projects: {
    title: 'Proyectos',
    tabs: {
      Active: 'Activos',
      Done: 'Hechos',
      Archive: 'Archivo',
    },
    newProject: 'Nuevo proyecto',
    searchProjects: 'Buscar proyectos',
    stages: 'Etapas',
    board: 'Tablero',
    timeline: 'Cronograma',
    addStage: 'Añadir etapa',
    stagesDoneOf: (d, t) => `${d} de ${t} etapas hechas`,
    dueComma: (space, due) => `${space}, vence ${due}`,
    spacePeopleDue: (space, people, due) => `${space}, ${people} personas, vence ${due}`,
    inProgressSuffix: ', en curso',
    doneSuffix: ', hecho',
    startsPrefix: (date) => `, inicia ${date}`,
    ownerLabel: (range, owner) => `${range}, resp. ${owner}`,
    runningNow: (stage) => `${stage} está en curso ahora`,
    startFromTemplate: 'Partir de plantilla',
    dueDate: 'Fecha límite',
    starts: 'Inicia',
    ends: 'Termina',
    owner: 'Responsable',
    boardCols: {
      todo: 'Por hacer',
      doing: 'En curso',
      done: 'Hecho',
    },
    tapToMoveHint: 'Toca una tarjeta para avanzarla',
    stageTasks: 'Tareas de la etapa',
    markAllDone: 'Completar todo',
    reopenAll: 'Reabrir todo',
    newProjectTitle: 'Nuevo proyecto',
    projectNameLabel: 'Nombre del proyecto',
    templateLabel: 'Plantilla',
    createProject: 'Crear proyecto',
    newStageTitle: 'Nueva etapa',
    stageNameLabel: 'Nombre de etapa',
    startLabel: 'Inicio',
    endLabel: 'Fin',
    noProjects: 'Sin proyectos aquí',
    duePrefix: 'Vence',
    templateStages: {
      Blank: [],
      Campaign: ['Brief', 'Creativo', 'Lanzamiento'],
      Launch: ['Prep', 'Pruebas', 'Salida'],
      Event: ['Sede', 'Invitados', 'Evento'],
    },
  },
  account: {
    title: 'Cuenta',
    roleAtCompany: (role, company) => `${role} en ${company}`,
    onLabel: 'Activo',
    offLabel: 'Apagado',
    teamsPlanTitle: 'Plan Equipos',
    teamsPlanSub: 'Renueva el 2 dic 2027',
    manage: 'Gestionar',
    myDetails: 'Mis datos',
    settings: 'Ajustes',
    general: 'General',
    tasksSection: 'Tareas',
    security: 'Seguridad',
    defaultReminderTime: 'Hora de aviso por defecto',
    changePassword: 'Cambiar contraseña',
    signedInDevices: 'Dispositivos activos',
    twoDevices: '2 dispositivos',
    notifications: 'Notificaciones',
    turnEverythingOff: 'Apagar todo de una vez',
    tellMeWhen: 'Avisarme cuando',
    quietHours: 'Horas de silencio',
    fromToTime: (from, to) => `De ${from} a ${to}`,
    todaysTasksAt: (time) => `Tareas de hoy a las ${time}`,
    yourVoice: 'Tu voz',
    help: 'Ayuda',
    support: 'Soporte',
    privacy: 'Privacidad',
    inviteFriends: 'Invitar amigos',
    freeMonth: 'Mes gratis',
    logOut: 'Cerrar sesión',
    deleteAccount: 'Eliminar mi cuenta',
    nameLabel: 'Nombre',
    emailLabel: 'Correo',
    phoneLabel: 'Teléfono',
    roleLabel: 'Cargo',
    companyLabel: 'Empresa',
    saveChanges: 'Guardar cambios',
    language: 'Idioma',
    appearance: 'Apariencia',
    weekStartsOn: 'Inicio de semana',
    timeFormat: 'Formato de hora',
    defaultReminder: 'Aviso por defecto',
    hideFinishedTasks: 'Ocultar tareas hechas',
    soundOnDone: 'Sonido al completar tarea',
    notifAll: 'Todas las notificaciones',
    notifTaskDue: 'Vence una tarea',
    notifAssigned: 'Me asignan una tarea',
    notifNewMessage: 'Llega un mensaje nuevo',
    notifMeetingReady: 'Resumen de reunión listo',
    notifGoalMoves: 'Avanza una meta',
    notifDnd: 'No molestar',
    notifMorningBrief: 'Resumen matinal',
    voicePrintActive: 'Huella de voz activa',
    voicePrintSub: 'Guardada en privado en tu teléfono',
    zekyKnowsVoice: 'Zeky reconoce tu voz',
    voicePrintDeletedTitle: 'Huella de voz eliminada',
    recordedNov12: 'Grabada el 12 nov. Solo te responde a ti.',
    reRecordHint: 'Toca «Grabar mi voz de nuevo» abajo para activar.',
    handsFreeSub: 'Manos libres, sin tocar el teléfono',
    voicePrintUpdated: 'Huella de voz actualizada',
    heyZekyLabel: '«Oye Zeky»',
    listenLockedLabel: 'Escuchar con pantalla bloqueada',
    replyOutLoudLabel: 'Responder en voz alta',
    accentLabel: 'Acento',
    recordVoiceAgain: 'Grabar mi voz de nuevo',
    testVoice: 'Probar que Zeky me escucha',
    deleteVoicePrint: 'Eliminar mi huella',
    helpTitle: 'Ayuda',
    searchQuestion: 'Busca tu pregunta',
    askZeky: 'Preguntar a Zeky',
    askZekySub: 'Haz tu pregunta en voz alta',
    talkToUs: 'Habla con nosotros',
    talkToUsSub: 'Respondemos en minutos',
    sendSuggestion: 'Enviar sugerencia',
    reportProblem: 'Reportar un problema',
    versionLabel: 'Versión 2.0.0',
    askSupportBtn: 'Chatear con soporte',
    faqHeading: 'Preguntas frecuentes',
    supportTitle: 'Soporte',
    supportSub: 'En línea · Nada',
    supportTimestamp: 'Hoy, 10:12 AM. Respondemos en 5 min.',
    supportPlaceholder: 'Escribe un mensaje…',
    messagePlaceholder: 'Mensaje',
    privacyTitle: 'Privacidad',
    privacyBannerTitle: 'Tu voz es tuya',
    privacyBannerBody:
      'La huella queda en tu teléfono. Los audios se borran apenas se guarda la tarea.',
    keepRecordings: 'Guardar audios de reuniones',
    keepRecordingsSub: 'Para volver a oír la transcripción',
    keepRecordings30: 'Por 30 días y luego se borran',
    helpImprove: 'Ayudar a mejorar Zeky',
    helpImproveSub: 'Solo diagnósticos anónimos',
    helpImproveAnon: 'Datos de uso sin tu nombre',
    deleteAllRecordings: 'Borrar todas mis grabaciones',
    downloadMyData: 'Descargar mis datos',
    privacyPolicy: 'Política de privacidad',
    termsOfUse: 'Términos de uso',
    dataExport: 'Exportar mis datos',
    dataExportSub: 'Descargar copia JSON',
    termsPrivacy: 'Términos y privacidad',
    faqs: [
      {
        id: 'faq-voice',
        question: '¿Cómo añado una tarea por voz?',
        answer:
          'Mantén el botón «Mantén para hablar» abajo y di lo que necesitas con fecha o persona. Zeky lo convierte en tareas solo.',
      },
      {
        id: 'faq-voice-print',
        question: '¿Cómo reconoce Zeky mi voz?',
        answer:
          'Tu huella de voz se guarda solo en tu teléfono para responderte únicamente a ti. Gestionala en Cuenta › Tu voz.',
      },
      {
        id: 'faq-invite',
        question: '¿Cómo invito a mi equipo?',
        answer:
          'Abre tu Espacio, toca Equipo y copia el enlace de invitación o comparte el código de 8 caracteres.',
      },
      {
        id: 'faq-meeting',
        question: '¿Cómo grabo una reunión?',
        answer:
          'Ve a Reuniones en tu Espacio y toca Grabar. Zeky escribe en vivo el texto, puntos clave y tareas sugeridas.',
      },
      {
        id: 'faq-plan',
        question: '¿Cómo cambio mi plan?',
        answer:
          'Abre Cuenta y toca Gestionar en la tarjeta Plan Equipos para ver opciones y puestos.',
      },
    ],
    supportInitial: [
      { id: 'sup-1', isSelf: false, text: 'Hola Sara, soy Nada del equipo de Zeky. ¿En qué te ayudo?' },
      { id: 'sup-2', isSelf: true, text: 'Zeky no me escucha con el teléfono bloqueado' },
      {
        id: 'sup-3',
        isSelf: false,
        text: 'Entendido. Abre «Tu voz» en Cuenta y activa «Escuchar con pantalla bloqueada».',
      },
      {
        id: 'sup-4',
        isSelf: false,
        text: 'Si sigue sin funcionar, graba tu voz de nuevo en un lugar silencioso.',
      },
      { id: 'sup-5', isSelf: true, text: 'Ya funcionó, muchas gracias' },
      { id: 'sup-6', isSelf: false, text: 'Cuando quieras.' },
    ],
    supportReplies: [
      'Recibido. Nuestro equipo registró tu mensaje y responderá enseguida.',
      'Abre Cuenta › Tu voz y activa «Escuchar con pantalla bloqueada» para probar manos libres.',
      'Todo está sincronizado de nuestro lado. Avísanos si necesitas algo más.',
      '¡Gracias por tu comentario! Ya lo compartí con el equipo de producto.',
    ],
  },
};

export function getPhoneDict(locale: PackLocale): PhoneDict {
  switch (locale) {
    case 'ar':
      return AR_DICT;
    case 'fr':
      return FR_DICT;
    case 'es':
      return ES_DICT;
    default:
      return EN_DICT;
  }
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

const FR_PEOPLE_MAP: Record<string, string> = {
  You: 'Vous',
};

const ES_PEOPLE_MAP: Record<string, string> = {
  You: 'Tú',
};

export function localizePerson(name: string, locale: PackLocale): string {
  if (locale === 'ar') return AR_PEOPLE_MAP[name] ?? name;
  if (locale === 'fr') return FR_PEOPLE_MAP[name] ?? name;
  if (locale === 'es') return ES_PEOPLE_MAP[name] ?? name;
  return name;
}

export function localizePeopleList(csv: string, locale: PackLocale): string {
  if (locale === 'en') return csv;
  const sep = locale === 'ar' ? '، ' : ', ';
  return csv
    .split(',')
    .map((p) => localizePerson(p.trim(), locale))
    .join(sep);
}

const REMINDER_MAPS: Record<Exclude<PackLocale, 'en'>, Record<string, string>> = {
  ar: {
    '15 minutes before': 'قبل 15 دقيقة',
    '5 minutes before': 'قبل 5 دقائق',
    '1 hour before': 'قبل ساعة',
    '1 day before': 'قبل يوم',
    Never: 'أبداً',
  },
  fr: {
    '15 minutes before': '15 minutes avant',
    '5 minutes before': '5 minutes avant',
    '1 hour before': '1 heure avant',
    '1 day before': '1 jour avant',
    Never: 'Jamais',
  },
  es: {
    '15 minutes before': '15 minutos antes',
    '5 minutes before': '5 minutos antes',
    '1 hour before': '1 hora antes',
    '1 day before': '1 día antes',
    Never: 'Nunca',
  },
};

export function localizeReminder(val: string, locale: PackLocale): string {
  if (locale === 'en') return val;
  return REMINDER_MAPS[locale][val] ?? val;
}

const REPEAT_MAPS: Record<Exclude<PackLocale, 'en'>, Record<string, string>> = {
  ar: {
    Never: 'أبداً',
    Daily: 'يومياً',
    Weekly: 'أسبوعياً',
    Monthly: 'شهرياً',
  },
  fr: {
    Never: 'Jamais',
    Daily: 'Quotidien',
    Weekly: 'Hebdo',
    Monthly: 'Mensuel',
  },
  es: {
    Never: 'Nunca',
    Daily: 'Diario',
    Weekly: 'Semanal',
    Monthly: 'Mensual',
  },
};

export function localizeRepeat(val: string, locale: PackLocale): string {
  if (locale === 'en') return val;
  return REPEAT_MAPS[locale][val] ?? val;
}

const SETTING_MAPS: Record<Exclude<PackLocale, 'en'>, Record<string, string>> = {
  ar: {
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
    'Fri 4 Dec': 'الجمعة 4 ديسمبر',
    'Thu 3 Dec': 'الخميس 3 ديسمبر',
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
  },
  fr: {
    English: 'English',
    Arabic: 'العربية',
    French: 'Français',
    Spanish: 'Español',
    Light: 'Clair',
    Dark: 'Sombre',
    System: 'Système',
    Saturday: 'Samedi',
    Sunday: 'Dimanche',
    Monday: 'Lundi',
    '12 hour': '12 heures',
    '24 hour': '24 heures',
    'Egyptian English': 'Anglais égyptien',
    'US English': 'Anglais US',
    'UK English': 'Anglais UK',
    'Egyptian Arabic': 'Arabe égyptien',
    Percentage: 'Pourcentage',
    Number: 'Nombre',
    'Tasks done': 'Tâches faites',
    Currency: 'Devise',
    'Work team': 'Équipe travail',
    Project: 'Projet',
    Personal: 'Personnel',
    Family: 'Famille',
    Club: 'Club',
    Friends: 'Amis',
    Blank: 'Vierge',
    Campaign: 'Campagne',
    Launch: 'Lancement',
    Event: 'Événement',
    Tomorrow: 'Demain',
    Today: 'Aujourd’hui',
    Yesterday: 'Hier',
    'Fri 4 Dec': 'Ven 4 déc.',
    'Thu 3 Dec': 'Jeu 3 déc.',
    'Sat 5 Dec': 'Sam 5 déc.',
    'Next week': 'Semaine prochaine',
    '31 December': '31 décembre',
    '15 January': '15 janvier',
    '31 January': '31 janvier',
    '15 February': '15 février',
    '1 March': '1er mars',
    '31 March': '31 mars',
    '1 Dec': '1 déc.',
    '5 Dec': '5 déc.',
    '10 Dec': '10 déc.',
    '15 Dec': '15 déc.',
    '20 Dec': '20 déc.',
    Done: 'Fait',
    Manager: 'Directeur',
    Supervisor: 'Superviseur',
    Member: 'Membre',
    Thursday: 'Jeudi',
    Wednesday: 'Mercredi',
    'No date': 'Sans date',
    'Nobody yet': 'Personne encore',
    'Ahmed, Mona and you': 'Ahmed, Mona et vous',
    'Ahmed and Mona': 'Ahmed et Mona',
    'Karim and you': 'Karim et vous',
    'Whole team': 'Toute l’équipe',
    'Just you': 'Juste vous',
    Office: 'Bureau',
    '1 hour before': '1 heure avant',
  },
  es: {
    English: 'English',
    Arabic: 'العربية',
    French: 'Français',
    Spanish: 'Español',
    Light: 'Claro',
    Dark: 'Oscuro',
    System: 'Sistema',
    Saturday: 'Sábado',
    Sunday: 'Domingo',
    Monday: 'Lunes',
    '12 hour': '12 horas',
    '24 hour': '24 horas',
    'Egyptian English': 'Inglés egipcio',
    'US English': 'Inglés EE. UU.',
    'UK English': 'Inglés R. U.',
    'Egyptian Arabic': 'Árabe egipcio',
    Percentage: 'Porcentaje',
    Number: 'Número',
    'Tasks done': 'Tareas hechas',
    Currency: 'Moneda',
    'Work team': 'Equipo trabajo',
    Project: 'Proyecto',
    Personal: 'Personal',
    Family: 'Familia',
    Club: 'Club',
    Friends: 'Amigos',
    Blank: 'En blanco',
    Campaign: 'Campaña',
    Launch: 'Lanzamiento',
    Event: 'Evento',
    Tomorrow: 'Mañana',
    Today: 'Hoy',
    Yesterday: 'Ayer',
    'Fri 4 Dec': 'Vie 4 dic',
    'Thu 3 Dec': 'Jue 3 dic',
    'Sat 5 Dec': 'Sáb 5 dic',
    'Next week': 'Próxima semana',
    '31 December': '31 de diciembre',
    '15 January': '15 de enero',
    '31 January': '31 de enero',
    '15 February': '15 de febrero',
    '1 March': '1 de marzo',
    '31 March': '31 de marzo',
    '1 Dec': '1 dic',
    '5 Dec': '5 dic',
    '10 Dec': '10 dic',
    '15 Dec': '15 dic',
    '20 Dec': '20 dic',
    Done: 'Hecho',
    Manager: 'Director',
    Supervisor: 'Supervisor',
    Member: 'Miembro',
    Thursday: 'Jueves',
    Wednesday: 'Miércoles',
    'No date': 'Sin fecha',
    'Nobody yet': 'Nadie aún',
    'Ahmed, Mona and you': 'Ahmed, Mona y tú',
    'Ahmed and Mona': 'Ahmed y Mona',
    'Karim and you': 'Karim y tú',
    'Whole team': 'Todo el equipo',
    'Just you': 'Solo tú',
    Office: 'Oficina',
    '1 hour before': '1 hora antes',
  },
};

export function localizeOption(val: string, locale: PackLocale): string {
  if (locale === 'en') return val;
  return SETTING_MAPS[locale][val] ?? val;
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
  if (locale === 'en') return val;
  return SETTING_MAPS[locale][val] ?? val;
}
