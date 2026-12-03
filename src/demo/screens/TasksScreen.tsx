import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  List,
  Plus,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../../components/AnimatedNumber';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatNumberLocale, formatRelativeDue, getCalendarMonthGrid } from '../../utils/dates';
import { useMotionProfile } from '../../utils/motion';
import {
  DemoScreenId,
  IndustryConfig,
  IndustryTeamMember,
  RuntimeTask,
  TaskStatusFilter,
} from '../demoTypes';

interface TasksScreenProps {
  industry: IndustryConfig;
  tasks: RuntimeTask[];
  teamMap: Record<string, IndustryTeamMember>;
  activeGroupId: string;
  activeStatus: TaskStatusFilter;
  onGroupChange: (groupId: string) => void;
  onStatusChange: (status: TaskStatusFilter) => void;
  onOpenTask: (taskId: string) => void;
  onOpenCreateTask: () => void;
  onNavigate: (screen: DemoScreenId) => void;
  tourSync?: { epoch: number; viewMode: 'list' | 'calendar' };
}

export const TasksScreen: React.FC<TasksScreenProps> = React.memo(({
  industry,
  tasks,
  teamMap,
  activeGroupId,
  activeStatus,
  onGroupChange,
  onStatusChange,
  onOpenTask,
  onOpenCreateTask,
  tourSync,
}) => {
  const { lang, t, pickText } = useLanguage();
  const { isLiteMode, prefersReducedMotion } = useMotionProfile();
  const minimalMotion = isLiteMode || prefersReducedMotion;
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>(tourSync?.viewMode ?? 'list');

  useEffect(() => {
    if (tourSync && tourSync.epoch > 0) {
      setViewMode(tourSync.viewMode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSync?.epoch]);

  const ts = t.demo.tasks;

  const pendingCount = tasks.filter(
    (task) => task.status === 'pending' || task.status === 'overdue'
  ).length;
  const activeCount = tasks.filter((task) => task.status === 'in-progress').length;
  const doneCount = tasks.filter((task) => task.status === 'completed').length;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (activeGroupId !== 'all' && task.groupId !== activeGroupId) return false;
      if (activeStatus !== 'all') {
        if (activeStatus === 'pending') {
          if (task.status !== 'pending' && task.status !== 'overdue') return false;
        } else if (task.status !== activeStatus) {
          return false;
        }
      }
      return true;
    });
  }, [tasks, activeGroupId, activeStatus]);

  const calendarGrid = useMemo(() => getCalendarMonthGrid(lang), [lang]);
  const taskOffsetsMap = useMemo(() => {
    const map = new Map<number, RuntimeTask[]>();
    filteredTasks.forEach((task) => {
      const list = map.get(task.dueOffsetDays) || [];
      list.push(task);
      map.set(task.dueOffsetDays, list);
    });
    return map;
  }, [filteredTasks]);

  const getCategoryLabel = (catId: string) => {
    const found = industry.categories.find((c) => c.id === catId);
    return found ? pickText(found.label) : catId;
  };

  const getPriorityBadge = (priority: RuntimeTask['priority']) => {
    if (priority === 'high') {
      return {
        label: t.demo.priority.high,
        cls: 'bg-[var(--phone-urgent-bg)] text-[var(--phone-urgent-text)] border border-[var(--phone-urgent-border)]',
      };
    }
    if (priority === 'medium') {
      return {
        label: t.demo.priority.medium,
        cls: 'bg-[var(--phone-warn-bg)] text-[var(--phone-warn-text)] border border-[var(--phone-warn-border)]',
      };
    }
    return {
      label: t.demo.priority.low,
      cls: 'bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] border border-[var(--phone-accent-border)]',
    };
  };

  const statusChips: { id: TaskStatusFilter; label: string }[] = [
    { id: 'all', label: t.demo.statusFilters.all },
    { id: 'in-progress', label: t.demo.statusFilters.active },
    { id: 'pending', label: t.demo.statusFilters.pending },
    { id: 'completed', label: t.demo.statusFilters.done },
  ];

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Pinned Top Filter & View Mode Bar (Never Scrolls Away) */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3.5 py-2.5 space-y-2">
        {/* List | Calendar Segmented Bar */}
        <div className="grid grid-cols-2 rounded-xl bg-slate-100 border border-slate-200 p-1">
          <button
            type="button"
            data-tour-id="tasks.view-list-btn"
            onClick={() => setViewMode('list')}
            className={`min-h-[40px] flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12px] font-bold transition cursor-pointer ${
              viewMode === 'list'
                ? 'bg-white text-[var(--phone-accent)] shadow-2xs'
                : 'text-slate-600'
            }`}
          >
            <List className="size-4" />
            <span>{ts.list}</span>
          </button>

          <button
            type="button"
            data-tour-id="tasks.view-calendar-btn"
            onClick={() => setViewMode('calendar')}
            className={`min-h-[40px] flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12px] font-bold transition cursor-pointer ${
              viewMode === 'calendar'
                ? 'bg-white text-[var(--phone-accent)] shadow-2xs'
                : 'text-slate-600'
            }`}
          >
            <CalendarIcon className="size-4" />
            <span>{ts.calendar}</span>
          </button>
        </div>

        {/* Pinned Horizontal Filter Chips Row (Status + Branch) */}
        <div className="flex items-center gap-1.5 overflow-x-auto touch-scroll-x no-scrollbar">
          {statusChips.map((chip) => {
            const isActive = activeStatus === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                data-tour-id={`tasks.status.${chip.id}`}
                onClick={() => onStatusChange(chip.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-[12px] font-bold border transition cursor-pointer ${
                  isActive
                    ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)] text-[var(--phone-accent)]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {chip.label}
              </button>
            );
          })}

          <span className="h-5 w-px bg-slate-200 shrink-0 mx-0.5" aria-hidden="true" />

          {industry.filters.groups.map((group) => {
            const isActive = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                data-tour-id={`tasks.branch.${group.id}`}
                onClick={() => onGroupChange(group.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-[12px] font-bold border transition cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {pickText(group.label)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Middle Area */}
      <div
        data-tour-id="tasks.scroll-body"
        data-tour-scroll="tasks.scroll-body"
        className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 pb-20 space-y-3"
      >
        {/* 3-Column Counter Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] py-3 grid grid-cols-3 divide-x rtl:divide-x-reverse divide-slate-200 text-center shadow-2xs">
          <button
            type="button"
            data-tour-id="tasks.counter.pending"
            onClick={() => onStatusChange(activeStatus === 'pending' ? 'all' : 'pending')}
            className="min-h-[44px] px-2 cursor-pointer transition"
          >
            <span className="block text-[18px] font-extrabold text-blue-600 tabular-nums">
              <AnimatedNumber value={pendingCount} durationMs={480} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{ts.pending}</span>
          </button>

          <button
            type="button"
            data-tour-id="tasks.counter.active"
            onClick={() =>
              onStatusChange(activeStatus === 'in-progress' ? 'all' : 'in-progress')
            }
            className="min-h-[44px] px-2 cursor-pointer"
          >
            <span className="block text-[18px] font-extrabold text-amber-600 tabular-nums">
              <AnimatedNumber value={activeCount} durationMs={480} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{ts.active}</span>
          </button>

          <button
            type="button"
            data-tour-id="tasks.counter.done"
            onClick={() => onStatusChange(activeStatus === 'completed' ? 'all' : 'completed')}
            className="min-h-[44px] px-2 cursor-pointer"
          >
            <span className="block text-[18px] font-extrabold text-[var(--phone-accent)] tabular-nums">
              <AnimatedNumber value={doneCount} durationMs={480} />
            </span>
            <span className="block text-[12px] text-slate-500 mt-0.5">{ts.done}</span>
          </button>
        </div>

        {/* Calendar View */}
        {viewMode === 'calendar' && (
          <section className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[14px] font-bold text-slate-900">{calendarGrid.monthTitle}</h4>
              <div className="flex items-center gap-1.5">
                <span className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <ChevronLeft className="size-4" />
                </span>
                <span className="rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-2.5 py-0.5 text-[12px] font-bold">
                  {ts.today}
                </span>
                <span className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <ChevronRight className="size-4" />
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarGrid.weekdayHeaders.map((w) => (
                <span key={w} className="text-[12px] font-semibold text-slate-500 py-1">
                  {w}
                </span>
              ))}
              {calendarGrid.cells.map((cell, idx) => {
                const dayTasks =
                  cell.offsetFromToday !== null
                    ? taskOffsetsMap.get(cell.offsetFromToday) || []
                    : [];
                return (
                  <button
                    key={idx}
                    type="button"
                    data-tour-id={cell.isToday ? 'tasks.calendar-day-today' : undefined}
                    disabled={!cell.day}
                    onClick={() => {
                      if (dayTasks.length > 0) onOpenTask(dayTasks[0].id);
                    }}
                    className={`h-9 rounded-full flex flex-col items-center justify-center text-[12px] transition ${
                      !cell.day
                        ? 'opacity-0 pointer-events-none'
                        : cell.isToday
                          ? 'font-extrabold text-[var(--phone-accent)] bg-[var(--phone-accent-soft)] border-2 border-[var(--phone-accent)] cursor-pointer'
                          : dayTasks.length > 0
                            ? 'bg-slate-100 text-slate-900 font-bold cursor-pointer hover:bg-teal-50'
                            : 'text-slate-600'
                    }`}
                  >
                    <span className="tabular-nums leading-none">
                      {cell.day !== null ? formatNumberLocale(cell.day, lang) : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Task Cards List */}
        {filteredTasks.length === 0 ? (
          <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-6 text-center space-y-2">
            <p className="text-[14px] font-bold text-slate-900">{ts.noMatchingTasks}</p>
            <button
              type="button"
              data-tour-id="tasks.empty-reset-btn"
              onClick={() => {
                onGroupChange('all');
                onStatusChange('all');
              }}
              className="min-h-[40px] rounded-xl bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-4 py-1.5 text-[12px] font-bold cursor-pointer"
            >
              {ts.showAllTasks}
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredTasks.map((task, idx) => {
              const assignee = teamMap[task.assigneeId];
              const assigneeName = assignee ? pickText(assignee.name) : '';
              const prio = getPriorityBadge(task.priority);
              const due = formatRelativeDue(task.dueOffsetDays, lang);

              const cardContent = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className={`rounded-lg px-2 py-0.5 text-[12px] font-bold ${prio.cls}`}>
                        {prio.label}
                      </span>
                      <span className="rounded-lg bg-slate-100 border border-slate-200 px-2 py-0.5 text-[12px] font-medium text-slate-700">
                        {getCategoryLabel(task.categoryId)}
                      </span>
                    </div>
                    <span className="text-[12px] font-bold tabular-nums text-[var(--phone-accent)] shrink-0">
                      {formatNumberLocale(task.progress, lang)}%
                    </span>
                  </div>

                  <div>
                    <h4 className="text-[14px] font-bold text-slate-900 leading-snug">
                      {pickText(task.title)}
                    </h4>
                    <p className="text-[12px] text-slate-500 mt-1 truncate">
                      {pickText(task.locationLabel)} · {task.unitOrItemCode}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="flex items-center gap-1.5 text-[12px] text-slate-700 min-w-0">
                      {assignee?.avatar ? (
                        <img
                          src={assignee.avatar}
                          alt={assigneeName}
                          width={24}
                          height={24}
                          loading="lazy"
                          decoding="async"
                          className="size-6 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                        />
                      ) : (
                        <span className="size-6 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center text-[12px] font-bold shrink-0">
                          {assignee?.initials || 'VT'}
                        </span>
                      )}
                      <span className="font-semibold whitespace-nowrap truncate">
                        {assigneeName}
                      </span>
                    </span>
                    <span
                      className={`text-[12px] shrink-0 whitespace-nowrap ${
                        due.isOverdue ? 'text-rose-600 font-bold' : 'text-slate-500'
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
                    data-tour-id={`tasks.card.${task.id}`}
                    data-tour-alias={idx === 0 ? 'tasks.card.latest' : undefined}
                    onClick={() => onOpenTask(task.id)}
                    className="w-full text-start rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] hover:border-[var(--phone-accent)] p-3.5 transition cursor-pointer space-y-2.5 shadow-2xs"
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <motion.button
                  key={task.id}
                  type="button"
                  data-tour-id={`tasks.card.${task.id}`}
                  data-tour-alias={idx === 0 ? 'tasks.card.latest' : undefined}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.04, 0.2), ease: 'easeOut' }}
                  onClick={() => onOpenTask(task.id)}
                  className="w-full text-start rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] hover:border-[var(--phone-accent)] p-3.5 transition cursor-pointer space-y-2.5 shadow-2xs"
                >
                  {cardContent}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating "+" Button pinned cleanly above Bottom Nav */}
      <button
        type="button"
        data-tour-id="tasks.fab-add-btn"
        onClick={onOpenCreateTask}
        aria-label={ts.newTaskAria}
        className={`${minimalMotion ? '' : 'fab-pulse-once '}absolute bottom-3 end-3 z-20 size-12 rounded-2xl bg-[var(--phone-accent)] text-white shadow-lg flex items-center justify-center transition hover:scale-105 cursor-pointer`}
      >
        <Plus className="size-6 stroke-[2.5]" />
      </button>
    </div>
  );
});

export default TasksScreen;
