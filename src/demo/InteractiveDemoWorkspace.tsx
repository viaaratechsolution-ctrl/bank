import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatTemplate } from '../i18n/loadLocale';
import { formatCurrentClockTime } from '../utils/dates';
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
import { TourUrlOptions } from './tour/tourTypes';
import { parseTourUrlOptions } from './tour/tourUrlParams';
import { useBanksTour } from './tour/useBanksTour';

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
          actionLabel ? 4500 : 2800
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
    }, [industry]);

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

    const buildSeeded805Task = useCallback(
      (firstStepDone: boolean): RuntimeTask => {
        const assigneeId = industry.team[2]?.id || industry.team[0]?.id || 'bnk-3';
        const assignedById = industry.team[0]?.id || 'bnk-1';
        return {
          id: 'bnk-t805-tour',
          title: {
            ar: 'مراجعة ملف قرض عقاري #805 — الشيخ زايد',
            en: 'Mortgage Loan File Review #805 — Sheikh Zayed',
            fr: 'Révision dossier crédit #805 — Sheikh Zayed',
            es: 'Revisión crédito hipotecario #805 — Sheikh Zayed',
          },
          description: {
            ar: 'التحقق من خطابات الدخل والتقييم العقاري وتقرير KYC قبل العرض على لجنة الائتمان.',
            en: 'Verify income letters, property appraisal, and KYC report prior to credit committee sign-off.',
            fr: "Vérifier justificatifs de revenus, expertise et dossier KYC avant l'envoi au comité.",
            es: 'Verificar comprobantes de ingresos, avalúo y reporte KYC antes del comité.',
          },
          groupId: 'sheikh-zayed',
          categoryId: 'loans',
          refCode: 'LON/805',
          unitOrItemCode: 'LON-805',
          entityLabel: {
            ar: 'د. طارق حسنين',
            en: 'Dr. Tarek Hassanein',
            fr: 'Dr Tarek Hassanein',
            es: 'Dr. Tarek Hassanein',
          },
          locationLabel: {
            ar: 'الشيخ زايد · قسم الائتمان',
            en: 'Sheikh Zayed · Credit Desk',
            fr: 'Sheikh Zayed · Service Crédit',
            es: 'Sheikh Zayed · Mesa de Crédito',
          },
          assigneeId,
          assignedById,
          priority: 'high',
          status: firstStepDone ? 'in-progress' : 'pending',
          dueOffsetDays: 0,
          createdOffsetDays: 0,
          steps: [
            {
              id: '805-s1',
              label: {
                ar: 'التحقق من الهوية والمستندات',
                en: 'Verify client ID & documents',
                fr: 'Vérifier identité et pièces',
                es: 'Verificar identidad y documentos',
              },
              done: firstStepDone,
            },
            {
              id: '805-s2',
              label: {
                ar: 'اعتماد المراجعة النهائية',
                en: 'Confirm final review',
                fr: 'Valider la révision finale',
                es: 'Confirmar revisión final',
              },
              done: false,
            },
          ],
          attachments: [],
          notes: [],
          progress: firstStepDone ? 50 : 0,
          hasReminder: false,
          hasAlarm: true,
        };
      },
      [industry.team]
    );

    const prepareChapterState = useCallback(
      (card: number, action = 1) => {
        if (!isBanksTourEnabled) return;
        const baseTasks = hydrateTasks(industry.tasks);
        const baseMessages = hydrateMessages(industry);
        const senderId = industry.team[0]?.id || 'bnk-1';

        if (card === 1) {
          setCurrentScreen('home');
          historyRef.current = [];
          return;
        }

        if (card === 2) {
          setCurrentScreen('tasks');
          historyRef.current = ['home'];
          return;
        }

        if (card === 3) {
          const targetId = industry.tasks[0]?.id || 'bnk-t1';
          setDetailTaskId(targetId);
          setMyTaskId(targetId);
          if (action >= 17) {
            setTasks(
              baseTasks.map((task) =>
                task.id === targetId
                  ? {
                      ...task,
                      status: 'completed',
                      progress: 100,
                      steps: task.steps.map((s) => ({ ...s, done: true })),
                    }
                  : task
              )
            );
            if (action === 17) {
              showToast(
                t.demo.toasts.taskCompletedKpis,
                t.demo.toasts.reportsAction,
                () => navigateTo('performance')
              );
            }
          }
          setCurrentScreen(action === 18 ? 'performance' : 'task-details');
          historyRef.current = ['home', 'tasks'];
          return;
        }

        if (card === 4) {
          if (action <= 1) {
            setCurrentScreen('tasks');
            historyRef.current = ['home'];
            return;
          }
          if (action <= 18) {
            setCurrentScreen('create-task');
            historyRef.current = ['home', 'tasks'];
            return;
          }
          const seeded = buildSeeded805Task(false);
          setTasks([seeded, ...baseTasks]);
          setDetailTaskId(seeded.id);
          setMyTaskId(seeded.id);
          setUnreadChatCount(2);
          setMessages([
            ...baseMessages,
            {
              id: 'msg-seeded-805',
              senderId,
              isSelf: true,
              text: {
                ar: `تمت إضافة مهمة جديدة: ${seeded.title.ar}`,
                en: `New task assigned: ${seeded.title.en}`,
                fr: `Nouvelle tâche assignée : ${seeded.title.fr}`,
                es: `Nueva tarea asignada: ${seeded.title.es}`,
              },
              attachedTaskId: seeded.id,
              time: { ar: '9:42 ص', en: '9:42 AM', fr: '09:42', es: '9:42 AM' },
            },
          ]);
          setCurrentScreen(action === 19 ? 'task-details' : 'tasks');
          historyRef.current = ['home', 'tasks'];
          return;
        }

        if (card === 5) {
          const seeded = buildSeeded805Task(action >= 4);
          setTasks([seeded, ...baseTasks]);
          setDetailTaskId(seeded.id);
          setMyTaskId(action >= 5 ? 'bnk-t3' : seeded.id);
          setUnreadChatCount(2);
          setMessages([
            ...baseMessages,
            {
              id: 'msg-seeded-805',
              senderId,
              isSelf: true,
              text: {
                ar: `تمت إضافة مهمة جديدة: ${seeded.title.ar}`,
                en: `New task assigned: ${seeded.title.en}`,
                fr: `Nouvelle tâche assignée : ${seeded.title.fr}`,
                es: `Nueva tarea asignada: ${seeded.title.es}`,
              },
              attachedTaskId: seeded.id,
              time: { ar: '9:42 ص', en: '9:42 AM', fr: '09:42', es: '9:42 AM' },
            },
          ]);
          if (action <= 1) {
            setCurrentScreen('task-details');
            historyRef.current = ['home', 'tasks'];
          } else {
            setCurrentScreen('my-task');
            historyRef.current = ['home', 'tasks', 'task-details'];
          }
          return;
        }

        if (card === 6) {
          const seeded = buildSeeded805Task(true);
          const updatedBase = baseTasks.map((task) =>
            task.id === 'bnk-t3'
              ? {
                  ...task,
                  status: 'completed' as TaskStatus,
                  progress: 100,
                  steps: task.steps.map((s) => ({ ...s, done: true })),
                }
              : task
          );
          setTasks([seeded, ...updatedBase]);
          setDetailTaskId(seeded.id);
          setMyTaskId('bnk-t3');
          setMessages([
            ...baseMessages,
            {
              id: 'msg-seeded-805',
              senderId,
              isSelf: true,
              text: {
                ar: `تمت إضافة مهمة جديدة: ${seeded.title.ar}`,
                en: `New task assigned: ${seeded.title.en}`,
                fr: `Nouvelle tâche assignée : ${seeded.title.fr}`,
                es: `Nueva tarea asignada: ${seeded.title.es}`,
              },
              attachedTaskId: seeded.id,
              time: { ar: '9:42 ص', en: '9:42 AM', fr: '09:42', es: '9:42 AM' },
            },
          ]);
          if (action <= 1) {
            setUnreadChatCount(2);
            setCurrentScreen('performance');
            historyRef.current = ['home', 'tasks'];
          } else {
            setUnreadChatCount(0);
            setCurrentScreen('team-chat');
            historyRef.current = ['home', 'tasks', 'performance'];
          }
          return;
        }

        if (card === 7) {
          const seeded = buildSeeded805Task(true);
          const updatedBase = baseTasks.map((task) =>
            task.id === 'bnk-t3'
              ? {
                  ...task,
                  status: 'completed' as TaskStatus,
                  progress: 100,
                  steps: task.steps.map((s) => ({ ...s, done: true })),
                }
              : task
          );
          setTasks([seeded, ...updatedBase]);
          setDetailTaskId(seeded.id);
          setMyTaskId('bnk-t3');
          setUnreadChatCount(0);
          if (action <= 1) {
            setCurrentScreen('tasks');
            historyRef.current = ['home'];
          } else {
            setCurrentScreen('performance');
            historyRef.current = ['home', 'tasks'];
          }
        }
      },
      [buildSeeded805Task, industry, isBanksTourEnabled, navigateTo, showToast, t.demo.toasts]
    );

    const tour = useBanksTour({
      enabled: isBanksTourEnabled,
      urlOptions,
      phoneRef: phoneContainerRef,
      lang,
      currentScreen,
      onPrepareChapterState: prepareChapterState,
      onResetDemoSilent: resetDemoSilent,
    });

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
          />
        )}
        {currentScreen === 'create-task' && (
          <CreateTaskScreen
            industry={industry}
            initialDraft={createDraft}
            onCreateTask={handleCreateTask}
            onShowToast={handleSimpleToast}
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
          />
        )}
        {currentScreen === 'performance' && (
          <PerformanceScreen
            industry={industry}
            tasks={tasks}
            onNavigate={navigateTo}
            onShowToast={handleSimpleToast}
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

        {/* Main Split Layout: Vertically centered on Desktop; Vertical stack when ?layout=vertical */}
        <div className={urlOptions.recording ? 'mt-2 min-w-0' : 'mt-10 min-w-0'}>
          <div
            className={
              urlOptions.verticalLayout
                ? 'flex flex-col items-center gap-6'
                : 'flex flex-col items-center gap-8 min-[1025px]:grid min-[1025px]:grid-cols-[auto_minmax(0,520px)] min-[1025px]:items-center min-[1025px]:justify-center min-[1025px]:gap-12 xl:gap-16'
            }
          >
            {/* Column 1: Phone Mockup + Caption & Tour Controls Below Phone */}
            <div
              className={`hero-enter w-full min-w-0 flex flex-col items-center gap-4 ${
                urlOptions.verticalLayout
                  ? 'order-1'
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
              </DeviceFrame>

              {/* Tour Controls Bar (for Banks tour) */}
              {isBanksTourEnabled && !urlOptions.recording && (
                <TourControlsBar
                  status={tour.status}
                  speed={tour.speed}
                  activeCard={tour.activeCard}
                  cardActionIndex={tour.currentStep.action}
                  cardStepCount={tour.activeChapterMeta.stepCount}
                  elapsedMs={tour.elapsedMs}
                  totalDurationMs={tour.totalDurationMs}
                  onPlayPause={tour.playOrPause}
                  onResume={tour.resumeTour}
                  onRestart={tour.restartTour}
                  onPrevChapter={tour.prevChapter}
                  onNextChapter={tour.nextChapter}
                  onSpeedChange={tour.setSpeed}
                />
              )}

              {/* Caption under Phone showing Active Tab Name & Description */}
              {!urlOptions.recording && (
                <>
                  <div className="viaara-card w-full max-w-[368px] px-4 py-3.5 text-center">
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

                  {/* Utility Controls: Reset & Expand */}
                  <div className="flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-4 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
                    >
                      <RotateCcw className="size-4" />
                      <span>{t.industryPage.resetDemo}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsFullscreen((v) => !v)}
                      className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-4 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
                    >
                      {isFullscreen ? (
                        <>
                          <Minimize2 className="size-4" />
                          <span>{t.industryPage.compactPhone}</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="size-4" />
                          <span>{t.industryPage.expandPhone}</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Column 2: 7 Clickable Feature Tabs / Live Narration Cards */}
            <div
              className={`w-full min-w-0 space-y-3 text-start ${
                urlOptions.verticalLayout
                  ? 'order-2 max-w-[540px]'
                  : 'order-1 min-[1025px]:order-2'
              }`}
            >
              <div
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
                  const isTourActiveCard = isBanksTourEnabled && tour.activeCard === cardNum;
                  const isSelected = isBanksTourEnabled
                    ? isTourActiveCard
                    : currentScreen === tab.id;

                  const chapterMeta = isBanksTourEnabled
                    ? tour.chaptersMeta.find((c) => c.card === cardNum)
                    : undefined;
                  const totalChapterSteps = chapterMeta?.stepCount ?? 1;
                  const displayDotCount = Math.min(totalChapterSteps, 16);
                  const currentActionInCard =
                    isTourActiveCard && tour.currentStep.card === cardNum
                      ? tour.currentStep.action
                      : 1;
                  const activeDotIndex =
                    totalChapterSteps <= 16
                      ? Math.max(0, Math.min(displayDotCount - 1, currentActionInCard - 1))
                      : Math.min(
                          displayDotCount - 1,
                          Math.floor(
                            ((currentActionInCard - 1) / Math.max(1, totalChapterSteps - 1)) *
                              (displayDotCount - 1)
                          )
                        );

                  const narrationText = isTourActiveCard
                    ? tour.activeNarrationText[lang] ||
                      tour.activeNarrationText.en ||
                      pickText(tab.description)
                    : pickText(tab.description);

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-tour-card={cardNum}
                      onClick={() => {
                        if (isBanksTourEnabled) {
                          tour.jumpToChapter(cardNum);
                        } else {
                          navigateTo(tab.id);
                        }
                      }}
                      style={{ animationDelay: isLiteMode ? '0ms' : `${200 + tabIdx * 40}ms` }}
                      className={`hero-enter relative text-start rounded-[var(--radius-lg)] border p-4 transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1 cursor-pointer flex items-start gap-3.5 ${
                        urlOptions.verticalLayout
                          ? 'w-full min-h-[44px]'
                          : 'shrink-0 w-[250px] min-[1025px]:w-full min-h-[44px]'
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

                      {minimalMotion ? (
                        <span
                          className={`relative z-10 size-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                            isSelected
                              ? 'bg-primary text-primary-foreground border-transparent'
                              : 'bg-[var(--surface-hover)] border-[var(--border)] text-primary'
                          }`}
                        >
                          <Icon className="size-5 stroke-[1.75]" />
                        </span>
                      ) : (
                        <motion.span
                          animate={{ scale: isSelected ? [1, 1.14, 1] : 1 }}
                          transition={{ duration: 0.24 }}
                          className={`relative z-10 size-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                            isSelected
                              ? 'bg-primary text-primary-foreground border-transparent'
                              : 'bg-[var(--surface-hover)] border-[var(--border)] text-primary'
                          }`}
                        >
                          <Icon className="size-5 stroke-[1.75]" />
                        </motion.span>
                      )}

                      <span className="relative z-10 min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="text-[13px] font-bold tabular-nums text-primary">
                            {tab.num}
                          </span>
                          <span className="text-[15px] font-bold text-foreground leading-snug truncate">
                            {pickText(tab.title)}
                          </span>
                          {isTourActiveCard && (
                            <span
                              className={`ms-auto size-2 rounded-full shrink-0 ${
                                tour.status === 'playing'
                                  ? 'bg-primary tour-live-dot'
                                  : 'bg-amber-500'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </span>

                        {isBanksTourEnabled ? (
                          <span className="mt-1 flex flex-col justify-between min-h-[58px]">
                            <AnimatePresence mode="wait" initial={false}>
                              <motion.span
                                key={
                                  isTourActiveCard
                                    ? `narr-${cardNum}-${tour.currentStep.id}-${narrationText.slice(0, 28)}`
                                    : `default-${cardNum}-${lang}`
                                }
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: minimalMotion ? 0.08 : 0.2, ease: 'easeOut' }}
                                className={`block text-[13px] leading-relaxed ${
                                  isTourActiveCard ? 'text-foreground font-medium' : 'text-muted-foreground'
                                }`}
                              >
                                {narrationText}
                              </motion.span>
                            </AnimatePresence>

                            {/* Fixed-height Progress Dots row (prevents vertical layout jumps) */}
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-2 flex items-center gap-1 transition-opacity duration-200 ${
                                isTourActiveCard ? 'opacity-100' : 'opacity-0'
                              }`}
                            >
                              {Array.from({ length: displayDotCount }).map((_, dotIdx) => {
                                const isCurrent = dotIdx === activeDotIndex;
                                const isPassed = dotIdx < activeDotIndex;
                                return (
                                  <span
                                    key={dotIdx}
                                    className={`rounded-full transition-all duration-200 ${
                                      isCurrent
                                        ? 'w-3 h-1.5 bg-primary'
                                        : isPassed
                                          ? 'size-1.5 bg-primary/55'
                                          : 'size-1.5 bg-[var(--border-hover)]'
                                    }`}
                                  />
                                );
                              })}
                            </span>
                          </span>
                        ) : (
                          <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">
                            {pickText(tab.description)}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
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
