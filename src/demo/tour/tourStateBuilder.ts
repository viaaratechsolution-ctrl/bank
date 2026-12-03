import { Language, SiteDictionary } from '../../i18n/types';
import { formatTemplate } from '../../i18n/loadLocale';
import { formatCurrentClockTime } from '../../utils/dates';
import {
  DemoScreenId,
  IndustryConfig,
  IndustryNotificationConfig,
  IndustryTaskConfig,
  LocalizedText,
  RuntimeMessage,
  RuntimeTask,
  TaskStatus,
  TaskStatusFilter,
} from '../demoTypes';
import { TOUR_SCRIPT } from './tourScript';
import { TourStepConfig, TourUiCheckpoint } from './tourTypes';

export interface TourDemoSnapshot {
  currentScreen: DemoScreenId;
  history: DemoScreenId[];
  tasks: RuntimeTask[];
  messages: RuntimeMessage[];
  notifications: IndustryNotificationConfig[];
  detailTaskId: string;
  myTaskId: string;
  activeGroupId: string;
  activeStatus: TaskStatusFilter;
  replyIndex: number;
  unreadChatCount: number;
  tabDirection: 1 | -1;
  guidedProgress: {
    openedTask: boolean;
    tickedStep: boolean;
    checkedReports: boolean;
  };
  activeToast: {
    message: string;
    action?: 'performance';
  } | null;
  ui: Omit<TourUiCheckpoint, 'epoch'>;
}

export function hydrateInitialTasks(configs: IndustryTaskConfig[]): RuntimeTask[] {
  return configs.map((t) => {
    const doneSteps = t.steps.filter((s) => s.done).length;
    const computedProgress =
      t.status === 'completed'
        ? 100
        : t.steps.length > 0
          ? Math.round((doneSteps / t.steps.length) * 100)
          : 0;
    return {
      ...t,
      steps: t.steps.map((s) => ({ ...s })),
      attachments: t.attachments ? [...t.attachments] : [],
      notes: t.comments ? [...t.comments] : [],
      progress: computedProgress,
      hasReminder: Boolean(t.remindersCount && t.remindersCount > 0),
      hasAlarm: t.priority === 'high',
    };
  });
}

export function hydrateInitialMessages(industry: IndustryConfig): RuntimeMessage[] {
  return industry.chat.map((m) => ({ ...m, read: true }));
}

function pickLocalStr(text: LocalizedText | string | undefined, lang: Language): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text[lang] || text.en || text.ar || '';
}

function defaultCreateForm(industry: IndustryConfig, t: SiteDictionary) {
  const branches = industry.filters.groups.filter((g) => g.id !== 'all');
  const timeSlots = t.demo.createTask.timeSlots;
  return {
    taskType: 'task' as const,
    title: '',
    groupId: branches[0]?.id || 'all',
    assigneeId: industry.team[0]?.id || '',
    dueOffsetDays: 1,
    timeSlot: timeSlots[1] || timeSlots[0] || '',
    categoryId: industry.categories[0]?.id || '',
    priority: 'medium' as const,
    details: '',
    error: '',
  };
}

export function createInitialSnapshot(
  industry: IndustryConfig,
  t: SiteDictionary
): TourDemoSnapshot {
  return {
    currentScreen: 'home',
    history: [],
    tasks: hydrateInitialTasks(industry.tasks),
    messages: hydrateInitialMessages(industry),
    notifications: industry.notifications.map((n) => ({ ...n })),
    detailTaskId: industry.tasks[0]?.id || '',
    myTaskId: industry.tasks[1]?.id || industry.tasks[0]?.id || '',
    activeGroupId: 'all',
    activeStatus: 'all',
    replyIndex: 0,
    unreadChatCount: 1,
    tabDirection: 1,
    guidedProgress: {
      openedTask: false,
      tickedStep: false,
      checkedReports: false,
    },
    activeToast: null,
    ui: {
      homePeriod: 'all',
      showInviteModal: false,
      inviteRole: 'member',
      inviteEmail: '',
      tasksViewMode: 'list',
      detailCommentText: '',
      createForm: defaultCreateForm(industry, t),
      myTaskNoteInput: '',
      chatInput: '',
      chatShowSecureBanner: true,
      chatShowSendSheet: false,
      chatShowInfoView: false,
      perfPeriod: 'all',
      showNotifsDropdown: false,
      scrollPositions: {},
    },
  };
}

function cloneSnapshot(snap: TourDemoSnapshot): TourDemoSnapshot {
  return {
    ...snap,
    history: [...snap.history],
    tasks: snap.tasks.map((task) => ({
      ...task,
      steps: task.steps.map((s) => ({ ...s })),
      attachments: task.attachments ? [...task.attachments] : [],
      notes: [...task.notes],
    })),
    messages: snap.messages.map((m) => ({ ...m })),
    notifications: snap.notifications.map((n) => ({ ...n })),
    guidedProgress: { ...snap.guidedProgress },
    activeToast: snap.activeToast ? { ...snap.activeToast } : null,
    ui: {
      ...snap.ui,
      createForm: { ...snap.ui.createForm },
      scrollPositions: { ...snap.ui.scrollPositions },
    },
  };
}

function resetExitedScreenState(
  snap: TourDemoSnapshot,
  exitedScreen: DemoScreenId,
  enteredScreen: DemoScreenId,
  industry: IndustryConfig,
  t: SiteDictionary
) {
  if (exitedScreen === 'home') {
    snap.ui.homePeriod = 'all';
    snap.ui.showInviteModal = false;
    snap.ui.inviteRole = 'member';
    snap.ui.inviteEmail = '';
  } else if (exitedScreen === 'tasks') {
    snap.ui.tasksViewMode = 'list';
  } else if (exitedScreen === 'task-details') {
    snap.ui.detailCommentText = '';
  } else if (exitedScreen === 'create-task') {
    snap.ui.createForm = defaultCreateForm(industry, t);
  } else if (exitedScreen === 'my-task') {
    snap.ui.myTaskNoteInput = '';
  } else if (exitedScreen === 'team-chat') {
    snap.ui.chatInput = '';
    snap.ui.chatShowSecureBanner = true;
    snap.ui.chatShowSendSheet = false;
    snap.ui.chatShowInfoView = false;
  } else if (exitedScreen === 'performance') {
    snap.ui.perfPeriod = 'all';
  }

  // Newly mounted screen starts scrolled to top
  if (enteredScreen === 'home') delete snap.ui.scrollPositions['home.scroll-body'];
  if (enteredScreen === 'tasks') delete snap.ui.scrollPositions['tasks.scroll-body'];
  if (enteredScreen === 'task-details') delete snap.ui.scrollPositions['detail.scroll-body'];
  if (enteredScreen === 'create-task') delete snap.ui.scrollPositions['create.scroll-body'];
  if (enteredScreen === 'my-task') delete snap.ui.scrollPositions['mytask.scroll-body'];
  if (enteredScreen === 'team-chat') delete snap.ui.scrollPositions['chat.scroll-body'];
  if (enteredScreen === 'performance') delete snap.ui.scrollPositions['perf.scroll-body'];
}

function simNavigateTo(
  snap: TourDemoSnapshot,
  next: DemoScreenId,
  industry: IndustryConfig,
  t: SiteDictionary
) {
  if (next === snap.currentScreen) return;
  const exited = snap.currentScreen;
  const prevIdx = industry.tabs.findIndex((tab) => tab.id === exited);
  const nextIdx = industry.tabs.findIndex((tab) => tab.id === next);
  if (prevIdx !== -1 && nextIdx !== -1) {
    snap.tabDirection = nextIdx >= prevIdx ? 1 : -1;
  }
  snap.history = [...snap.history, exited].slice(-8);
  snap.currentScreen = next;
  snap.ui.showNotifsDropdown = false;
  if (next === 'team-chat') {
    snap.unreadChatCount = 0;
  }
  if (next === 'task-details') {
    snap.guidedProgress.openedTask = true;
  }
  if (next === 'performance') {
    snap.guidedProgress.checkedReports = true;
  }
  resetExitedScreenState(snap, exited, next, industry, t);
}

function simHandleBack(
  snap: TourDemoSnapshot,
  industry: IndustryConfig,
  t: SiteDictionary
) {
  const exited = snap.currentScreen;
  snap.tabDirection = -1;
  snap.ui.showNotifsDropdown = false;
  if (snap.history.length === 0) {
    snap.currentScreen = 'home';
    resetExitedScreenState(snap, exited, 'home', industry, t);
    return;
  }
  const next = snap.history[snap.history.length - 1];
  snap.history = snap.history.slice(0, -1);
  snap.currentScreen = next;
  resetExitedScreenState(snap, exited, next, industry, t);
}

function simToggleStep(
  snap: TourDemoSnapshot,
  taskId: string,
  stepId: string,
  t: SiteDictionary
) {
  let completedNow = false;
  snap.tasks = snap.tasks.map((task) => {
    if (task.id !== taskId) return task;
    const nextSteps = task.steps.map((s) =>
      s.id === stepId ? { ...s, done: !s.done } : s
    );
    const doneCount = nextSteps.filter((s) => s.done).length;
    const nextProgress =
      nextSteps.length > 0 ? Math.round((doneCount / nextSteps.length) * 100) : 0;
    let nextStatus: TaskStatus = task.status;
    if (nextProgress >= 100) {
      nextStatus = 'completed';
      completedNow = true;
    } else if (nextProgress > 0) {
      nextStatus = 'in-progress';
    } else {
      nextStatus = 'pending';
    }
    return {
      ...task,
      steps: nextSteps,
      progress: nextProgress,
      status: nextStatus,
    };
  });
  snap.guidedProgress.tickedStep = true;
  if (completedNow) {
    snap.activeToast = {
      message: t.demo.toasts.taskCompletedKpis,
      action: 'performance',
    };
  }
}

function simAddNoteOrComment(
  snap: TourDemoSnapshot,
  taskId: string,
  text: string,
  industry: IndustryConfig,
  stepIndex: number
) {
  const currentUser = industry.team[0];
  snap.tasks = snap.tasks.map((task) =>
    task.id === taskId
      ? {
          ...task,
          notes: [
            ...task.notes,
            {
              id: `note-tour-${stepIndex}`,
              author: currentUser.name,
              text: { ar: text, en: text, fr: text, es: text },
              time: {
                ar: formatCurrentClockTime('ar'),
                en: formatCurrentClockTime('en'),
                fr: formatCurrentClockTime('fr'),
                es: formatCurrentClockTime('es'),
              },
            },
          ],
        }
      : task
  );
}

function simSendChatMessage(
  snap: TourDemoSnapshot,
  text: string,
  industry: IndustryConfig,
  stepIndex: number
) {
  const currentUser = industry.team[0];
  snap.messages.push({
    id: `msg-tour-${stepIndex}`,
    senderId: currentUser.id,
    isSelf: true,
    text: { ar: text, en: text, fr: text, es: text },
    time: {
      ar: formatCurrentClockTime('ar'),
      en: formatCurrentClockTime('en'),
      fr: formatCurrentClockTime('fr'),
      es: formatCurrentClockTime('es'),
    },
  });

  if (industry.scriptedReplies.length > 0) {
    const reply =
      industry.scriptedReplies[snap.replyIndex % industry.scriptedReplies.length];
    snap.replyIndex += 1;
    snap.messages.push({
      id: `reply-tour-${stepIndex}`,
      senderId: reply.senderId,
      isSelf: false,
      text: reply.text,
      time: {
        ar: formatCurrentClockTime('ar'),
        en: formatCurrentClockTime('en'),
        fr: formatCurrentClockTime('fr'),
        es: formatCurrentClockTime('es'),
      },
    });
  }
}

function applyTourStepToSnapshot(
  snap: TourDemoSnapshot,
  step: TourStepConfig,
  stepIndex: number,
  industry: IndustryConfig,
  lang: Language,
  t: SiteDictionary
): void {
  const ct = t.demo.createTask;
  const tc = t.demo.teamChat;
  const pickBranch = (id: string) =>
    industry.filters.groups.find((g) => g.id === id) || industry.filters.groups[1];

  // Action toast only persists into 03.17 (cleared after 03.17 or when leaving chapter 3)
  if (step.id !== '03.17') {
    snap.activeToast = null;
  }

  const target = step.target;

  // --- SCROLL ---
  if (step.kind === 'scroll') {
    const containerId = step.scrollContainer || target;
    snap.ui.scrollPositions[containerId] = step.scrollTo || 'bottom';
    return;
  }

  // --- HEADER & NAV ---
  if (target === 'header.back-btn' || target === 'chat.back-btn') {
    simHandleBack(snap, industry, t);
    return;
  }
  if (target === 'header.execute-btn' || target === 'detail.start-btn') {
    snap.myTaskId = snap.detailTaskId || snap.tasks[0]?.id || '';
    simNavigateTo(snap, 'my-task', industry, t);
    return;
  }
  if (target === 'header.bell-btn') {
    snap.ui.showNotifsDropdown = !snap.ui.showNotifsDropdown;
    return;
  }
  if (target === 'header.notif-mark-read') {
    snap.notifications = snap.notifications.map((n) => ({ ...n, unread: false }));
    snap.ui.showNotifsDropdown = false;
    return;
  }
  if (target.startsWith('header.notif-item-')) {
    const notifId = target.slice('header.notif-item-'.length);
    const matched = snap.notifications.find((n) => n.id === notifId);
    snap.notifications = snap.notifications.map((n) =>
      n.id === notifId ? { ...n, unread: false } : n
    );
    snap.ui.showNotifsDropdown = false;
    if (matched) {
      snap.detailTaskId = matched.taskId;
      snap.myTaskId = matched.taskId;
      simNavigateTo(snap, 'task-details', industry, t);
    }
    return;
  }
  if (target === 'nav.home') {
    simNavigateTo(snap, 'home', industry, t);
    return;
  }
  if (target === 'nav.tasks') {
    simNavigateTo(snap, 'tasks', industry, t);
    return;
  }
  if (target === 'nav.chat') {
    simNavigateTo(snap, 'team-chat', industry, t);
    return;
  }
  if (target === 'nav.performance') {
    simNavigateTo(snap, 'performance', industry, t);
    return;
  }
  if (target === 'toast.action-btn') {
    snap.activeToast = null;
    simNavigateTo(snap, 'performance', industry, t);
    return;
  }

  // --- HOME SCREEN ---
  if (target.startsWith('home.period.')) {
    snap.ui.homePeriod = target.slice('home.period.'.length) as TourUiCheckpoint['homePeriod'];
    return;
  }
  if (target === 'home.invite-btn') {
    snap.ui.showInviteModal = true;
    return;
  }
  if (target === 'home.invite-close-btn') {
    snap.ui.showInviteModal = false;
    return;
  }
  if (target === 'home.invite-email-input') {
    snap.ui.inviteEmail = pickLocalStr(step.value, lang);
    return;
  }
  if (target.startsWith('home.invite-role.')) {
    snap.ui.inviteRole = target.slice(
      'home.invite-role.'.length
    ) as TourUiCheckpoint['inviteRole'];
    return;
  }
  if (target === 'home.invite-send-btn') {
    snap.ui.showInviteModal = false;
    snap.ui.inviteEmail = '';
    return;
  }
  if (target === 'home.view-reports-btn') {
    simNavigateTo(snap, 'performance', industry, t);
    return;
  }
  if (target === 'home.all-tasks-btn') {
    simNavigateTo(snap, 'tasks', industry, t);
    return;
  }
  if (target === 'home.fab-add-btn') {
    snap.ui.createForm = defaultCreateForm(industry, t);
    simNavigateTo(snap, 'create-task', industry, t);
    return;
  }
  if (target.startsWith('home.priority-task-')) {
    const taskId = target.slice('home.priority-task-'.length);
    snap.detailTaskId = taskId;
    snap.myTaskId = taskId;
    simNavigateTo(snap, 'task-details', industry, t);
    return;
  }

  // --- TASKS SCREEN ---
  if (target === 'tasks.view-list-btn') {
    snap.ui.tasksViewMode = 'list';
    return;
  }
  if (target === 'tasks.view-calendar-btn') {
    snap.ui.tasksViewMode = 'calendar';
    return;
  }
  if (target === 'tasks.counter.pending') {
    snap.activeStatus = snap.activeStatus === 'pending' ? 'all' : 'pending';
    return;
  }
  if (target === 'tasks.counter.active') {
    snap.activeStatus = snap.activeStatus === 'in-progress' ? 'all' : 'in-progress';
    return;
  }
  if (target === 'tasks.counter.done') {
    snap.activeStatus = snap.activeStatus === 'completed' ? 'all' : 'completed';
    return;
  }
  if (target.startsWith('tasks.status.')) {
    snap.activeStatus = target.slice('tasks.status.'.length) as TaskStatusFilter;
    return;
  }
  if (target.startsWith('tasks.branch.')) {
    snap.activeGroupId = target.slice('tasks.branch.'.length);
    return;
  }
  if (target === 'tasks.empty-reset-btn') {
    snap.activeGroupId = 'all';
    snap.activeStatus = 'all';
    return;
  }
  if (target === 'tasks.calendar-day-today') {
    const matchingToday = snap.tasks.find((task) => {
      if (snap.activeGroupId !== 'all' && task.groupId !== snap.activeGroupId) return false;
      if (snap.activeStatus !== 'all') {
        if (snap.activeStatus === 'pending') {
          if (task.status !== 'pending' && task.status !== 'overdue') return false;
        } else if (task.status !== snap.activeStatus) {
          return false;
        }
      }
      return task.dueOffsetDays === 0;
    });
    if (matchingToday) {
      snap.detailTaskId = matchingToday.id;
      snap.myTaskId = matchingToday.id;
      simNavigateTo(snap, 'task-details', industry, t);
    }
    return;
  }
  if (target === 'tasks.card.latest') {
    const first = snap.tasks[0];
    if (first) {
      snap.detailTaskId = first.id;
      snap.myTaskId = first.id;
      simNavigateTo(snap, 'task-details', industry, t);
    }
    return;
  }
  if (target.startsWith('tasks.card.')) {
    const taskId = target.slice('tasks.card.'.length);
    snap.detailTaskId = taskId;
    snap.myTaskId = taskId;
    simNavigateTo(snap, 'task-details', industry, t);
    return;
  }
  if (target === 'tasks.fab-add-btn') {
    snap.ui.createForm = defaultCreateForm(industry, t);
    simNavigateTo(snap, 'create-task', industry, t);
    return;
  }

  // --- TASK DETAILS SCREEN ---
  if (target.startsWith('detail.step.')) {
    const stepId = target.slice('detail.step.'.length);
    simToggleStep(snap, snap.detailTaskId, stepId, t);
    return;
  }
  if (target === 'detail.upload-btn') {
    snap.tasks = snap.tasks.map((task) =>
      task.id === snap.detailTaskId
        ? {
            ...task,
            attachments: [
              ...(task.attachments || []),
              {
                id: `att-tour-${stepIndex}`,
                name: `Report-${task.refCode}.pdf`,
                type: 'PDF',
                size: '1.4 MB',
              },
            ],
          }
        : task
    );
    return;
  }
  if (target === 'detail.comment-input') {
    snap.ui.detailCommentText = pickLocalStr(step.value, lang);
    return;
  }
  if (target === 'detail.comment-send-btn') {
    const trimmed = snap.ui.detailCommentText.trim();
    if (trimmed) {
      simAddNoteOrComment(snap, snap.detailTaskId, trimmed, industry, stepIndex);
      snap.ui.detailCommentText = '';
    }
    return;
  }
  if (target === 'detail.reminder-btn') {
    snap.tasks = snap.tasks.map((task) =>
      task.id === snap.detailTaskId
        ? { ...task, hasReminder: !task.hasReminder }
        : task
    );
    return;
  }
  if (target === 'detail.alarm-btn') {
    snap.tasks = snap.tasks.map((task) =>
      task.id === snap.detailTaskId ? { ...task, hasAlarm: !task.hasAlarm } : task
    );
    return;
  }
  if (target === 'detail.complete-btn') {
    snap.tasks = snap.tasks.map((task) =>
      task.id === snap.detailTaskId
        ? {
            ...task,
            status: 'completed',
            progress: 100,
            steps: task.steps.map((s) => ({ ...s, done: true })),
          }
        : task
    );
    snap.guidedProgress.tickedStep = true;
    return;
  }
  if (target === 'detail.delete-btn') {
    if (snap.tasks.length > 1) {
      const remaining = snap.tasks.filter((task) => task.id !== snap.detailTaskId);
      snap.tasks = remaining;
      snap.detailTaskId = remaining[0].id;
      snap.myTaskId = remaining[0].id;
      simNavigateTo(snap, 'tasks', industry, t);
    }
    return;
  }

  // --- CREATE TASK SCREEN ---
  if (target.startsWith('create.type.')) {
    snap.ui.createForm.taskType = target.slice(
      'create.type.'.length
    ) as TourUiCheckpoint['createForm']['taskType'];
    return;
  }
  if (target === 'create.title-input') {
    snap.ui.createForm.title = pickLocalStr(step.value, lang);
    snap.ui.createForm.error = '';
    return;
  }
  if (target === 'create.branch-select') {
    snap.ui.createForm.groupId = pickLocalStr(step.value, lang);
    return;
  }
  if (target === 'create.assignee-select') {
    snap.ui.createForm.assigneeId = pickLocalStr(step.value, lang);
    return;
  }
  if (target === 'create.day-select') {
    const n = Number(pickLocalStr(step.value, lang));
    if (!Number.isNaN(n)) snap.ui.createForm.dueOffsetDays = n;
    return;
  }
  if (target === 'create.time-select') {
    const raw = pickLocalStr(step.value, lang);
    if (raw.startsWith('__index:')) {
      const idx = parseInt(raw.slice('__index:'.length), 10);
      snap.ui.createForm.timeSlot =
        ct.timeSlots[idx] || ct.timeSlots[0] || snap.ui.createForm.timeSlot;
    } else {
      snap.ui.createForm.timeSlot = raw;
    }
    return;
  }
  if (target.startsWith('create.category.')) {
    snap.ui.createForm.categoryId = target.slice('create.category.'.length);
    return;
  }
  if (target.startsWith('create.priority.')) {
    snap.ui.createForm.priority = target.slice(
      'create.priority.'.length
    ) as TourUiCheckpoint['createForm']['priority'];
    return;
  }
  if (target === 'create.details-textarea') {
    snap.ui.createForm.details = pickLocalStr(step.value, lang);
    return;
  }
  if (target === 'create.submit-btn') {
    const f = snap.ui.createForm;
    const finalTitle = f.title.trim();
    if (!finalTitle) {
      f.error = ct.titleRequiredError;
      return;
    }
    const branchObj = pickBranch(f.groupId);
    const catObj =
      industry.categories.find((c) => c.id === f.categoryId) || industry.categories[0];
    const newId = `task-tour-${stepIndex}`;
    const trimmedDetails = f.details.trim();
    const activeBranchLabel = branchObj
      ? pickLocalStr(branchObj.label, lang)
      : pickLocalStr(industry.workspace.name, lang);
    const activeDefaultDesc = formatTemplate(ct.defaultDescTemplate, {
      branch: activeBranchLabel,
    });
    const localizedDescription: LocalizedText = trimmedDetails
      ? {
          ar: trimmedDetails,
          en: trimmedDetails,
          fr: trimmedDetails,
          es: trimmedDetails,
        }
      : {
          ar: activeDefaultDesc,
          en: activeDefaultDesc,
          fr: activeDefaultDesc,
          es: activeDefaultDesc,
        };

    const newTask: RuntimeTask = {
      id: newId,
      title: { ar: finalTitle, en: finalTitle, fr: finalTitle, es: finalTitle },
      description: localizedDescription,
      groupId: f.groupId,
      categoryId: f.categoryId,
      refCode: f.groupId === 'sheikh-zayed' && finalTitle.includes('805')
        ? 'LON-805'
        : `${catObj?.prefix || 'OP'}-${400 + stepIndex}`,
      unitOrItemCode: `${catObj?.defaultUnitCode || 'OP-01'} · ${f.timeSlot}`,
      entityLabel: industry.name,
      locationLabel: branchObj ? branchObj.label : industry.workspace.name,
      assigneeId: f.assigneeId || industry.team[0].id,
      assignedById: industry.team[0].id,
      priority: f.priority,
      status: 'pending',
      dueOffsetDays: f.dueOffsetDays,
      createdOffsetDays: 0,
      taskType: f.taskType,
      steps: [
        {
          id: `step-tour-${stepIndex}-1`,
          label: {
            ar: ct.defaultStep1,
            en: ct.defaultStep1,
            fr: ct.defaultStep1,
            es: ct.defaultStep1,
          },
          done: false,
        },
        {
          id: `step-tour-${stepIndex}-2`,
          label: {
            ar: ct.defaultStep2,
            en: ct.defaultStep2,
            fr: ct.defaultStep2,
            es: ct.defaultStep2,
          },
          done: false,
        },
      ],
      attachments: [],
      comments: [],
      remindersCount: 1,
      progress: 0,
      hasReminder: true,
      hasAlarm: f.priority === 'high',
      notes: [],
    };

    snap.tasks = [newTask, ...snap.tasks];
    snap.detailTaskId = newTask.id;
    snap.myTaskId = newTask.id;
    snap.unreadChatCount += 1;
    const chatNotice = formatTemplate(t.demo.toasts.newTaskChatTemplate, {
      title: finalTitle,
    });
    snap.messages.push({
      id: `msg-tour-created-${stepIndex}`,
      senderId: industry.team[0].id,
      isSelf: true,
      text: {
        ar: `تمت إضافة مهمة جديدة: ${finalTitle}`,
        en: `New task assigned: ${finalTitle}`,
        fr: `Nouvelle tâche assignée : ${finalTitle}`,
        es: `Nueva tarea asignada: ${finalTitle}`,
        [lang]: chatNotice,
      },
      attachedTaskId: newTask.id,
      time: {
        ar: formatCurrentClockTime('ar'),
        en: formatCurrentClockTime('en'),
        fr: formatCurrentClockTime('fr'),
        es: formatCurrentClockTime('es'),
      },
    });
    snap.ui.createForm = defaultCreateForm(industry, t);
    simNavigateTo(snap, 'task-details', industry, t);
    return;
  }

  // --- MY TASK SCREEN ---
  if (target.startsWith('mytask.chip.')) {
    snap.myTaskId = target.slice('mytask.chip.'.length);
    return;
  }
  if (target.startsWith('mytask.step.')) {
    const activeTask =
      snap.tasks.find((task) => task.id === snap.myTaskId) || snap.tasks[0];
    if (activeTask) {
      const key = target.slice('mytask.step.'.length);
      const stepIdxNum = /^\d+$/.test(key) ? parseInt(key, 10) : -1;
      const stepObj =
        stepIdxNum >= 0
          ? activeTask.steps[stepIdxNum]
          : activeTask.steps.find((s) => s.id === key);
      if (stepObj) {
        simToggleStep(snap, activeTask.id, stepObj.id, t);
      }
    }
    return;
  }
  if (target === 'mytask.note-input') {
    snap.ui.myTaskNoteInput = pickLocalStr(step.value, lang);
    return;
  }
  if (target === 'mytask.note-send-btn') {
    const trimmed = snap.ui.myTaskNoteInput.trim();
    if (trimmed) {
      simAddNoteOrComment(snap, snap.myTaskId, trimmed, industry, stepIndex);
      snap.ui.myTaskNoteInput = '';
    }
    return;
  }
  if (target === 'mytask.complete-btn') {
    snap.tasks = snap.tasks.map((task) =>
      task.id === snap.myTaskId
        ? {
            ...task,
            status: 'completed',
            progress: 100,
            steps: task.steps.map((s) => ({ ...s, done: true })),
          }
        : task
    );
    snap.guidedProgress.tickedStep = true;
    return;
  }
  if (target === 'mytask.reports-btn') {
    simNavigateTo(snap, 'performance', industry, t);
    return;
  }

  // --- TEAM CHAT SCREEN ---
  if (target === 'chat.attached-task.latest') {
    const latestAttached = [...snap.messages]
      .reverse()
      .find((m) => m.attachedTaskId)?.attachedTaskId;
    if (latestAttached) {
      snap.detailTaskId = latestAttached;
      snap.myTaskId = latestAttached;
      simNavigateTo(snap, 'task-details', industry, t);
    }
    return;
  }
  if (target === 'chat.secure-banner-close') {
    snap.ui.chatShowSecureBanner = false;
    return;
  }
  if (target === 'chat.info-btn') {
    snap.ui.chatShowInfoView = true;
    return;
  }
  if (target === 'chat.info-back-btn') {
    snap.ui.chatShowInfoView = false;
    return;
  }
  if (target === 'chat.emoji-btn') {
    simSendChatMessage(snap, '👍', industry, stepIndex);
    return;
  }
  if (target === 'chat.text-input') {
    snap.ui.chatInput = pickLocalStr(step.value, lang);
    return;
  }
  if (target === 'chat.send-btn') {
    const trimmed = snap.ui.chatInput.trim();
    if (trimmed) {
      simSendChatMessage(snap, trimmed, industry, stepIndex);
      snap.ui.chatInput = '';
    }
    return;
  }
  if (target === 'chat.mic-record-btn') {
    const secs = Math.max(1, Math.round((step.holdMs ?? 2500) / 1000));
    const duration = `0:${String(secs).padStart(2, '0')}`;
    simSendChatMessage(
      snap,
      formatTemplate(tc.voiceNoteTemplate, { duration }),
      industry,
      stepIndex
    );
    return;
  }
  if (target === 'chat.attach-btn') {
    snap.ui.chatShowSendSheet = true;
    return;
  }
  if (target === 'chat.sheet.close-btn') {
    snap.ui.chatShowSendSheet = false;
    return;
  }
  if (
    target === 'chat.sheet.gallery' ||
    target === 'chat.sheet.camera' ||
    target === 'chat.sheet.video' ||
    target === 'chat.sheet.file' ||
    target === 'chat.sheet.quick-reminder'
  ) {
    snap.ui.chatShowSendSheet = false;
    return;
  }
  if (target === 'chat.sheet.add-task' || target === 'chat.sheet.add-appointment') {
    snap.ui.chatShowSendSheet = false;
    snap.ui.createForm = defaultCreateForm(industry, t);
    simNavigateTo(snap, 'create-task', industry, t);
    return;
  }

  // --- PERFORMANCE SCREEN ---
  if (target.startsWith('perf.period.')) {
    snap.ui.perfPeriod = target.slice(
      'perf.period.'.length
    ) as TourUiCheckpoint['perfPeriod'];
    return;
  }
}

// Per-session cache of chapter-start snapshots keyed by `${slug}:${lang}:${card}`
const chapterSnapshotCache = new Map<string, TourDemoSnapshot>();

export function clearTourSnapshotCache(): void {
  chapterSnapshotCache.clear();
}

/**
 * Deterministically builds the exact application state right BEFORE stepIndex (0..N-1) executes.
 * Fast-forwards purely in memory (< 1ms) with optional chapter-start caching.
 */
export function buildTourSnapshotBeforeStep(
  targetStepIndex: number,
  industry: IndustryConfig,
  lang: Language,
  t: SiteDictionary
): TourDemoSnapshot {
  const clampedIdx = Math.max(0, Math.min(TOUR_SCRIPT.length - 1, targetStepIndex));
  const targetCard = TOUR_SCRIPT[clampedIdx]?.card ?? 1;
  const chapterStartIdx = TOUR_SCRIPT.findIndex((s) => s.card === targetCard);
  const cacheKey = `${industry.slug}:${lang}:${targetCard}`;

  let startFromIdx = 0;
  let snap: TourDemoSnapshot;

  const cached = chapterSnapshotCache.get(cacheKey);
  if (cached && chapterStartIdx >= 0 && chapterStartIdx <= clampedIdx) {
    snap = cloneSnapshot(cached);
    startFromIdx = chapterStartIdx;
  } else {
    snap = createInitialSnapshot(industry, t);
  }

  for (let i = startFromIdx; i < clampedIdx; i++) {
    const step = TOUR_SCRIPT[i];
    const stepKey = `${industry.slug}:${lang}:${step.card}`;
    if (step.action === 1 && !chapterSnapshotCache.has(stepKey)) {
      chapterSnapshotCache.set(stepKey, cloneSnapshot(snap));
    }
    applyTourStepToSnapshot(snap, step, i, industry, lang, t);
  }

  const targetStep = TOUR_SCRIPT[clampedIdx];
  const targetCardKey = `${industry.slug}:${lang}:${targetStep.card}`;
  if (targetStep.action === 1 && !chapterSnapshotCache.has(targetCardKey)) {
    chapterSnapshotCache.set(targetCardKey, cloneSnapshot(snap));
  }

  return snap;
}
