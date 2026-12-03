import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatTemplate } from '../i18n/loadLocale';
import { formatCurrentClockTime, formatNumberLocale } from '../utils/dates';
import { TAB_ICONS } from '../utils/icons';
import { useMotionProfile } from '../utils/motion';
import { DemoBottomNav } from './components/DemoBottomNav';
import { DemoHeader } from './components/DemoHeader';
import { DemoToastData, DeviceFrame } from './DeviceFrame';
import {
  DemoScreenId,
  IndustryConfig,
  IndustryNotificationConfig,
  IndustryTaskConfig,
  RuntimeMessage,
  RuntimeTask,
  TaskStatus,
  TaskStatusFilter,
} from './demoTypes';
import { TourControlsBar } from './tour/TourControlsBar';
import { TourCoverageReport } from './tour/TourCoverageReport';
import { TourCursor } from './tour/TourCursor';
import { TOUR_SCRIPT } from './tour/tourScript';
import { buildTourSnapshotBeforeStep, clearTourSnapshotCache } from './tour/tourStateBuilder';
import { TourUiCheckpoint, TourUrlOptions } from './tour/tourTypes';
import { formatTwoDigitsLocale, parseTourUrlOptions } from './tour/tourUrlParams';
import { useBanksTour } from './tour/useBanksTour';

const CARD_NAV_LABELS = {
  ar: {
    prevStep: 'الخطوة السابقة',
    nextStep: 'الخطوة التالية',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    replayStep: 'إعادة هذه الخطوة',
    stepTooltipPrefix: 'خطوة',
    kbdStep: 'الخطوة',
    kbdChapter: 'القسم',
    kbdPlayPause: 'تشغيل/إيقاف',
    kbdReplay: 'إعادة الخطوة',
  },
  en: {
    prevStep: 'Previous step',
    nextStep: 'Next step',
    play: 'Play',
    pause: 'Pause',
    replayStep: 'Replay this step',
    stepTooltipPrefix: 'Step',
    kbdStep: 'Step',
    kbdChapter: 'Chapter',
    kbdPlayPause: 'Play/Pause',
    kbdReplay: 'Replay',
  },
  fr: {
    prevStep: 'Étape précédente',
    nextStep: 'Étape suivante',
    play: 'Lire',
    pause: 'Pause',
    replayStep: 'Rejouer cette étape',
    stepTooltipPrefix: 'Étape',
    kbdStep: 'Étape',
    kbdChapter: 'Chapitre',
    kbdPlayPause: 'Lire/Pause',
    kbdReplay: 'Rejouer',
  },
  es: {
    prevStep: 'Paso anterior',
    nextStep: 'Paso siguiente',
    play: 'Reproducir',
    pause: 'Pausar',
    replayStep: 'Repetir este paso',
    stepTooltipPrefix: 'Paso',
    kbdStep: 'Paso',
    kbdChapter: 'Capítulo',
    kbdPlayPause: 'Play/Pausa',
    kbdReplay: 'Repetir',
  },
} as const;

const HomeScreen = lazy(() => import('./screens/HomeScreen'));
const TasksScreen = lazy(() => import('./screens/TasksScreen'));
const TaskDetailScreen = lazy(() => import('./screens/TaskDetailScreen'));
const CreateTaskScreen = lazy(() => import('./screens/CreateTaskScreen'));
const MyTaskScreen = lazy(() => import('./screens/MyTaskScreen'));
const TeamChatScreen = lazy(() => import('./screens/TeamChatScreen'));
const PerformanceScreen = lazy(() => import('./screens/PerformanceScreen'));

const ScreenLoadingFallback = () => (
  <div className="flex-1 min-h-0 bg-[var(--phone-bg)] p-3.5 space-y-3" aria-hidden="true">
    <div className="h-16 rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)]" />
    <div className="h-28 rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)]" />
    <div className="h-28 rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)]" />
  </div>
);

function hydrateTasks(configs: IndustryTaskConfig[]): RuntimeTask[] {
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

function hydrateMessages(industry: IndustryConfig): RuntimeMessage[] {
  return industry.chat.map((m) => ({ ...m, read: true }));
}

interface InteractiveDemoWorkspaceProps {
  industry: IndustryConfig;
  tourUrlOptions?: TourUrlOptions;
}

export const InteractiveDemoWorkspace: React.FC<InteractiveDemoWorkspaceProps> = React.memo(
  ({ industry, tourUrlOptions }) => {
    const { lang, isRtl, t, pickText } = useLanguage();
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();
    const minimalMotion = isLiteMode || prefersReducedMotion;
    const urlOptions = useMemo(
      () => tourUrlOptions ?? parseTourUrlOptions(),
      [tourUrlOptions]
    );
    const isBanksTourEnabled = industry.slug === 'banks';
    const phoneContainerRef = useRef<HTMLDivElement | null>(null);

    const [currentScreen, setCurrentScreen] = useState<DemoScreenId>('home');
    const historyRef = useRef<DemoScreenId[]>([]);
    const [tasks, setTasks] = useState<RuntimeTask[]>(() => hydrateTasks(industry.tasks));
    const [messages, setMessages] = useState<RuntimeMessage[]>(() => hydrateMessages(industry));
    const [notifications, setNotifications] = useState<IndustryNotificationConfig[]>(() =>
      industry.notifications.map((n) => ({ ...n }))
    );
    const [detailTaskId, setDetailTaskId] = useState<string>(industry.tasks[0]?.id || '');
    const [myTaskId, setMyTaskId] = useState<string>(
      industry.tasks[1]?.id || industry.tasks[0]?.id || ''
    );
    const [activeGroupId, setActiveGroupId] = useState<string>('all');
    const [activeStatus, setActiveStatus] = useState<TaskStatusFilter>('all');
    const [createDraft, setCreateDraft] = useState<
      { title?: string; categoryId?: string; groupId?: string } | undefined
    >(undefined);
    const [toast, setToast] = useState<DemoToastData | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [replyIndex, setReplyIndex] = useState(0);
    const [unreadChatCount, setUnreadChatCount] = useState(1);
    const [isColleagueTyping, setIsColleagueTyping] = useState(false);
    const [tabDirection, setTabDirection] = useState<1 | -1>(1);
    const [guidedProgress, setGuidedProgress] = useState({
      openedTask: false,
      tickedStep: false,
      checkedReports: false,
    });

    const toastTimerRef = useRef<number | null>(null);
    const replyTimerRef = useRef<number | null>(null);
    const prevSlugRef = useRef<string>(industry.slug);

    const [tourUiSync, setTourUiSync] = useState<TourUiCheckpoint | null>(null);
    const [isRestoreFading, setIsRestoreFading] = useState<boolean>(false);
    const tourSyncEpochRef = useRef<number>(0);
    const hasAppliedInitialRestoreRef = useRef<boolean>(false);
    const restoreFadeTimerRef = useRef<number | null>(null);
    const pendingScrollPositionsRef = useRef<Record<string, 'top' | 'middle' | 'bottom'> | null>(
      null
    );
    const tabListRef = useRef<HTMLDivElement | null>(null);
    const cardSwipeStartRef = useRef<{
      x: number;
      y: number;
      time: number;
      cardNum: number;
    } | null>(null);
    const dotLongPressTimerRef = useRef<number | null>(null);
    const dotLongPressFiredRef = useRef<boolean>(false);
    const [dotTooltip, setDotTooltip] = useState<{
      card: number;
      action: number;
      total: number;
      preview: string;
    } | null>(null);

    // Reset workspace when switching industry slug; refresh localized labels in-place on language change
    useEffect(() => {
      if (prevSlugRef.current !== industry.slug) {
        prevSlugRef.current = industry.slug;
        if (replyTimerRef.current) {
          window.clearTimeout(replyTimerRef.current);
          replyTimerRef.current = null;
        }
        setTasks(hydrateTasks(industry.tasks));
        setMessages(hydrateMessages(industry));
        setNotifications(industry.notifications.map((n) => ({ ...n })));
        setCurrentScreen('home');
        historyRef.current = [];
        setDetailTaskId(industry.tasks[0]?.id || '');
        setMyTaskId(industry.tasks[1]?.id || industry.tasks[0]?.id || '');
        setActiveGroupId('all');
        setActiveStatus('all');
        setCreateDraft(undefined);
        setToast(null);
        setReplyIndex(0);
        setUnreadChatCount(1);
        setIsColleagueTyping(false);
        setTabDirection(1);
        setGuidedProgress({
          openedTask: false,
          tickedStep: false,
          checkedReports: false,
        });
        return;
      }

      // Same slug, language overlay updated: refresh localized copy without losing interactive progress
      const baseTaskMap = new Map(industry.tasks.map((task) => [task.id, task]));
      setTasks((prev) =>
        prev.map((task) => {
          const updated = baseTaskMap.get(task.id);
          if (!updated) return task;
          const stepMap = new Map(updated.steps.map((s) => [s.id, s]));
          const commentMap = new Map((updated.comments || []).map((c) => [c.id, c]));
          return {
            ...task,
            title: updated.title,
            description: updated.description,
            entityLabel: updated.entityLabel,
            locationLabel: updated.locationLabel,
            steps: task.steps.map((s) => {
              const nextStep = stepMap.get(s.id);
              return nextStep ? { ...s, label: nextStep.label } : s;
            }),
            notes: task.notes.map((c) => commentMap.get(c.id) ?? c),
          };
        })
      );

      const baseMsgMap = new Map(industry.chat.map((m) => [m.id, m]));
      setMessages((prev) =>
        prev.map((m) => {
          const updated = baseMsgMap.get(m.id);
          return updated ? { ...m, text: updated.text, time: updated.time } : m;
        })
      );

      const baseNotifMap = new Map(industry.notifications.map((n) => [n.id, n]));
      setNotifications((prev) =>
        prev.map((n) => {
          const updated = baseNotifMap.get(n.id);
          return updated ? { ...n, title: updated.title, time: updated.time } : n;
        })
      );
    }, [industry]);

    useEffect(() => {
      return () => {
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
        if (restoreFadeTimerRef.current) window.clearTimeout(restoreFadeTimerRef.current);
        if (dotLongPressTimerRef.current) window.clearTimeout(dotLongPressTimerRef.current);
      };
    }, []);

    const showToast = useCallback(
      (message: string, actionLabel?: string, onAction?: () => void) => {
        if (toastTimerRef.current) {
          window.clearTimeout(toastTimerRef.current);
        }
        setToast({ id: Date.now(), message, actionLabel, onAction });
        toastTimerRef.current = window.setTimeout(
          () => {
            setToast(null);
          },
          actionLabel ? 14000 : 2800
        );
      },
      []
    );

    const navigateTo = useCallback(
      (next: DemoScreenId) => {
        if (next === currentScreen) return;
        const prevIdx = industry.tabs.findIndex((tab) => tab.id === currentScreen);
        const nextIdx = industry.tabs.findIndex((tab) => tab.id === next);
        if (prevIdx !== -1 && nextIdx !== -1) {
          setTabDirection(nextIdx >= prevIdx ? 1 : -1);
        }
        historyRef.current = [...historyRef.current, currentScreen].slice(-8);
        setCurrentScreen(next);
        if (next === 'team-chat') {
          setUnreadChatCount(0);
        }
        if (next === 'task-details') {
          setGuidedProgress((p) => ({ ...p, openedTask: true }));
        }
        if (next === 'performance') {
          setGuidedProgress((p) => ({ ...p, checkedReports: true }));
        }
      },
      [currentScreen, industry.tabs]
    );

    const handleBack = useCallback(() => {
      const prev = historyRef.current;
      setTabDirection(-1);
      if (prev.length === 0) {
        setCurrentScreen('home');
        return;
      }
      const next = prev[prev.length - 1];
      historyRef.current = prev.slice(0, -1);
      setCurrentScreen(next);
    }, []);

    const resetDemoSilent = useCallback(() => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
      if (replyTimerRef.current) {
        window.clearTimeout(replyTimerRef.current);
        replyTimerRef.current = null;
      }
      setTasks(hydrateTasks(industry.tasks));
      setMessages(hydrateMessages(industry));
      setNotifications(industry.notifications.map((n) => ({ ...n })));
      setCurrentScreen('home');
      historyRef.current = [];
      setDetailTaskId(industry.tasks[0]?.id || '');
      setMyTaskId(industry.tasks[1]?.id || industry.tasks[0]?.id || '');
      setActiveGroupId('all');
      setActiveStatus('all');
      setCreateDraft(undefined);
      setToast(null);
      setReplyIndex(0);
      setUnreadChatCount(1);
      setIsColleagueTyping(false);
      setTabDirection(1);
      setGuidedProgress({
        openedTask: false,
        tickedStep: false,
        checkedReports: false,
      });
      if (isBanksTourEnabled) {
        const snap0 = buildTourSnapshotBeforeStep(0, industry, lang, t);
        pendingScrollPositionsRef.current = snap0.ui.scrollPositions;
        setTourUiSync({
          epoch: ++tourSyncEpochRef.current,
          ...snap0.ui,
        });
      }
    }, [industry, isBanksTourEnabled, lang, t]);

    const handleResetDemo = useCallback(() => {
      resetDemoSilent();
      showToast(t.demo.toasts.demoReset);
    }, [resetDemoSilent, showToast, t.demo.toasts.demoReset]);

    const teamMap = useMemo(
      () => Object.fromEntries(industry.team.map((m) => [m.id, m])),
      [industry.team]
    );

    const currentUser = industry.team[0];

    const activeDetailTask = useMemo(
      () => tasks.find((task) => task.id === detailTaskId) || tasks[0],
      [tasks, detailTaskId]
    );

    const activeMyTask = useMemo(
      () => tasks.find((task) => task.id === myTaskId) || tasks[0],
      [tasks, myTaskId]
    );

    const handleOpenTask = useCallback(
      (taskId: string) => {
        setDetailTaskId(taskId);
        setMyTaskId(taskId);
        navigateTo('task-details');
      },
      [navigateTo]
    );

    const handleToggleStep = useCallback(
      (taskId: string, stepId: string) => {
        let completedTaskNow = false;
        setTasks((prev) =>
          prev.map((task) => {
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
              completedTaskNow = true;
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
          })
        );
        setGuidedProgress((p) => ({ ...p, tickedStep: true }));
        if (completedTaskNow) {
          showToast(
            t.demo.toasts.taskCompletedKpis,
            t.demo.toasts.reportsAction,
            () => navigateTo('performance')
          );
        } else {
          showToast(t.demo.toasts.progressUpdated);
        }
      },
      [navigateTo, showToast, t.demo.toasts]
    );

    const handleAddNoteOrComment = useCallback(
      (taskId: string, text: string) => {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  notes: [
                    ...task.notes,
                    {
                      id: `note-${Date.now()}`,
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
          )
        );
        showToast(t.demo.toasts.commentAdded);
      },
      [currentUser.name, showToast, t.demo.toasts.commentAdded]
    );

    const handleAddAttachment = useCallback(
      (taskId: string) => {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  attachments: [
                    ...(task.attachments || []),
                    {
                      id: `att-${Date.now()}`,
                      name: `Report-${task.refCode}.pdf`,
                      type: 'PDF',
                      size: '1.4 MB',
                    },
                  ],
                }
              : task
          )
        );
        showToast(t.demo.toasts.documentAttached);
      },
      [showToast, t.demo.toasts.documentAttached]
    );

    const handleToggleReminder = useCallback(
      (taskId: string, kind: 'reminder' | 'alarm') => {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  hasReminder: kind === 'reminder' ? !task.hasReminder : task.hasReminder,
                  hasAlarm: kind === 'alarm' ? !task.hasAlarm : task.hasAlarm,
                }
              : task
          )
        );
        showToast(t.demo.toasts.reminderUpdated);
      },
      [showToast, t.demo.toasts.reminderUpdated]
    );

    const handleCompleteTask = useCallback(
      (taskId: string) => {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  status: 'completed',
                  progress: 100,
                  steps: task.steps.map((s) => ({ ...s, done: true })),
                }
              : task
          )
        );
        setGuidedProgress((p) => ({ ...p, tickedStep: true }));
        showToast(
          t.demo.toasts.taskApproved,
          t.demo.toasts.reportsAction,
          () => navigateTo('performance')
        );
      },
      [navigateTo, showToast, t.demo.toasts]
    );

    const handleDeleteTask = useCallback(
      (taskId: string) => {
        if (tasks.length <= 1) {
          showToast(t.demo.toasts.cannotDeleteLast);
          return;
        }
        const remaining = tasks.filter((task) => task.id !== taskId);
        setTasks(remaining);
        setDetailTaskId(remaining[0].id);
        setMyTaskId(remaining[0].id);
        navigateTo('tasks');
        showToast(t.demo.toasts.taskDeleted);
      },
      [navigateTo, showToast, t.demo.toasts, tasks]
    );

    const handleCreateTask = useCallback(
      (newTask: RuntimeTask) => {
        setTasks((prev) => [newTask, ...prev]);
        setDetailTaskId(newTask.id);
        setMyTaskId(newTask.id);
        setCreateDraft(undefined);
        setUnreadChatCount((c) => c + 1);

        const chatNotice = formatTemplate(t.demo.toasts.newTaskChatTemplate, {
          title: pickText(newTask.title),
        });
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}`,
            senderId: currentUser.id,
            isSelf: true,
            text: {
              ar: `تمت إضافة مهمة جديدة: ${newTask.title.ar}`,
              en: `New task assigned: ${newTask.title.en}`,
              fr: `Nouvelle tâche assignée : ${newTask.title.fr ?? newTask.title.en}`,
              es: `Nueva tarea asignada: ${newTask.title.es ?? newTask.title.en}`,
              [lang]: chatNotice,
            },
            attachedTaskId: newTask.id,
            time: {
              ar: formatCurrentClockTime('ar'),
              en: formatCurrentClockTime('en'),
              fr: formatCurrentClockTime('fr'),
              es: formatCurrentClockTime('es'),
            },
          },
        ]);

        navigateTo('task-details');
        showToast(t.demo.toasts.taskCreatedChat);
      },
      [currentUser.id, lang, navigateTo, pickText, showToast, t.demo.toasts]
    );

    const handleSendChatMessage = useCallback(
      (text: string) => {
        const userMsg: RuntimeMessage = {
          id: `msg-${Date.now()}`,
          senderId: currentUser.id,
          isSelf: true,
          text: { ar: text, en: text, fr: text, es: text },
          time: {
            ar: formatCurrentClockTime('ar'),
            en: formatCurrentClockTime('en'),
            fr: formatCurrentClockTime('fr'),
            es: formatCurrentClockTime('es'),
          },
        };
        setMessages((prev) => [...prev, userMsg]);

        if (industry.scriptedReplies.length > 0) {
          const reply = industry.scriptedReplies[replyIndex % industry.scriptedReplies.length];
          setReplyIndex((i) => i + 1);
          if (!minimalMotion) {
            setIsColleagueTyping(true);
          }
          if (replyTimerRef.current) {
            window.clearTimeout(replyTimerRef.current);
          }
          replyTimerRef.current = window.setTimeout(
            () => {
              setIsColleagueTyping(false);
              setMessages((prev) => [
                ...prev,
                {
                  id: `reply-${Date.now()}`,
                  senderId: reply.senderId,
                  isSelf: false,
                  text: reply.text,
                  time: {
                    ar: formatCurrentClockTime('ar'),
                    en: formatCurrentClockTime('en'),
                    fr: formatCurrentClockTime('fr'),
                    es: formatCurrentClockTime('es'),
                  },
                },
              ]);
            },
            minimalMotion ? 260 : 580
          );
        }
      },
      [currentUser.id, industry.scriptedReplies, minimalMotion, replyIndex]
    );

    const activeTabIndex = Math.max(
      0,
      industry.tabs.findIndex((tab) => tab.id === currentScreen)
    );
    const activeTab = industry.tabs[activeTabIndex] || industry.tabs[0];

    const handlePrevStep = useCallback(() => {
      const prevIdx = (activeTabIndex - 1 + industry.tabs.length) % industry.tabs.length;
      navigateTo(industry.tabs[prevIdx].id);
    }, [activeTabIndex, industry.tabs, navigateTo]);

    const handleNextStep = useCallback(() => {
      const nextIdx = (activeTabIndex + 1) % industry.tabs.length;
      navigateTo(industry.tabs[nextIdx].id);
    }, [activeTabIndex, industry.tabs, navigateTo]);

    const handleOpenCreate = useCallback(() => {
      setCreateDraft(undefined);
      navigateTo('create-task');
    }, [navigateTo]);

    const handleGoToExecution = useCallback(() => {
      if (activeDetailTask) {
        setMyTaskId(activeDetailTask.id);
      }
      navigateTo('my-task');
    }, [activeDetailTask, navigateTo]);

    const handleSimpleToast = useCallback((m: string) => showToast(m), [showToast]);

    const workspaceName = pickText(industry.workspace.name);
    const workspaceSubtitle = pickText(industry.workspace.subtitle);

    const applyScrollPositionsInDom = useCallback(
      (positions: Record<string, 'top' | 'middle' | 'bottom'>) => {
        const phoneEl = phoneContainerRef.current;
        if (!phoneEl) return;

        const defaultResetContainers = [
          'home.scroll-body',
          'tasks.scroll-body',
          'detail.scroll-body',
          'create.scroll-body',
          'mytask.scroll-body',
          'perf.scroll-body',
        ];

        for (const id of defaultResetContainers) {
          if (!positions[id]) {
            const el = phoneEl.querySelector<HTMLElement>(`[data-tour-id="${id}"]`);
            if (el && el.scrollTop !== 0) {
              el.scrollTop = 0;
            }
          }
        }

        for (const [id, target] of Object.entries(positions)) {
          const el = phoneEl.querySelector<HTMLElement>(`[data-tour-id="${id}"]`);
          if (!el) continue;
          const maxTop = Math.max(0, el.scrollHeight - el.clientHeight);
          const nextTop =
            target === 'top' ? 0 : target === 'middle' ? Math.round(maxTop * 0.45) : maxTop;
          el.scrollTop = nextTop;
        }
      },
      []
    );

    const restoreTourCheckpoint = useCallback(
      (stepIndex: number) => {
        if (!isBanksTourEnabled) return;
        if (toastTimerRef.current) {
          window.clearTimeout(toastTimerRef.current);
          toastTimerRef.current = null;
        }
        if (replyTimerRef.current) {
          window.clearTimeout(replyTimerRef.current);
          replyTimerRef.current = null;
        }

        const snap = buildTourSnapshotBeforeStep(stepIndex, industry, lang, t);
        const nextEpoch = ++tourSyncEpochRef.current;

        if (hasAppliedInitialRestoreRef.current && !minimalMotion) {
          if (restoreFadeTimerRef.current) {
            window.clearTimeout(restoreFadeTimerRef.current);
          }
          setIsRestoreFading(true);
          restoreFadeTimerRef.current = window.setTimeout(() => {
            restoreFadeTimerRef.current = null;
            setIsRestoreFading(false);
          }, 35);
        }
        hasAppliedInitialRestoreRef.current = true;

        setTasks(snap.tasks);
        setMessages(snap.messages);
        setNotifications(snap.notifications);
        setDetailTaskId(snap.detailTaskId);
        setMyTaskId(snap.myTaskId);
        setActiveGroupId(snap.activeGroupId);
        setActiveStatus(snap.activeStatus);
        setCreateDraft(undefined);
        setReplyIndex(snap.replyIndex);
        setUnreadChatCount(snap.unreadChatCount);
        setIsColleagueTyping(false);
        setTabDirection(snap.tabDirection);
        setGuidedProgress(snap.guidedProgress);
        historyRef.current = snap.history;
        setCurrentScreen(snap.currentScreen);

        if (snap.activeToast) {
          showToast(
            snap.activeToast.message,
            snap.activeToast.action === 'performance' ? t.demo.toasts.reportsAction : undefined,
            snap.activeToast.action === 'performance'
              ? () => {
                  setTabDirection(1);
                  setCurrentScreen('performance');
                }
              : undefined
          );
        } else {
          setToast(null);
        }

        pendingScrollPositionsRef.current = snap.ui.scrollPositions;
        setTourUiSync({
          epoch: nextEpoch,
          ...snap.ui,
        });
      },
      [industry, isBanksTourEnabled, lang, minimalMotion, showToast, t]
    );

    // Clear state builder cache if industry/language locale changes
    useEffect(() => {
      clearTourSnapshotCache();
    }, [industry.slug, lang]);

    // Apply restored scroll positions immediately after screen render
    useLayoutEffect(() => {
      const positions = pendingScrollPositionsRef.current;
      if (!tourUiSync || !positions) return;
      applyScrollPositionsInDom(positions);
      const rafId = window.requestAnimationFrame(() => applyScrollPositionsInDom(positions));
      const timerId = window.setTimeout(() => {
        applyScrollPositionsInDom(positions);
        pendingScrollPositionsRef.current = null;
      }, 65);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
      };
    }, [applyScrollPositionsInDom, currentScreen, tourUiSync]);

    const tour = useBanksTour({
      enabled: isBanksTourEnabled,
      urlOptions,
      phoneRef: phoneContainerRef,
      lang,
      currentScreen,
      onRestoreStepCheckpoint: restoreTourCheckpoint,
      onResetDemoSilent: resetDemoSilent,
    });

    // Keep mobile horizontal carousel aligned with the active card when jumping chapters
    useEffect(() => {
      if (!isBanksTourEnabled) return;
      const listEl = tabListRef.current;
      if (!listEl || listEl.scrollWidth <= listEl.clientWidth + 4) return;
      const cardEl = listEl.querySelector<HTMLElement>(
        `[data-tour-card="${tour.activeCard}"]`
      );
      if (!cardEl) return;
      const targetLeft =
        cardEl.offsetLeft - listEl.clientWidth / 2 + cardEl.offsetWidth / 2;
      listEl.scrollTo({ left: targetLeft, behavior: minimalMotion ? 'auto' : 'smooth' });
    }, [isBanksTourEnabled, minimalMotion, tour.activeCard]);

    // Global keyboard shortcuts for desktop tour navigation
    useEffect(() => {
      if (!isBanksTourEnabled) return;
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const target = e.target as HTMLElement | null;
        if (target) {
          const tag = target.tagName;
          const isEditingField =
            tag === 'INPUT' ||
            tag === 'TEXTAREA' ||
            tag === 'SELECT' ||
            target.isContentEditable;
          // Allow typing in manual mode or adjusting focused range slider
          if (isEditingField) {
            const isRange = target instanceof HTMLInputElement && target.type === 'range';
            if (isRange || tour.status !== 'playing') {
              return;
            }
          }
          // Avoid double-triggering Space when a button has focus
          if (tag === 'BUTTON' && (e.code === 'Space' || e.key === ' ')) {
            return;
          }
        }

        if (e.code === 'Space' || e.key === ' ') {
          e.preventDefault();
          tour.playOrPause();
          return;
        }

        if (e.code === 'KeyR' || e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          tour.replayStep();
          return;
        }

        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          const isLeft = e.key === 'ArrowLeft';
          const goNext = isRtl ? isLeft : !isLeft;
          if (e.shiftKey) {
            if (goNext) {
              tour.nextChapter();
            } else {
              tour.prevChapter();
            }
          } else if (goNext) {
            tour.nextStep();
          } else {
            tour.prevStep();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [
      isBanksTourEnabled,
      isRtl,
      tour,
    ]);

    const headerTitleMap = useMemo<Record<DemoScreenId, { title: string; subtitle: string }>>(
      () => ({
        home: {
          title: workspaceName,
          subtitle: workspaceSubtitle,
        },
        tasks: {
          title: t.demo.screens.tasksTitle,
          subtitle: workspaceName,
        },
        'task-details': {
          title: t.demo.screens.taskDetailsTitle,
          subtitle: activeDetailTask?.refCode || '',
        },
        'create-task': {
          title: t.demo.screens.createTaskTitle,
          subtitle: workspaceName,
        },
        'my-task': {
          title: t.demo.screens.myTaskTitle,
          subtitle: activeMyTask?.refCode || '',
        },
        'team-chat': {
          title: t.demo.screens.teamChatTitle,
          subtitle: workspaceName,
        },
        performance: {
          title: t.demo.screens.performanceTitle,
          subtitle: workspaceName,
        },
      }),
      [
        activeDetailTask?.refCode,
        activeMyTask?.refCode,
        workspaceName,
        workspaceSubtitle,
        t.demo.screens,
      ]
    );

    const screenBody = (
      <Suspense fallback={<ScreenLoadingFallback />}>
        {currentScreen === 'home' && (
          <HomeScreen
            industry={industry}
            tasks={tasks}
            onNavigate={navigateTo}
            onOpenTask={handleOpenTask}
            onOpenCreateTask={handleOpenCreate}
            onShowToast={handleSimpleToast}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    period: tourUiSync.homePeriod,
                    showInviteModal: tourUiSync.showInviteModal,
                    inviteRole: tourUiSync.inviteRole,
                    inviteEmail: tourUiSync.inviteEmail,
                  }
                : undefined
            }
          />
        )}
        {currentScreen === 'tasks' && (
          <TasksScreen
            industry={industry}
            tasks={tasks}
            teamMap={teamMap}
            activeGroupId={activeGroupId}
            activeStatus={activeStatus}
            onGroupChange={setActiveGroupId}
            onStatusChange={setActiveStatus}
            onOpenTask={handleOpenTask}
            onOpenCreateTask={handleOpenCreate}
            onNavigate={navigateTo}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    viewMode: tourUiSync.tasksViewMode,
                  }
                : undefined
            }
          />
        )}
        {currentScreen === 'task-details' && activeDetailTask && (
          <TaskDetailScreen
            industry={industry}
            task={activeDetailTask}
            teamMap={teamMap}
            onToggleStep={handleToggleStep}
            onAddComment={handleAddNoteOrComment}
            onAddAttachment={handleAddAttachment}
            onToggleReminder={handleToggleReminder}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
            onGoToExecution={handleGoToExecution}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    commentText: tourUiSync.detailCommentText,
                  }
                : undefined
            }
          />
        )}
        {currentScreen === 'create-task' && (
          <CreateTaskScreen
            industry={industry}
            initialDraft={createDraft}
            onCreateTask={handleCreateTask}
            onShowToast={handleSimpleToast}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    ...tourUiSync.createForm,
                  }
                : undefined
            }
          />
        )}
        {currentScreen === 'my-task' && activeMyTask && (
          <MyTaskScreen
            industry={industry}
            tasks={tasks}
            activeTask={activeMyTask}
            onSelectTask={setMyTaskId}
            onToggleStep={handleToggleStep}
            onAddNote={handleAddNoteOrComment}
            onCompleteTask={handleCompleteTask}
            onNavigate={navigateTo}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    noteInput: tourUiSync.myTaskNoteInput,
                  }
                : undefined
            }
          />
        )}
        {currentScreen === 'team-chat' && (
          <TeamChatScreen
            industry={industry}
            messages={messages}
            tasks={tasks}
            teamMap={teamMap}
            isColleagueTyping={isColleagueTyping}
            onSendMessage={handleSendChatMessage}
            onOpenTask={handleOpenTask}
            onOpenCreateTask={handleOpenCreate}
            onBack={handleBack}
            onShowToast={handleSimpleToast}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    input: tourUiSync.chatInput,
                    showSecureBanner: tourUiSync.chatShowSecureBanner,
                    showSendSheet: tourUiSync.chatShowSendSheet,
                    showInfoView: tourUiSync.chatShowInfoView,
                  }
                : undefined
            }
          />
        )}
        {currentScreen === 'performance' && (
          <PerformanceScreen
            industry={industry}
            tasks={tasks}
            onNavigate={navigateTo}
            onShowToast={handleSimpleToast}
            tourSync={
              tourUiSync
                ? {
                    epoch: tourUiSync.epoch,
                    period: tourUiSync.perfPeriod,
                  }
                : undefined
            }
          />
        )}
      </Suspense>
    );

    return (
      <MotionConfig reducedMotion={isLiteMode ? 'always' : 'user'}>
        {/* Guided "Try it yourself" Bar with 3 Numbered Steps */}
        {!urlOptions.recording && (
          <div
            className="hero-enter viaara-card mx-auto mt-8 max-w-4xl px-4 py-3.5 sm:px-5"
            style={{ animationDelay: isLiteMode ? '0ms' : '180ms' }}
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <span
                className={`text-[13px] font-semibold text-primary shrink-0 ${
                  lang === 'en' ? 'uppercase tracking-wider' : ''
                }`}
              >
                {t.industryPage.tryItYourself}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {industry.trySteps.map((step, idx) => {
                  const targetScreen: DemoScreenId =
                    idx === 0 ? 'task-details' : idx === 1 ? 'my-task' : 'performance';
                  const isDone =
                    idx === 0
                      ? guidedProgress.openedTask
                      : idx === 1
                        ? guidedProgress.tickedStep
                        : guidedProgress.checkedReports;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => navigateTo(targetScreen)}
                      className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3.5 py-2 text-[13px] font-medium text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
                    >
                      <span
                        style={!isDone && !minimalMotion ? { animationDelay: `${550 + idx * 240}ms` } : undefined}
                        className={`size-5 rounded-full text-[13px] font-bold flex items-center justify-center shrink-0 tabular-nums transition-colors duration-150 ${
                          isDone
                            ? 'bg-primary text-primary-foreground'
                            : `${minimalMotion ? '' : 'badge-pulse-once '}bg-[var(--step-dot-bg)] text-[var(--step-dot-fg)]`
                        }`}
                      >
                        {isDone ? <Check className="size-3.5 stroke-[2.5] check-pop" /> : idx + 1}
                      </span>
                      <span>{pickText(step)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main Split Layout: Desktop >=1024px (45%/55% max-w-[1200px]), Tablet 768-1023px (2 cols), Mobile <768px (Phone -> Controls -> Active Card -> 6 Chips) */}
        <div className={urlOptions.recording ? 'mt-2 min-w-0' : 'mt-8 min-w-0'}>
          <div
            className={
              urlOptions.verticalLayout
                ? 'mx-auto w-full max-w-[1200px] flex flex-col items-center gap-6'
                : isBanksTourEnabled
                  ? 'mx-auto w-full max-w-[1200px] flex flex-col items-center gap-6 md:grid md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] md:items-start md:gap-6 lg:gap-12 xl:gap-16'
                  : 'mx-auto w-full max-w-[1200px] flex flex-col items-center gap-8 min-[1025px]:grid min-[1025px]:grid-cols-[auto_minmax(0,520px)] min-[1025px]:items-center min-[1025px]:justify-center min-[1025px]:gap-12 xl:gap-16'
            }
          >
            {/* Phone Column: Top on Mobile (<768px), End Column & Sticky on Tablet/Desktop (RTL: Left, LTR: Right) */}
            <div
              className={`hero-enter w-full min-w-0 flex flex-col items-center gap-3 ${
                urlOptions.verticalLayout
                  ? 'order-1'
                  : isBanksTourEnabled
                    ? 'order-1 md:order-2 md:sticky md:top-6'
                    : 'order-2 min-[1025px]:order-1 min-[1025px]:w-auto'
              }`}
              style={{ animationDelay: isLiteMode ? '0ms' : '460ms' }}
            >
              <DeviceFrame
                currentTime="9:41"
                onSwipeNext={handleNextStep}
                onSwipePrev={handlePrevStep}
                isFocusMode={isFullscreen}
                toast={toast}
                phoneContainerRef={phoneContainerRef}
                onUserInteract={isBanksTourEnabled ? tour.handleUserPhoneInteraction : undefined}
                overlay={isBanksTourEnabled ? <TourCursor {...tour.cursor} /> : undefined}
                header={
                  currentScreen === 'team-chat' ? undefined : (
                    <DemoHeader
                      screen={currentScreen}
                      title={headerTitleMap[currentScreen].title}
                      subtitle={headerTitleMap[currentScreen].subtitle}
                      onBack={handleBack}
                      onRefresh={() => showToast(t.demo.toasts.workspaceSynced)}
                      onEdit={handleGoToExecution}
                      industry={industry}
                      currentUser={currentUser}
                      notifications={notifications}
                      onNotificationClick={(n) => {
                        setNotifications((prev) =>
                          prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
                        );
                        handleOpenTask(n.taskId);
                      }}
                      onMarkAllRead={() => {
                        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                        showToast(t.demo.toasts.allMarkedRead);
                      }}
                      tourSync={
                        tourUiSync
                          ? {
                              epoch: tourUiSync.epoch,
                              showNotifs: tourUiSync.showNotifsDropdown,
                            }
                          : undefined
                      }
                    />
                  )
                }
                bottomNav={
                  <DemoBottomNav
                    activeScreen={currentScreen}
                    onSelect={navigateTo}
                    unreadChatCount={unreadChatCount}
                  />
                }
              >
                <div
                  className={`flex-1 min-h-0 flex flex-col overflow-hidden ${
                    minimalMotion ? '' : 'transition-opacity duration-150 ease-out'
                  }`}
                  style={{ opacity: isRestoreFading ? 0.48 : 1 }}
                >
                  {minimalMotion ? (
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${industry.slug}-${currentScreen}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="flex-1 min-h-0 flex flex-col overflow-hidden"
                      >
                        {screenBody}
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <AnimatePresence mode="wait" custom={tabDirection} initial={false}>
                      <motion.div
                        key={`${industry.slug}-${currentScreen}`}
                        custom={tabDirection}
                        variants={{
                          enter: (d: 1 | -1) => ({ opacity: 0, x: (isRtl ? -1 : 1) * d * 12 }),
                          center: { opacity: 1, x: 0 },
                          exit: (d: 1 | -1) => ({ opacity: 0, x: (isRtl ? 1 : -1) * d * 12 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="flex-1 min-h-0 flex flex-col overflow-hidden"
                      >
                        {screenBody}
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              </DeviceFrame>

              {/* Single Compact Tour Controls Bar (hidden when ?clean=1 or ?record=1) */}
              {isBanksTourEnabled && !urlOptions.recording && !urlOptions.clean && (
                <TourControlsBar
                  speed={tour.speed}
                  isMuted={tour.isMuted}
                  volume={tour.volume}
                  isLoopEnabled={tour.isLoopEnabled}
                  afterJumpBehavior={tour.afterJumpBehavior}
                  activeCard={tour.activeCard}
                  elapsedMs={tour.elapsedMs}
                  totalDurationMs={tour.totalDurationMs}
                  isExpandedPhone={isFullscreen}
                  onSpeedChange={tour.setSpeed}
                  onToggleMute={tour.toggleMute}
                  onVolumeChange={tour.setVolume}
                  onToggleLoop={tour.toggleLoop}
                  onAfterJumpBehaviorChange={tour.setAfterJumpBehavior}
                />
              )}

              {/* Utility Buttons + Non-Tour Caption Fallback */}
              {!urlOptions.recording && (
                <>
                  {!isBanksTourEnabled && (
                    <div className="viaara-card w-full max-w-[380px] px-4 py-3.5 text-center">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          aria-label={t.industryPage.prevScreenAria}
                          className="size-11 rounded-[var(--radius-md)] border border-[var(--border)] flex items-center justify-center text-muted-foreground hover:text-primary hover:border-[var(--border-accent)] transition-colors duration-150 cursor-pointer shrink-0"
                        >
                          {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
                        </button>

                        {minimalMotion ? (
                          <div key={`${industry.slug}-${activeTab.id}`} className="min-w-0 flex-1">
                            <p className="text-[14px] font-bold text-foreground">
                              <span className="text-primary tabular-nums">{activeTab.num}</span>{' '}
                              <span className="text-muted-foreground" aria-hidden="true">
                                ·
                              </span>{' '}
                              {pickText(activeTab.title)}
                            </p>
                            <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">
                              {pickText(activeTab.description)}
                            </p>
                          </div>
                        ) : (
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                              key={`${industry.slug}-${activeTab.id}`}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="min-w-0 flex-1"
                            >
                              <p className="text-[14px] font-bold text-foreground">
                                <span className="text-primary tabular-nums">{activeTab.num}</span>{' '}
                                <span className="text-muted-foreground" aria-hidden="true">
                                  ·
                                </span>{' '}
                                {pickText(activeTab.title)}
                              </p>
                              <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">
                                {pickText(activeTab.description)}
                              </p>
                            </motion.div>
                          </AnimatePresence>
                        )}

                        <button
                          type="button"
                          onClick={handleNextStep}
                          aria-label={t.industryPage.nextScreenAria}
                          className="size-11 rounded-[var(--radius-md)] border border-[var(--border)] flex items-center justify-center text-muted-foreground hover:text-primary hover:border-[var(--border-accent)] transition-colors duration-150 cursor-pointer shrink-0"
                        >
                          {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Two Equal Aligned Secondary Utility Buttons (Expand Phone & Reset Data) */}
                  <div
                    className={`grid grid-cols-2 gap-2.5 w-full ${
                      isFullscreen ? 'max-w-[408px]' : 'max-w-[380px]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setIsFullscreen((v) => !v)}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                    >
                      {isFullscreen ? (
                        <>
                          <Minimize2 className="size-4 shrink-0" />
                          <span className="truncate">{t.industryPage.compactPhone}</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="size-4 shrink-0" />
                          <span className="truncate">{t.industryPage.expandPhone}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                    >
                      <RotateCcw className="size-4 shrink-0" />
                      <span className="truncate">{t.industryPage.resetDemo}</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Chapters / Narration Column: Below Controls on Mobile, Start Column on Tablet/Desktop (RTL: Right, LTR: Left) */}
            <div
              className={`w-full min-w-0 text-start ${
                urlOptions.verticalLayout
                  ? 'order-2 max-w-[540px]'
                  : isBanksTourEnabled
                    ? 'order-2 md:order-1'
                    : 'order-1 min-[1025px]:order-2'
              }`}
            >
              {isBanksTourEnabled ? (
                (() => {
                  const cardCopy = CARD_NAV_LABELS[lang] || CARD_NAV_LABELS.en;
                  const showPerCardControls = !urlOptions.recording;
                  const isPlayingNow = tour.status === 'playing';

                  const renderTourCard = (
                    tab: (typeof industry.tabs)[number],
                    tabIdx: number,
                    mobileSingleView: boolean
                  ) => {
                    const Icon = TAB_ICONS[tab.icon];
                    const cardNum = tabIdx + 1;
                    const isTourActiveCard = tour.activeCard === cardNum;
                    const chapterMeta = tour.chaptersMeta.find((c) => c.card === cardNum);
                    const chapterStartIdx = chapterMeta?.startIndex ?? 0;
                    const totalChapterSteps = chapterMeta?.stepCount ?? 1;
                    const currentActionInCard =
                      isTourActiveCard && tour.currentStep.card === cardNum
                        ? tour.currentStep.action
                        : 1;
                    const activeStepIdx = Math.max(
                      0,
                      Math.min(totalChapterSteps - 1, currentActionInCard - 1)
                    );
                    const isContinuousBar = totalChapterSteps > 12;

                    const narrationText = isTourActiveCard
                      ? tour.activeNarrationText[lang] ||
                        tour.activeNarrationText.en ||
                        pickText(tab.description)
                      : pickText(tab.description);

                    return (
                      <div
                        key={`${mobileSingleView ? 'mobile' : 'desk'}-${tab.id}`}
                        role={mobileSingleView ? 'region' : 'tab'}
                        tabIndex={0}
                        aria-selected={mobileSingleView ? undefined : isTourActiveCard}
                        aria-label={mobileSingleView ? pickText(tab.title) : undefined}
                        data-tour-card={cardNum}
                        onClick={() => {
                          if (!isTourActiveCard) {
                            tour.jumpToChapter(cardNum);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.target !== e.currentTarget) return;
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            tour.jumpToChapter(cardNum);
                          }
                        }}
                        onTouchStart={(e) => {
                          if (!showPerCardControls || !isTourActiveCard || e.touches.length !== 1) {
                            return;
                          }
                          const touch = e.touches[0];
                          cardSwipeStartRef.current = {
                            x: touch.clientX,
                            y: touch.clientY,
                            time: Date.now(),
                            cardNum,
                          };
                        }}
                        onTouchEnd={(e) => {
                          const start = cardSwipeStartRef.current;
                          cardSwipeStartRef.current = null;
                          if (!start || start.cardNum !== cardNum || e.changedTouches.length === 0) {
                            return;
                          }
                          const touch = e.changedTouches[0];
                          const dx = touch.clientX - start.x;
                          const dy = touch.clientY - start.y;
                          const elapsed = Date.now() - start.time;
                          if (
                            Math.abs(dx) >= 42 &&
                            Math.abs(dx) > Math.abs(dy) * 1.4 &&
                            elapsed < 600
                          ) {
                            e.stopPropagation();
                            const goNext = isRtl ? dx > 0 : dx < 0;
                            if (goNext) {
                              tour.nextStep();
                            } else {
                              tour.prevStep();
                            }
                          }
                        }}
                        style={
                          mobileSingleView
                            ? undefined
                            : { animationDelay: isLiteMode ? '0ms' : `${180 + tabIdx * 35}ms` }
                        }
                        className={`${
                          mobileSingleView ? '' : 'hero-enter '
                        }relative w-full text-start rounded-[var(--radius-lg)] border p-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--ring)] ${
                          isTourActiveCard
                            ? 'bg-card border-[var(--border-accent)] shadow-[var(--shadow-card)] cursor-default'
                            : 'bg-card/45 border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] cursor-pointer'
                        }`}
                      >
                        {/* Header Row (Icon + Localized Number + Title + Dedicated Live Dot Slot) */}
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`size-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                              isTourActiveCard
                                ? 'bg-primary text-primary-foreground border-transparent'
                                : 'bg-[var(--surface-hover)] border-[var(--border)] text-primary'
                            }`}
                          >
                            <Icon className="size-5 stroke-[1.75]" />
                          </span>

                          <div className="min-w-0 flex-1 flex items-center gap-2">
                            <span className="shrink-0 text-[13px] font-bold tabular-nums text-primary">
                              {formatTwoDigitsLocale(cardNum, lang)}
                            </span>
                            <span className="min-w-0 flex-1 text-[15px] font-bold text-foreground leading-snug truncate">
                              {pickText(tab.title)}
                            </span>
                          </div>

                          {isTourActiveCard && (
                            <span
                              className={`ms-auto shrink-0 flex items-center justify-center ps-1`}
                              aria-hidden="true"
                            >
                              <span
                                className={`size-2 rounded-full ${
                                  isPlayingNow ? 'bg-primary tour-live-dot' : 'bg-amber-500'
                                }`}
                              />
                            </span>
                          )}
                        </div>

                        {/* Inactive State: Compact Auto-Height 2-line Clamped Description */}
                        {!isTourActiveCard && (
                          <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground line-clamp-2">
                            {pickText(tab.description)}
                          </p>
                        )}

                        {/* Active State ONLY: Smoothly Animated Height Expansion (220ms) */}
                        <AnimatePresence initial={false}>
                          {isTourActiveCard && (
                            <motion.div
                              key={`expanded-${tab.id}`}
                              initial={minimalMotion ? false : { height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={minimalMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              transition={{
                                duration: minimalMotion ? 0 : 0.22,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 space-y-3">
                                {/* Fixed 3-Line Reserve inside Active Card ONLY so sentence changes never jump list */}
                                <div className="min-h-[4.35rem]">
                                  <AnimatePresence mode="wait" initial={false}>
                                    <motion.p
                                      key={`narr-${cardNum}-${tour.currentStep.id}-${narrationText.slice(0, 28)}`}
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      exit={{ opacity: 0 }}
                                      transition={{
                                        duration: minimalMotion ? 0.08 : 0.18,
                                        ease: 'easeOut',
                                      }}
                                      className="text-[14px] leading-relaxed font-medium text-foreground"
                                    >
                                      {narrationText}
                                    </motion.p>
                                  </AnimatePresence>
                                </div>

                                {/* Single-Row Full-Width Segmented Progress Bar (NEVER wraps) */}
                                {showPerCardControls ? (
                                  <div
                                    className="relative w-full"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {dotTooltip?.card === cardNum && (
                                      <div
                                        role="tooltip"
                                        className="pointer-events-none absolute bottom-full start-0 z-30 mb-1.5 max-w-[280px] rounded-[var(--radius-sm)] border border-[var(--border-accent)] bg-card px-2.5 py-1.5 text-[11px] leading-snug text-foreground shadow-[var(--shadow-card)]"
                                      >
                                        <span className="font-bold text-primary tabular-nums">
                                          <bdi dir="ltr">
                                            {formatNumberLocale(dotTooltip.action, lang)}/
                                            {formatNumberLocale(dotTooltip.total, lang)}
                                          </bdi>
                                        </span>{' '}
                                        <span className="text-muted-foreground">·</span>{' '}
                                        <span>{dotTooltip.preview}</span>
                                      </div>
                                    )}

                                    <div
                                      role="group"
                                      aria-label={`${pickText(tab.title)} ${formatNumberLocale(currentActionInCard, lang)} / ${formatNumberLocale(totalChapterSteps, lang)}`}
                                      className={`flex flex-nowrap items-center w-full ${
                                        isContinuousBar ? 'gap-0' : 'gap-[2px]'
                                      }`}
                                    >
                                      {Array.from({ length: totalChapterSteps }).map((_, segIdx) => {
                                        const isCurrent = segIdx === activeStepIdx;
                                        const isPassed = segIdx < activeStepIdx;
                                        const segStepIdx = chapterStartIdx + segIdx;
                                        const segStep = TOUR_SCRIPT[segStepIdx];
                                        const rawSentence =
                                          segStep?.text[lang] || segStep?.text.en || '';
                                        const previewText =
                                          rawSentence.length > 54
                                            ? `${rawSentence.slice(0, 52).trimEnd()}…`
                                            : rawSentence;
                                        const isFirst = segIdx === 0;
                                        const isLast = segIdx === totalChapterSteps - 1;

                                        return (
                                          <button
                                            key={segIdx}
                                            type="button"
                                            aria-label={`${cardCopy.stepTooltipPrefix} ${segIdx + 1}: ${previewText}`}
                                            title={`${cardCopy.stepTooltipPrefix} ${formatNumberLocale(segIdx + 1, lang)} / ${formatNumberLocale(totalChapterSteps, lang)}`}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (dotLongPressFiredRef.current) {
                                                dotLongPressFiredRef.current = false;
                                                return;
                                              }
                                              setDotTooltip(null);
                                              tour.jumpToStep(segStepIdx);
                                            }}
                                            onMouseEnter={() => {
                                              setDotTooltip({
                                                card: cardNum,
                                                action: segIdx + 1,
                                                total: totalChapterSteps,
                                                preview: previewText,
                                              });
                                            }}
                                            onMouseLeave={() => {
                                              setDotTooltip((prev) =>
                                                prev?.card === cardNum && prev?.action === segIdx + 1
                                                  ? null
                                                  : prev
                                              );
                                            }}
                                            onFocus={() => {
                                              setDotTooltip({
                                                card: cardNum,
                                                action: segIdx + 1,
                                                total: totalChapterSteps,
                                                preview: previewText,
                                              });
                                            }}
                                            onBlur={() => {
                                              setDotTooltip((prev) =>
                                                prev?.card === cardNum && prev?.action === segIdx + 1
                                                  ? null
                                                  : prev
                                              );
                                            }}
                                            onPointerDown={(e) => {
                                              if (e.pointerType === 'mouse') return;
                                              dotLongPressFiredRef.current = false;
                                              if (dotLongPressTimerRef.current) {
                                                window.clearTimeout(dotLongPressTimerRef.current);
                                              }
                                              dotLongPressTimerRef.current = window.setTimeout(() => {
                                                dotLongPressFiredRef.current = true;
                                                setDotTooltip({
                                                  card: cardNum,
                                                  action: segIdx + 1,
                                                  total: totalChapterSteps,
                                                  preview: previewText,
                                                });
                                              }, 360);
                                            }}
                                            onPointerUp={() => {
                                              if (dotLongPressTimerRef.current) {
                                                window.clearTimeout(dotLongPressTimerRef.current);
                                                dotLongPressTimerRef.current = null;
                                              }
                                            }}
                                            onPointerCancel={() => {
                                              if (dotLongPressTimerRef.current) {
                                                window.clearTimeout(dotLongPressTimerRef.current);
                                                dotLongPressTimerRef.current = null;
                                              }
                                            }}
                                            className="group flex-1 min-w-0 h-6 flex items-center cursor-pointer focus-visible:outline-none"
                                          >
                                            <span
                                              className={`block w-full transition-colors duration-150 ${
                                                isCurrent
                                                  ? 'relative z-10 h-1.5 rounded-full bg-primary'
                                                  : `h-1 ${
                                                      isContinuousBar
                                                        ? `${isFirst ? 'rounded-s-full' : ''} ${
                                                            isLast ? 'rounded-e-full' : ''
                                                          }`
                                                        : 'rounded-full'
                                                    } ${
                                                      isPassed
                                                        ? 'bg-primary/75 group-hover:bg-primary'
                                                        : 'bg-[var(--border-hover)] group-hover:bg-primary/45'
                                                    }`
                                              }`}
                                            />
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ) : (
                                  <div
                                    aria-hidden="true"
                                    className="w-full h-1 rounded-full bg-[var(--border)] overflow-hidden"
                                  >
                                    <div
                                      className="h-full rounded-full bg-primary transition-all duration-200"
                                      style={{
                                        width: `${Math.round(
                                          ((activeStepIdx + 1) / Math.max(1, totalChapterSteps)) *
                                            100
                                        )}%`,
                                      }}
                                    />
                                  </div>
                                )}

                                {/* Tidy Single-Row Controls: Replay, Prev, Play/Pause (Primary), Next + Step Counter */}
                                {showPerCardControls && (
                                  <div
                                    data-tour-card-controls="true"
                                    onClick={(e) => e.stopPropagation()}
                                    className="flex items-center justify-between gap-2 pt-0.5"
                                  >
                                    <div className="flex items-center gap-2 shrink-0">
                                      <button
                                        type="button"
                                        aria-label={cardCopy.replayStep}
                                        title={cardCopy.replayStep}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          tour.replayStep();
                                        }}
                                        className="size-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                                      >
                                        <RotateCcw className="size-4" />
                                      </button>

                                      <button
                                        type="button"
                                        aria-label={cardCopy.prevStep}
                                        title={cardCopy.prevStep}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          tour.prevStep();
                                        }}
                                        className="size-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                                      >
                                        {isRtl ? (
                                          <ChevronRight className="size-4" />
                                        ) : (
                                          <ChevronLeft className="size-4" />
                                        )}
                                      </button>

                                      <button
                                        type="button"
                                        aria-label={isPlayingNow ? cardCopy.pause : cardCopy.play}
                                        title={isPlayingNow ? cardCopy.pause : cardCopy.play}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          tour.playOrPause();
                                        }}
                                        className="h-10 min-w-[46px] px-3 rounded-[var(--radius-sm)] bg-primary text-primary-foreground flex items-center justify-center hover:brightness-110 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                                      >
                                        {isPlayingNow ? (
                                          <Pause className="size-4" />
                                        ) : (
                                          <Play className="size-4 fill-current" />
                                        )}
                                      </button>

                                      <button
                                        type="button"
                                        aria-label={cardCopy.nextStep}
                                        title={cardCopy.nextStep}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          tour.nextStep();
                                        }}
                                        className="size-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                                      >
                                        {isRtl ? (
                                          <ChevronLeft className="size-4" />
                                        ) : (
                                          <ChevronRight className="size-4" />
                                        )}
                                      </button>
                                    </div>

                                    <bdi
                                      dir="ltr"
                                      className="shrink-0 whitespace-nowrap font-mono tabular-nums text-[13px] font-semibold text-muted-foreground"
                                    >
                                      {formatNumberLocale(currentActionInCard, lang)} /{' '}
                                      {formatNumberLocale(totalChapterSteps, lang)}
                                    </bdi>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  };

                  const activeIdx = Math.max(0, Math.min(industry.tabs.length - 1, tour.activeCard - 1));
                  const activeTourTab = industry.tabs[activeIdx];
                  const otherTabs = industry.tabs
                    .map((tItem, idx) => ({ tab: tItem, cardNum: idx + 1 }))
                    .filter((item) => item.cardNum !== tour.activeCard);

                  return (
                    <>
                      {/* Desktop & Tablet (>=768px): All 7 cards (only active card expanded) */}
                      <div
                        role="tablist"
                        aria-label={t.industryPage.sevenScreensAria}
                        className={
                          urlOptions.verticalLayout
                            ? 'flex flex-col gap-3'
                            : 'hidden md:flex md:flex-col gap-3'
                        }
                      >
                        {industry.tabs.map((tab, tabIdx) => renderTourCard(tab, tabIdx, false))}
                      </div>

                      {/* Mobile (<768px): Active Card Only + Horizontal Chips for Other 6 Chapters */}
                      {!urlOptions.verticalLayout && activeTourTab && (
                        <div className="w-full max-w-full min-w-0 flex flex-col gap-3 md:hidden">
                          {renderTourCard(activeTourTab, activeIdx, true)}

                          {!urlOptions.recording && (
                            <div
                              role="tablist"
                              aria-label={t.industryPage.sevenScreensAria}
                              className="w-full max-w-full min-w-0 flex items-center gap-2 overflow-x-auto touch-scroll-x no-scrollbar pb-1"
                            >
                              {otherTabs.map(({ tab: cTab, cardNum: cNum }) => (
                                <button
                                  key={cTab.id}
                                  type="button"
                                  role="tab"
                                  aria-selected={false}
                                  onClick={() => tour.jumpToChapter(cNum)}
                                  className="shrink-0 min-h-[40px] inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3 py-2 text-[13px] font-semibold text-foreground hover:border-[var(--border-accent)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
                                >
                                  <span className="text-[12px] font-bold tabular-nums text-primary">
                                    {formatTwoDigitsLocale(cNum, lang)}
                                  </span>
                                  <span className="whitespace-nowrap">{pickText(cTab.title)}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  );
                })()
              ) : (
                /* Non-Banks Industry Tabs */
                <div
                  ref={tabListRef}
                  role="tablist"
                  aria-label={t.industryPage.sevenScreensAria}
                  className={
                    urlOptions.verticalLayout
                      ? 'flex flex-col gap-2.5'
                      : 'flex gap-3 overflow-x-auto touch-scroll-x no-scrollbar pb-2 min-[1025px]:flex-col min-[1025px]:overflow-visible min-[1025px]:pb-0'
                  }
                >
                  {industry.tabs.map((tab, tabIdx) => {
                    const Icon = TAB_ICONS[tab.icon];
                    const cardNum = tabIdx + 1;
                    const isSelected = currentScreen === tab.id;

                    return (
                      <div
                        key={tab.id}
                        role="tab"
                        tabIndex={0}
                        aria-selected={isSelected}
                        data-tour-card={cardNum}
                        onClick={() => navigateTo(tab.id)}
                        onKeyDown={(e) => {
                          if (e.target !== e.currentTarget) return;
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            navigateTo(tab.id);
                          }
                        }}
                        style={{ animationDelay: isLiteMode ? '0ms' : `${200 + tabIdx * 40}ms` }}
                        className={`hero-enter relative text-start rounded-[var(--radius-lg)] border p-4 transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1 cursor-pointer flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-primary ${
                          urlOptions.verticalLayout
                            ? 'w-full min-h-[44px]'
                            : 'shrink-0 w-[308px] sm:w-[328px] min-[1025px]:w-full min-h-[44px]'
                        } ${
                          isSelected
                            ? minimalMotion
                              ? 'bg-card border-[var(--border-accent)]'
                              : 'bg-card border-[var(--border-accent)] min-[1025px]:bg-transparent min-[1025px]:border-transparent'
                            : 'bg-transparent border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]'
                        }`}
                      >
                        {isSelected && !minimalMotion && (
                          <motion.span
                            layoutId={`active-feature-tab-${industry.slug}`}
                            aria-hidden="true"
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className={`${
                              urlOptions.verticalLayout ? 'block' : 'hidden min-[1025px]:block'
                            } absolute inset-0 rounded-[var(--radius-lg)] bg-card border border-[var(--border-accent)] shadow-[var(--shadow-card)] pointer-events-none`}
                          />
                        )}

                        <span
                          className={`relative z-10 size-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                            isSelected
                              ? 'bg-primary text-primary-foreground border-transparent'
                              : 'bg-[var(--surface-hover)] border-[var(--border)] text-primary'
                          }`}
                        >
                          <Icon className="size-5 stroke-[1.75]" />
                        </span>

                        <span className="relative z-10 min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="text-[13px] font-bold tabular-nums text-primary">
                              {formatTwoDigitsLocale(cardNum, lang)}
                            </span>
                            <span className="text-[15px] font-bold text-foreground leading-snug truncate">
                              {pickText(tab.title)}
                            </span>
                          </span>
                          <span className="mt-1 block text-[14px] leading-relaxed text-muted-foreground">
                            {pickText(tab.description)}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Debug Coverage Report (?coverage=1 only) */}
        {isBanksTourEnabled && urlOptions.coverage && tour.coverageReport && (
          <TourCoverageReport
            rows={tour.coverageReport.rows}
            exercisedCount={tour.coverageReport.exercisedCount}
            totalCount={tour.coverageReport.totalCount}
            percent={tour.coverageReport.percent}
            status={tour.status}
            currentStepId={tour.currentStep.id}
          />
        )}
      </MotionConfig>
    );
  }
);

export default InteractiveDemoWorkspace;
