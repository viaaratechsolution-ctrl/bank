import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Copy,
  Eye,
  KeyRound,
  MoreHorizontal,
  Plus,
  Send,
  Shield,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../../components/AnimatedNumber';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatTemplate } from '../../i18n/loadLocale';
import { formatNumberLocale, formatRelativeDue } from '../../utils/dates';
import { useMotionProfile } from '../../utils/motion';
import {
  DemoScreenId,
  IndustryConfig,
  PerformancePeriod,
  RuntimeTask,
} from '../demoTypes';
import { filterTasksByPeriod } from '../demoUtils';

interface HomeScreenProps {
  industry: IndustryConfig;
  tasks: RuntimeTask[];
  onNavigate: (screen: DemoScreenId) => void;
  onOpenTask: (taskId: string) => void;
  onOpenCreateTask: () => void;
  onShowToast: (msg: string) => void;
  tourSync?: {
    epoch: number;
    period: PerformancePeriod;
    showInviteModal: boolean;
    inviteRole: 'viewer' | 'member' | 'manager' | 'admin';
    inviteEmail: string;
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = React.memo(({
  industry,
  tasks,
  onNavigate,
  onOpenTask,
  onOpenCreateTask,
  onShowToast,
  tourSync,
}) => {
  const { lang, t, pickText } = useLanguage();
  const { isLiteMode, prefersReducedMotion } = useMotionProfile();
  const minimalMotion = isLiteMode || prefersReducedMotion;
  const [period, setPeriod] = useState<PerformancePeriod>(tourSync?.period ?? 'all');
  const [showInviteModal, setShowInviteModal] = useState(tourSync?.showInviteModal ?? false);
  const [inviteRole, setInviteRole] = useState<'viewer' | 'member' | 'manager' | 'admin'>(
    tourSync?.inviteRole ?? 'member'
  );
  const [inviteEmail, setInviteEmail] = useState(tourSync?.inviteEmail ?? '');

  useEffect(() => {
    if (tourSync && tourSync.epoch > 0) {
      setPeriod(tourSync.period);
      setShowInviteModal(tourSync.showInviteModal);
      setInviteRole(tourSync.inviteRole);
      setInviteEmail(tourSync.inviteEmail);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSync?.epoch]);

  const h = t.demo.home;

  const periodTasks = useMemo(
    () => filterTasksByPeriod(tasks, period),
    [tasks, period]
  );

  const openCount = periodTasks.filter((task) => task.status !== 'completed').length;
  const overdueCount = periodTasks.filter(
    (task) => task.status === 'overdue' || (task.status !== 'completed' && task.dueOffsetDays < 0)
  ).length;
  const avgProgress =
    periodTasks.length > 0
      ? Math.round(
          periodTasks.reduce(
            (acc, task) => acc + (task.status === 'completed' ? 100 : task.progress),
            0
          ) / periodTasks.length
        )
      : 0;

  const priorityTasks = useMemo(
    () => periodTasks.filter((task) => task.status !== 'completed').slice(0, 3),
    [periodTasks]
  );

  const periods: { id: PerformancePeriod; label: string }[] = [
    { id: 'all', label: t.demo.periods.all },
    { id: 'today', label: t.demo.periods.today },
    { id: 'week', label: t.demo.periods.week },
    { id: 'month', label: t.demo.periods.month },
  ];

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Pinned Period Filter Chips */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3.5 py-2">
        <div className="flex items-center gap-1.5 overflow-x-auto touch-scroll-x no-scrollbar">
          {periods.map((p) => {
            const active = period === p.id;
            return (
              <button
                key={p.id}
                type="button"
                data-tour-id={`home.period.${p.id}`}
                onClick={() => setPeriod(p.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-[12px] font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)] text-[var(--phone-accent)]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Body */}
      <div
        data-tour-id="home.scroll-body"
        data-tour-scroll="home.scroll-body"
        className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 pb-20 space-y-3"
      >
        {/* Workspace Subtitle Row */}
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span className="text-[13px] text-slate-600 font-medium truncate">
            {pickText(industry.workspace.subtitle)}
          </span>
          <button
            type="button"
            data-tour-id="home.more-btn"
            onClick={() =>
              onShowToast(
                formatTemplate(h.workspaceMembersTemplate, {
                  workspace: pickText(industry.workspace.name),
                  count: formatNumberLocale(industry.team.length, lang),
                })
              )
            }
            aria-label={h.workspaceDetailsAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 cursor-pointer shrink-0"
          >
            <MoreHorizontal className="size-4" />
          </button>
        </div>

        {/* 4-Column Summary Strip */}
        <div
          data-tour-id="home.summary-strip"
          className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] py-3.5 px-2 grid grid-cols-4 divide-x rtl:divide-x-reverse divide-slate-200 text-center shadow-2xs"
        >
          <div>
            <span
              className={`block text-[17px] font-extrabold tabular-nums ${
                avgProgress >= 50 ? 'text-[var(--phone-accent)]' : 'text-rose-600'
              }`}
            >
              <AnimatedNumber value={avgProgress} suffix="%" durationMs={520} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{h.done}</span>
          </div>

          <div>
            <span className="block text-[17px] font-extrabold text-blue-600 tabular-nums">
              <AnimatedNumber value={openCount} durationMs={520} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{h.open}</span>
          </div>

          <div>
            <span
              className={`block text-[17px] font-extrabold tabular-nums ${
                overdueCount > 0 ? 'text-rose-600' : 'text-[var(--phone-accent)]'
              }`}
            >
              <AnimatedNumber value={overdueCount} durationMs={520} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{h.overdue}</span>
          </div>

          <div>
            <span className="block text-[17px] font-extrabold text-slate-900 tabular-nums">
              <AnimatedNumber value={industry.team.length} durationMs={520} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{h.members}</span>
          </div>
        </div>

        {/* Team Snapshot Card */}
        <section
          data-tour-id="home.team-snapshot"
          className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-3 shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <span className="size-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
              <Users className="size-4" />
            </span>
            <h4 className="text-[14px] font-bold text-slate-900">{h.teamSnapshot}</h4>
          </div>

          <div className="space-y-3">
            {industry.team.map((member) => {
              const memberTasks = periodTasks.filter((task) => task.assigneeId === member.id);
              const memberOpen = memberTasks.filter((task) => task.status !== 'completed').length;
              const memberPct =
                memberTasks.length > 0
                  ? Math.round(
                      memberTasks.reduce(
                        (s, task) => s + (task.status === 'completed' ? 100 : task.progress),
                        0
                      ) / memberTasks.length
                    )
                  : 0;
              const memberName = pickText(member.name);

              return (
                <div key={member.id} className="flex items-center gap-2.5">
                  {member.avatar ? (
                    <img
                      src={member.avatar}
                      alt={memberName}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="size-9 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                    />
                  ) : (
                    <span className="size-9 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] flex items-center justify-center text-[12px] font-bold shrink-0">
                      {member.initials}
                    </span>
                  )}

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-slate-900 whitespace-nowrap truncate">
                        {memberName}
                      </span>
                      <div className="flex items-center gap-2 shrink-0 text-[12px] tabular-nums">
                        <span className="font-bold text-[var(--phone-accent)]">
                          {formatNumberLocale(memberPct, lang)}%
                        </span>
                        <span className="text-slate-500">
                          {formatNumberLocale(memberOpen, lang)} {h.memberOpenSuffix}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--phone-accent)] transition-all duration-300"
                        style={{ width: `${memberPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Dual Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            data-tour-id="home.view-reports-btn"
            onClick={() => onNavigate('performance')}
            className="min-h-[44px] rounded-xl px-3 text-[13px] font-bold bg-[var(--phone-accent)] text-white flex items-center justify-center gap-1.5 shadow-xs transition hover:opacity-95 cursor-pointer"
          >
            <BarChart3 className="size-4 shrink-0" />
            <span className="truncate">{h.viewReports}</span>
          </button>

          <button
            type="button"
            data-tour-id="home.invite-btn"
            onClick={() => setShowInviteModal(true)}
            className="min-h-[44px] rounded-xl px-3 text-[13px] font-bold bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] flex items-center justify-center gap-1.5 hover:bg-teal-100/60 transition cursor-pointer"
          >
            <UserPlus className="size-4 shrink-0" />
            <span className="truncate">{h.invite}</span>
          </button>
        </div>

        {/* Priority Open Workflows */}
        {priorityTasks.length > 0 && (
          <section className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-slate-900">{h.priorityTasks}</span>
              <button
                type="button"
                data-tour-id="home.all-tasks-btn"
                onClick={() => onNavigate('tasks')}
                className="min-h-[40px] px-2 text-[12px] font-bold text-[var(--phone-accent)] cursor-pointer"
              >
                {h.allTasks}
              </button>
            </div>

            <div className="space-y-2">
              {priorityTasks.map((task, idx) => {
                const due = formatRelativeDue(task.dueOffsetDays, lang);
                const cardInner = (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[13px] font-bold text-slate-900 leading-snug">
                        {pickText(task.title)}
                      </p>
                      <span className="shrink-0 text-[12px] font-bold tabular-nums text-[var(--phone-accent)]">
                        {formatNumberLocale(task.progress, lang)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-slate-500">
                      <span className="truncate">{pickText(task.locationLabel)}</span>
                      <span
                        className={`shrink-0 whitespace-nowrap ${
                          due.isOverdue ? 'text-rose-600 font-bold' : ''
                        }`}
                      >
                        {due.short}
                      </span>
                    </div>
                  </>
                );

                if (minimalMotion) {
                  return (
                    <button
                      key={task.id}
                      type="button"
                      data-tour-id={`home.priority-task-${task.id}`}
                      onClick={() => onOpenTask(task.id)}
                      className="w-full text-start rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] hover:border-[var(--phone-accent)] p-3.5 transition cursor-pointer space-y-1.5 shadow-2xs"
                    >
                      {cardInner}
                    </button>
                  );
                }

                return (
                  <motion.button
                    key={task.id}
                    type="button"
                    data-tour-id={`home.priority-task-${task.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.04, 0.16), ease: 'easeOut' }}
                    onClick={() => onOpenTask(task.id)}
                    className="w-full text-start rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] hover:border-[var(--phone-accent)] p-3.5 transition cursor-pointer space-y-1.5 shadow-2xs"
                  >
                    {cardInner}
                  </motion.button>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Floating "+" Button pinned cleanly above Bottom Nav without overlapping */}
      <button
        type="button"
        data-tour-id="home.fab-add-btn"
        onClick={onOpenCreateTask}
        aria-label={h.newTaskAria}
        className={`${minimalMotion ? '' : 'fab-pulse-once '}absolute bottom-3 end-3 z-20 size-12 rounded-2xl bg-[var(--phone-accent)] text-white shadow-lg flex items-center justify-center transition hover:scale-105 cursor-pointer`}
      >
        <Plus className="size-6 stroke-[2.5]" />
      </button>

      {/* Invite Teammates Sheet inside Phone Container */}
      {showInviteModal && (
        <div className="absolute inset-0 z-40 bg-slate-950/45 flex items-end">
          <div className="w-full max-h-[92%] overflow-y-auto no-scrollbar rounded-t-3xl bg-white border-t border-slate-200 p-4 space-y-3.5 text-start shadow-2xl">
            <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto" />

            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="size-10 rounded-xl bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] flex items-center justify-center shrink-0">
                  <UserPlus className="size-5" />
                </span>
                <div>
                  <h5 className="text-[15px] font-bold text-slate-900">{h.inviteTitle}</h5>
                  <p className="text-[12px] text-slate-500">{h.inviteSubtitle}</p>
                </div>
              </div>
              <button
                type="button"
                data-tour-id="home.invite-close-btn"
                onClick={() => setShowInviteModal(false)}
                aria-label={h.closeAria}
                className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[12px] font-semibold text-slate-700">
                {h.emailLabel}
              </label>
              <input
                type="email"
                data-tour-id="home.invite-email-input"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder={h.emailPlaceholder}
                className="w-full min-h-[42px] rounded-xl bg-slate-50 border border-slate-300 focus:border-[var(--phone-accent)] px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[12px] font-semibold text-slate-700">
                {h.permissionLabel}
              </span>
              {(
                [
                  { id: 'viewer' as const, icon: Eye, label: h.roles.viewer.label, sub: h.roles.viewer.sub },
                  { id: 'member' as const, icon: UserCheck, label: h.roles.member.label, sub: h.roles.member.sub },
                  { id: 'manager' as const, icon: Users, label: h.roles.manager.label, sub: h.roles.manager.sub },
                  { id: 'admin' as const, icon: Shield, label: h.roles.admin.label, sub: h.roles.admin.sub },
                ] as const
              ).map((r) => {
                const RIcon = r.icon;
                const selected = inviteRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    data-tour-id={`home.invite-role.${r.id}`}
                    onClick={() => setInviteRole(r.id)}
                    className={`w-full min-h-[44px] text-start rounded-xl px-3 py-2 border flex items-center justify-between gap-2 transition cursor-pointer ${
                      selected
                        ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)]'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <RIcon className="size-4 shrink-0 text-[var(--phone-accent)]" />
                      <div className="min-w-0">
                        <span className="block text-[12px] font-bold text-slate-900">{r.label}</span>
                        <span className="block text-[12px] text-slate-500">{r.sub}</span>
                      </div>
                    </div>
                    {selected ? (
                      <CheckCircle2 className="size-4 text-[var(--phone-accent)] shrink-0" />
                    ) : (
                      <span className="size-4 rounded-full border border-slate-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 text-[12px]">
              <span className="text-slate-500 font-mono" dir="ltr">
                e5337badd9fd95c4
              </span>
              <button
                type="button"
                data-tour-id="home.invite-copy-code-btn"
                onClick={() => onShowToast(h.codeCopiedToast)}
                className="min-h-[40px] inline-flex items-center gap-1 rounded-xl bg-slate-100 border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-700 cursor-pointer"
              >
                <KeyRound className="size-3.5" />
                <Copy className="size-3" />
                <span>{h.copyCode}</span>
              </button>
            </div>

            <button
              type="button"
              data-tour-id="home.invite-send-btn"
              onClick={() => {
                setShowInviteModal(false);
                setInviteEmail('');
                onShowToast(h.inviteSentToast);
              }}
              className="w-full h-11 rounded-xl bg-[var(--phone-accent)] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="size-4" />
              <span>{h.sendInvite}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

export default HomeScreen;
