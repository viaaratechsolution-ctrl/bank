import { DemoScreenId, IndustryIconKey } from '../demo/demoTypes';

export type Language = 'ar' | 'en' | 'fr' | 'es';

export interface LanguageMeta {
  code: Language;
  label: string;
  shortLabel: string;
  dir: 'rtl' | 'ltr';
  intlLocale: string;
  ogLocale: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  {
    code: 'ar',
    label: 'العربية',
    shortLabel: 'AR',
    dir: 'rtl',
    intlLocale: 'ar-EG',
    ogLocale: 'ar_EG',
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
    intlLocale: 'en-US',
    ogLocale: 'en_US',
  },
  {
    code: 'fr',
    label: 'Français',
    shortLabel: 'FR',
    dir: 'ltr',
    intlLocale: 'fr-FR',
    ogLocale: 'fr_FR',
  },
  {
    code: 'es',
    label: 'Español',
    shortLabel: 'ES',
    dir: 'ltr',
    intlLocale: 'es-ES',
    ogLocale: 'es_ES',
  },
] as const;

export function isValidLanguage(value: string | null | undefined): value is Language {
  return value === 'ar' || value === 'en' || value === 'fr' || value === 'es';
}

export function getLanguageMeta(lang: Language): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) || SUPPORTED_LANGUAGES[1];
}

export function getIntlLocale(lang: Language): string {
  return getLanguageMeta(lang).intlLocale;
}

export function getOgLocale(lang: Language): string {
  return getLanguageMeta(lang).ogLocale;
}

export interface IndustrySummaryItem {
  slug: string;
  name: string;
  shortDesc: string;
  icon: IndustryIconKey;
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  taskCount: number;
}

export interface IndustryTranslationOverlay {
  name: string;
  shortDesc: string;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    label: string;
    title: string;
    highlight: string;
    description: string;
  };
  trySteps: string[];
  tabs: Record<DemoScreenId, { title: string; description: string }>;
  workspace: {
    name: string;
    subtitle: string;
    aiInsight: string;
    quickActionTemplates: string[];
  };
  groups: Record<string, string>;
  statuses: Record<string, string>;
  categories: Record<string, string>;
  team: Record<string, { name: string; role: string }>;
  tasks: Record<
    string,
    {
      title: string;
      description: string;
      entityLabel: string;
      locationLabel: string;
      steps: Record<string, string>;
      attachments?: Record<string, string>;
      comments?: Record<string, { author: string; text: string; time: string }>;
    }
  >;
  chat: Record<string, { text?: string; time: string }>;
  scriptedReplies: string[];
  kpis: Record<string, { label: string; trend: string }>;
  notifications: Record<string, { title: string; time: string }>;
  zeky?: {
    invitedMember?: { name: string; role: string };
    listeningPrompt?: { main: string; tail: string; when: string; person: string };
    projects?: Record<string, { title: string; stages: Record<string, string> }>;
    goals?: Record<
      string,
      { title: string; keyResults: Record<string, { label: string; valueLabel: string }> }
    >;
  };
}

export interface SiteDictionary {
  seo: {
    homeTitle: string;
    homeDescription: string;
  };
  nav: {
    homeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    overview: string;
    about: string;
    howItWorks: string;
    download: string;
    team: string;
    liveDemo: string;
    industries: string;
    allIndustries: string;
    allTenIndustries: string;
    industriesMenuAria: string;
    switchIndustry: string;
    bookDemo: string;
    openMenu: string;
    closeMenu: string;
    lightMode: string;
    darkMode: string;
    switchToLight: string;
    switchToDark: string;
  };
  langSwitcher: {
    ariaLabel: string;
    menuAriaLabel: string;
  };
  home: {
    heroBadge: string;
    heroTitlePrefix: string;
    heroTitleHighlight: string;
    heroSubtitle: string;
    exploreCta: string;
    bookCta: string;
    marqueeAria: string;
    gridKicker: string;
    gridTitlePrefix: string;
    gridTitleHighlight: string;
    gridSubtitle: string;
    launchDemo: string;
    readyWorkflows: string;
  };
  about: {
    developedByLabel: string;
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    p1Bold: string;
    p1Rest: string;
    p2: string;
    services: {
      title: string;
      desc: string;
      icon: 'code' | 'smartphone' | 'palette' | 'cloud' | 'workflow' | 'brain';
    }[];
  };
  howItWorks: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  getApp: {
    label: string;
    headingPrefix: string;
    headingSuffix: string;
    subtitleBeforeIos: string;
    subtitleIos: string;
    subtitleAfterIos: string;
    androidEyebrow: string;
    androidLabel: string;
    androidFooter: string;
    iosEyebrow: string;
    iosLabel: string;
    iosFooter: string;
    webEyebrow: string;
    webLabel: string;
    webFooter: string;
    chips: {
      tasks: string;
      chat: string;
      voice: string;
      performance: string;
    };
    qr: {
      androidAria: string;
      androidCaption: string;
      iosAria: string;
      iosCaption: string;
      heading: string;
      desc: string;
    };
  };
  teamSection: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    photoAltPrefix: string;
    compactTitle: string;
    sectionAria: string;
    prevAria: string;
    nextAria: string;
    members: Record<
      string,
      {
        name: string;
        role: string;
        description: string;
      }
    >;
  };
  cta: {
    kicker: string;
    titlePrefix: string;
    titleWithIndustryTemplate: string;
    titleAllBranches: string;
    subtitle: string;
    whatsappBtn: string;
    whatsappDefaultMsg: string;
    whatsappIndustryMsgTemplate: string;
    bookBtn: string;
  };
  footer: {
    developedByLabel: string;
    homeAria: string;
    tagline: string;
    industriesHeading: string;
    contactHeading: string;
    appHeadingPrefix: string;
    appHeadingSuffix: string;
    copyright: string;
    requestDemo: string;
  };
  industryPage: {
    allBtn: string;
    allAria: string;
    tryItYourself: string;
    prevScreenAria: string;
    nextScreenAria: string;
    resetDemo: string;
    compactPhone: string;
    expandPhone: string;
    sevenScreensAria: string;
  };
  demo: {
    screens: {
      homeTitle: string;
      tasksTitle: string;
      taskDetailsTitle: string;
      createTaskTitle: string;
      myTaskTitle: string;
      teamChatTitle: string;
      performanceTitle: string;
    };
    bottomNav: {
      aria: string;
      home: string;
      tasks: string;
      chat: string;
      performance: string;
    };
    header: {
      backAria: string;
      taskBadge: string;
      execute: string;
      notificationsAria: string;
      notificationsTitle: string;
      markRead: string;
      syncAria: string;
    };
    periods: {
      all: string;
      today: string;
      week: string;
      month: string;
    };
    statusFilters: {
      all: string;
      active: string;
      pending: string;
      done: string;
    };
    priority: {
      low: string;
      medium: string;
      high: string;
    };
    home: {
      workspaceDetailsAria: string;
      workspaceMembersTemplate: string;
      done: string;
      open: string;
      overdue: string;
      members: string;
      teamSnapshot: string;
      memberOpenSuffix: string;
      viewReports: string;
      invite: string;
      priorityTasks: string;
      allTasks: string;
      newTaskAria: string;
      holdToTalk: string;
      listeningLabel: string;
      voicePromptSample: string;
      gotItTwoTasks: string;
      checkBeforeSave: string;
      saveBoth: string;
      savedBothToast: string;
      shortcutsLabel: string;
      tilePeople: string;
      tileMeetings: string;
      tileGoals: string;
      tileProjects: string;
      spaceProgressTemplate: string;
      inviteTitle: string;
      inviteSubtitle: string;
      closeAria: string;
      emailLabel: string;
      emailPlaceholder: string;
      permissionLabel: string;
      roles: {
        viewer: { label: string; sub: string };
        member: { label: string; sub: string };
        manager: { label: string; sub: string };
        admin: { label: string; sub: string };
      };
      copyCode: string;
      codeCopiedToast: string;
      sendInvite: string;
      inviteSentToast: string;
    };
    tasks: {
      list: string;
      calendar: string;
      board: string;
      pending: string;
      active: string;
      done: string;
      today: string;
      morning: string;
      afternoon: string;
      noTimeSet: string;
      boardTodo: string;
      boardDoing: string;
      projectsProgressTitle: string;
      noMatchingTasks: string;
      showAllTasks: string;
      newTaskAria: string;
    };
    taskDetails: {
      workspaceLabel: string;
      assignment: string;
      assignedBy: string;
      assignedTo: string;
      stageTodo: string;
      stageInProgress: string;
      stageDone: string;
      progress: string;
      milestoneStart: string;
      milestoneDone: string;
      created: string;
      voiceMemoSaidAt: string;
      whenLabel: string;
      spaceLabel: string;
      categoryFieldLabel: string;
      repeatLabel: string;
      repeatNever: string;
      checklistSteps: string;
      attachments: string;
      upload: string;
      noAttachments: string;
      comments: string;
      noComments: string;
      addCommentPlaceholder: string;
      sendCommentAria: string;
      reminderSchedule: string;
      oneReminder: string;
      oneAlarm: string;
      deleteTaskAria: string;
      start: string;
      completedCheck: string;
      completeTask: string;
    };
    createTask: {
      typeTask: string;
      typeTaskSub: string;
      typeAppointment: string;
      typeAppointmentSub: string;
      typeTodo: string;
      typeTodoSub: string;
      titleLabel: string;
      titleRequiredError: string;
      titlePlaceholder: string;
      whereLabel: string;
      branchAria: string;
      workspaceTask: string;
      assigneeAria: string;
      assignedTo: string;
      dateTimeLabel: string;
      pickDayAria: string;
      pickTimeAria: string;
      categoryLabel: string;
      priorityLabel: string;
      detailsLabel: string;
      detailsPlaceholder: string;
      addTask: string;
      voiceToast: string;
      voiceAria: string;
      defaultDescTemplate: string;
      defaultStep1: string;
      defaultStep2: string;
      timeSlots: string[];
    };
    myTask: {
      tabExecution: string;
      tabMeetings: string;
      tabGoals: string;
      assignedExecution: string;
      stepsDoneTemplate: string;
      checklistSteps: string;
      executionNote: string;
      addNotePlaceholder: string;
      saveNoteAria: string;
      completedCheck: string;
      completeTask: string;
      reports: string;
      recordMeetingTitle: string;
      recordMeetingDesc: string;
      startRecording: string;
      stopRecording: string;
      recordingPeopleLabel: string;
      zekyCaughtTasks: string;
      summaryTab: string;
      tasksTab: string;
      transcriptTab: string;
      keyPointsTitle: string;
      decisionsTitle: string;
      reviewTasksTitle: string;
      addSelectedTasks: string;
      meetingSampleTitle: string;
      meetingPoints: string[];
      meetingDecisions: string[];
      goalsTitle: string;
      goalTitleSample: string;
      goalSubtitleSample: string;
      goalOnTrack: string;
      keyResultsTitle: string;
      linkedTasksTitle: string;
    };
    teamChat: {
      chatsTitle: string;
      filterAll: string;
      filterSpaces: string;
      filterDirect: string;
      info: string;
      channelSuffix: string;
      membersCountSuffix: string;
      groupBadge: string;
      tasks: string;
      members: string;
      groupMembers: string;
      you: string;
      backAria: string;
      callAria: string;
      channelInfoAria: string;
      secureChatTitle: string;
      secureChatDesc: string;
      hideAria: string;
      teamTaskAdded: string;
      view: string;
      zekyHeardTask: string;
      heardTaskSample: string;
      addExtractedTask: string;
      extractedAddedToast: string;
      callRecordingTitle: string;
      callRecordingSub: string;
      callEnd: string;
      callMute: string;
      callSpeaker: string;
      typingAria: string;
      emojiAria: string;
      recordingTemplate: string;
      voiceNoteTemplate: string;
      typeMessagePlaceholder: string;
      attachAria: string;
      stopRecordAria: string;
      recordAria: string;
      sendAria: string;
      sendOrCreate: string;
      sendOrCreateSub: string;
      close: string;
      gallery: string;
      camera: string;
      video: string;
      file: string;
      openedMediaTemplate: string;
      quickActions: string;
      addTask: string;
      addAppointment: string;
      quickReminder: string;
      quickReminderToast: string;
    };
    performance: {
      teamIqTitle: string;
      teamIqDesc: string;
      metricsTitle: string;
      tasksDoneLabel: string;
      finishedOnTimeLabel: string;
      meetingsRecordedLabel: string;
      donePerDayTitle: string;
      weekdayLetters: string[];
      completion: string;
      done: string;
      open: string;
      overdue: string;
      memberPerformanceTitle: string;
      memberOpenSuffix: string;
      exportTitle: string;
      exportDesc: string;
      exportButton: string;
      exportToastTemplate: string;
    };
    toasts: {
      demoReset: string;
      taskCompletedKpis: string;
      reportsAction: string;
      progressUpdated: string;
      commentAdded: string;
      documentAttached: string;
      reminderUpdated: string;
      taskApproved: string;
      cannotDeleteLast: string;
      taskDeleted: string;
      taskCreatedChat: string;
      workspaceSynced: string;
      allMarkedRead: string;
      newTaskChatTemplate: string;
    };
  };
}
