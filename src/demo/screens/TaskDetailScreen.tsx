import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  FileText,
  MessageSquare,
  Paperclip,
  Play,
  RefreshCw,
  Send,
  Trash2,
  TrendingUp,
  UploadCloud,
} from 'lucide-react';
import { AnimatedNumber } from '../../components/AnimatedNumber';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatAbsoluteCalendarDate, formatNumberLocale } from '../../utils/dates';
import {
  IndustryConfig,
  IndustryTeamMember,
  RuntimeTask,
} from '../demoTypes';

interface TaskDetailScreenProps {
  industry: IndustryConfig;
  task: RuntimeTask;
  teamMap: Record<string, IndustryTeamMember>;
  onToggleStep: (taskId: string, stepId: string) => void;
  onAddComment: (taskId: string, text: string) => void;
  onAddAttachment: (taskId: string) => void;
  onToggleReminder: (taskId: string, kind: 'reminder' | 'alarm') => void;
  onCompleteTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onGoToExecution: () => void;
  tourSync?: { epoch: number; commentText: string };
}

export const TaskDetailScreen: React.FC<TaskDetailScreenProps> = React.memo(({
  industry,
  task,
  teamMap,
  onToggleStep,
  onAddComment,
  onAddAttachment,
  onToggleReminder,
  onCompleteTask,
  onDeleteTask,
  onGoToExecution,
  tourSync,
}) => {
  const { lang, isRtl, t, pickText } = useLanguage();
  const td = t.demo.taskDetails;
  const pr = t.demo.priority;
  const [commentText, setCommentText] = useState(tourSync?.commentText ?? '');

  useEffect(() => {
    if (tourSync && tourSync.epoch > 0) {
      setCommentText(tourSync.commentText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSync?.epoch]);

  const assigner = teamMap[task.assignedById] || industry.team[0];
  const assignee = teamMap[task.assigneeId] || industry.team[0];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const DirChevron = isRtl ? ChevronLeft : ChevronRight;

  const categoryDef = industry.categories.find((c) => c.id === task.categoryId);
  const categoryLabel = categoryDef ? pickText(categoryDef.label) : task.categoryId;

  const isCompleted = task.status === 'completed';
  const isInProgress = task.status === 'in-progress';
  const progressMilestones = [
    { label: td.milestoneStart, pct: 0 },
    { label: `${formatNumberLocale(25, lang)}%`, pct: 25 },
    { label: `${formatNumberLocale(50, lang)}%`, pct: 50 },
    { label: `${formatNumberLocale(75, lang)}%`, pct: 75 },
    { label: td.milestoneDone, pct: 100 },
  ];

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(task.id, trimmed);
    setCommentText('');
  };

  const renderMemberAvatar = (member: IndustryTeamMember) => (
    <div className="relative inline-block">
      {member.avatar ? (
        <img
          src={member.avatar}
          alt={pickText(member.name)}
          width={44}
          height={44}
          loading="lazy"
          decoding="async"
          className="size-11 rounded-full object-cover ring-2 ring-slate-200"
        />
      ) : (
        <span className="size-11 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] flex items-center justify-center text-[13px] font-bold">
          {member.initials}
        </span>
      )}
      <span
        className="absolute bottom-0 end-0 size-2.5 rounded-full bg-[var(--phone-accent)] ring-2 ring-white"
        aria-hidden="true"
      />
    </div>
  );

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Scrollable Middle Area */}
      <div
        data-tour-id="detail.scroll-body"
        data-tour-scroll="detail.scroll-body"
        className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3"
      >
        {/* Card 1: Priority + Title + Category Pill */}
        <section
          data-tour-id="detail.header-card"
          className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs"
        >
          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-[12px] font-bold border ${
              task.priority === 'high'
                ? 'bg-[var(--phone-urgent-bg)] text-[var(--phone-urgent-text)] border-[var(--phone-urgent-border)]'
                : task.priority === 'medium'
                  ? 'bg-[var(--phone-warn-bg)] text-[var(--phone-warn-text)] border-[var(--phone-warn-border)]'
                  : 'bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] border-[var(--phone-accent-border)]'
            }`}
          >
            {task.priority === 'high'
              ? pr.high
              : task.priority === 'medium'
                ? pr.medium
                : pr.low}
          </span>

          <h4 className="text-[17px] font-extrabold text-slate-900 leading-snug">
            {pickText(task.title)}
          </h4>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-bold bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] border border-[var(--phone-accent-border)]">
              <span>{categoryLabel}</span>
            </span>
            <span className="text-[12px] text-slate-500">
              {pickText(task.locationLabel)} · {task.unitOrItemCode}
            </span>
          </div>
        </section>

        {/* Card 2: Workspace + Assignment */}
        <section
          data-tour-id="detail.assignment-card"
          className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] overflow-hidden shadow-2xs"
        >
          <div className="bg-[var(--phone-accent-soft)] px-3.5 py-2.5 border-b border-[var(--phone-accent-border)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="size-9 rounded-xl bg-[var(--phone-accent)] text-white flex items-center justify-center font-extrabold text-[13px] shrink-0">
                {pickText(industry.workspace.name).slice(0, 2)}
              </span>
              <div className="min-w-0">
                <span className="block text-[12px] font-semibold text-[var(--phone-accent)]">
                  {td.workspaceLabel}
                </span>
                <p className="text-[14px] font-bold text-slate-900 leading-tight truncate">
                  {pickText(industry.workspace.name)}
                </p>
                <span className="block text-[12px] text-slate-500 truncate">
                  {pickText(industry.workspace.subtitle)}
                </span>
              </div>
            </div>
            <DirChevron className="size-4 text-slate-400 shrink-0" />
          </div>

          <div className="p-3.5 space-y-3">
            <span className="block text-[12px] font-semibold text-slate-500">
              {td.assignment}
            </span>
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0 flex flex-col items-center text-center">
                {renderMemberAvatar(assigner)}
                <span className="mt-1.5 text-[12px] text-slate-500">
                  {td.assignedBy}
                </span>
                <span className="text-[13px] font-bold text-slate-900 mt-0.5 whitespace-nowrap truncate max-w-full">
                  {pickText(assigner.name)}
                </span>
                <span className="mt-1 rounded-md px-2 py-0.5 text-[12px] font-semibold bg-slate-100 text-slate-700 whitespace-nowrap truncate max-w-full">
                  {pickText(assigner.role)}
                </span>
              </div>

              <ArrowIcon className="size-4 text-slate-400 shrink-0" />

              <div className="flex-1 min-w-0 flex flex-col items-center text-center">
                {renderMemberAvatar(assignee)}
                <span className="mt-1.5 text-[12px] text-[var(--phone-accent)] font-semibold">
                  {td.assignedTo}
                </span>
                <span className="text-[13px] font-bold text-slate-900 mt-0.5 whitespace-nowrap truncate max-w-full">
                  {pickText(assignee.name)}
                </span>
                <span className="mt-1 rounded-md px-2 py-0.5 text-[12px] font-semibold bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] whitespace-nowrap truncate max-w-full">
                  {pickText(assignee.role)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Card 3: 3-Stage Status + 5-Dot Progress */}
        <section
          data-tour-id="detail.progress-card"
          className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-4 shadow-2xs"
        >
          <div className="grid grid-cols-3 items-center text-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="size-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <Check className="size-4.5" />
              </span>
              <span className="text-[12px] font-semibold text-slate-800">
                {td.stageTodo}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`size-10 rounded-full flex items-center justify-center ${
                  isInProgress || isCompleted
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                <RefreshCw className="size-4.5" />
              </span>
              <span
                className={`text-[12px] font-bold ${
                  isInProgress ? 'text-amber-700' : 'text-slate-500'
                }`}
              >
                {td.stageInProgress}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`size-10 rounded-full flex items-center justify-center ${
                  isCompleted
                    ? 'bg-[var(--phone-accent)] text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                <CheckCircle2 className="size-4.5" />
              </span>
              <span
                className={`text-[12px] font-bold ${
                  isCompleted ? 'text-[var(--phone-accent)]' : 'text-slate-500'
                }`}
              >
                {td.stageDone}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
                <TrendingUp className="size-4 text-[var(--phone-accent)]" />
                {td.progress}
              </span>
              <span className="text-[13px] font-extrabold tabular-nums text-[var(--phone-accent)]">
                <AnimatedNumber value={task.progress} suffix="%" durationMs={320} />
              </span>
            </div>

            <div className="relative flex items-center justify-between pt-1">
              <div className="absolute inset-x-3 top-3.5 h-0.5 bg-slate-200 overflow-hidden" aria-hidden="true">
                <div
                  className="h-full bg-[var(--phone-accent)] transition-all duration-300 ease-out"
                  style={{ width: `${task.progress}%` }}
                />
              </div>
              {progressMilestones.map((m) => {
                const reached = task.progress >= m.pct;
                return (
                  <div key={m.pct} className="relative z-10 flex flex-col items-center gap-1">
                    <span
                      className={`size-5 rounded-full flex items-center justify-center transition-colors duration-200 ${
                        reached ? 'bg-[var(--phone-accent)] text-white' : 'bg-slate-200'
                      }`}
                    >
                      {reached && <Check className="size-3 stroke-[3] check-pop" />}
                    </span>
                    <span className="text-[12px] text-slate-500 tabular-nums">{m.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Card 4: Created Date */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] px-3.5 py-3 flex items-center justify-between text-[13px] shadow-2xs">
          <span className="flex items-center gap-2 text-slate-500">
            <Clock className="size-4" />
            {td.created}
          </span>
          <span className="font-bold text-slate-900 tabular-nums">
            {formatAbsoluteCalendarDate(task.createdOffsetDays, lang)}
          </span>
        </section>

        {/* Interactive Checklist Steps */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <h5 className="text-[13px] font-bold text-slate-900">
              {td.checklistSteps}
            </h5>
            <span className="text-[12px] font-bold tabular-nums text-[var(--phone-accent)]">
              {formatNumberLocale(task.steps.filter((s) => s.done).length, lang)}/
              {formatNumberLocale(task.steps.length, lang)}
            </span>
          </div>

          <div className="space-y-2">
            {task.steps.map((step) => (
              <button
                key={step.id}
                type="button"
                data-tour-id={`detail.step.${step.id}`}
                onClick={() => onToggleStep(task.id, step.id)}
                className="w-full min-h-[44px] text-start rounded-xl px-3 py-2.5 bg-slate-50 border border-slate-200 hover:border-[var(--phone-accent)] flex items-center gap-2.5 transition cursor-pointer"
              >
                {step.done ? (
                  <CheckCircle2 className="size-4.5 shrink-0 text-[var(--phone-accent)] check-pop" />
                ) : (
                  <Circle className="size-4.5 shrink-0 text-slate-400" />
                )}
                <span
                  className={`text-[12px] leading-snug ${
                    step.done ? 'line-through text-slate-400' : 'text-slate-800 font-semibold'
                  }`}
                >
                  {pickText(step.label)}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Attachments Card */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
              <Paperclip className="size-4" />
              {td.attachments}
            </span>
            <button
              type="button"
              data-tour-id="detail.upload-btn"
              onClick={() => onAddAttachment(task.id)}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-[var(--phone-accent)] text-white px-3 py-1.5 text-[12px] font-bold cursor-pointer"
            >
              <UploadCloud className="size-3.5" />
              <span>{td.upload}</span>
            </button>
          </div>

          {!task.attachments || task.attachments.length === 0 ? (
            <div className="py-3 flex flex-col items-center gap-1 text-slate-400">
              <UploadCloud className="size-6 opacity-70" />
              <span className="text-[12px]">{td.noAttachments}</span>
            </div>
          ) : (
            <ul className="space-y-1.5">
              {task.attachments.map((att) => (
                <li
                  key={att.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-[12px]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileText className="size-4 shrink-0 text-[var(--phone-accent)]" />
                    <span className="text-slate-800 font-semibold truncate">{att.name}</span>
                  </span>
                  <span className="text-slate-500 tabular-nums shrink-0">{att.size}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Comments Card */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900">
            <MessageSquare className="size-4 text-[var(--phone-accent)]" />
            {td.comments}
          </span>

          {task.notes.length === 0 ? (
            <p className="text-[12px] text-slate-500 text-center py-2">
              {td.noComments}
            </p>
          ) : (
            <div className="space-y-2">
              {task.notes.map((c) => (
                <div key={c.id} className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-bold text-slate-900">{pickText(c.author)}</span>
                    <span className="text-slate-500">{pickText(c.time)}</span>
                  </div>
                  <p className="text-[12px] text-slate-700">{pickText(c.text)}</p>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmitComment} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              data-tour-id="detail.comment-input"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={td.addCommentPlaceholder}
              className="flex-1 min-w-0 min-h-[40px] rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-400 focus:border-[var(--phone-accent)] focus:outline-none"
            />
            <button
              type="submit"
              data-tour-id="detail.comment-send-btn"
              aria-label={td.sendCommentAria}
              className="size-10 rounded-xl bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className={`size-4 ${isRtl ? '-scale-x-100' : ''}`} />
            </button>
          </form>
        </section>

        {/* Reminder Schedule Card */}
        <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] px-3.5 py-3 flex items-center justify-between gap-2 shadow-2xs">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-900">
            <Bell className="size-4 text-[var(--phone-accent)]" />
            {td.reminderSchedule}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-tour-id="detail.reminder-btn"
              onClick={() => onToggleReminder(task.id, 'reminder')}
              className={`min-h-[40px] rounded-lg px-2.5 py-1 text-[12px] font-semibold border cursor-pointer ${
                task.hasReminder
                  ? 'bg-slate-100 border-slate-300 text-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-400'
              }`}
            >
              {td.oneReminder}
            </button>
            <button
              type="button"
              data-tour-id="detail.alarm-btn"
              onClick={() => onToggleReminder(task.id, 'alarm')}
              className={`min-h-[40px] rounded-lg px-2.5 py-1 text-[12px] font-bold border cursor-pointer ${
                task.hasAlarm
                  ? 'bg-[var(--phone-warn-bg)] border-[var(--phone-warn-border)] text-[var(--phone-warn-text)]'
                  : 'bg-slate-50 border-slate-200 text-slate-400'
              }`}
            >
              {td.oneAlarm}
            </button>
          </div>
        </section>
      </div>

      {/* Pinned Action Footer inside Flex Column (Always Visible above Bottom Nav) */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] px-3.5 py-2.5 flex items-center gap-2">
        <button
          type="button"
          data-tour-id="detail.delete-btn"
          onClick={() => onDeleteTask(task.id)}
          aria-label={td.deleteTaskAria}
          className="size-11 rounded-xl bg-[var(--phone-urgent-bg)] border border-[var(--phone-urgent-border)] text-[var(--phone-urgent-text)] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Trash2 className="size-4.5" />
        </button>

        <button
          type="button"
          data-tour-id="detail.start-btn"
          onClick={onGoToExecution}
          className="min-h-[44px] rounded-xl bg-[var(--phone-warn-bg)] border border-[var(--phone-warn-border)] text-[var(--phone-warn-text)] px-3.5 text-[13px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Play className="size-3.5 fill-current" />
          <span>{td.start}</span>
        </button>

        <button
          type="button"
          data-tour-id="detail.complete-btn"
          onClick={() => onCompleteTask(task.id)}
          className="flex-1 min-h-[44px] rounded-xl bg-[var(--phone-accent)] text-white px-4 text-[13px] font-bold transition hover:opacity-95 cursor-pointer"
        >
          {isCompleted ? td.completedCheck : td.completeTask}
        </button>
      </div>
    </div>
  );
});

export default TaskDetailScreen;
