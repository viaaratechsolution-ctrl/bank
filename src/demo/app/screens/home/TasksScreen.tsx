import React, { useMemo, useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import { Checkbox, ChipsRow } from '../../components/Controls';
import { SearchField } from '../../components/SearchField';
import { HoldToTalkPill } from '../../components/TabBar';
import { NOW_DATE_KEY } from '../../constants';
import { useZekyStore, isTaskOverdue } from '../../store';
import { localizeSubLabel } from '../../i18n/phoneDict';
import { ZekyTasksTab } from '../../types';
import { formatTime, timeToMinutes } from '../../utils/time';

export const TasksScreen: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    setTasksTab,
    toggleTaskDone,
    openTaskDetail,
    openNewTaskSheet,
    getSpaceName,
    getOverdueCount,
  } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const overdueCount = getOverdueCount();
  const timeFmt = data.settings.timeFormat;
  const activeTab = data.tasksTab;

  const chipEntries = useMemo(
    () => [
      { key: 'Today' as ZekyTasksTab, label: dict.home.tasksTabs.Today },
      { key: 'Upcoming' as ZekyTasksTab, label: dict.home.tasksTabs.Upcoming },
      {
        key: 'Overdue' as ZekyTasksTab,
        label:
          overdueCount > 0
            ? `${dict.home.tasksTabs.Overdue} ${overdueCount}`
            : dict.home.tasksTabs.Overdue,
      },
      { key: 'Done' as ZekyTasksTab, label: dict.home.tasksTabs.Done },
    ],
    [dict.home.tasksTabs, overdueCount]
  );

  const activeChipLabel =
    chipEntries.find((c) => c.key === activeTab)?.label || dict.home.tasksTabs.Today;

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.tasks.filter((t) => {
      if (q) {
        const sp = getSpaceName(t.spaceId);
        if (!t.title.toLowerCase().includes(q) && !sp.toLowerCase().includes(q)) return false;
      }
      if (activeTab === 'Done') return t.done;
      if (activeTab === 'Overdue') return isTaskOverdue(t);
      if (activeTab === 'Upcoming') return !t.done && Boolean(t.dateKey && t.dateKey > NOW_DATE_KEY);
      // Today tab: today's tasks + red overdue + no-time personal task
      if (t.done && t.id !== 't-done-morning') return false;
      return (
        t.dateKey === NOW_DATE_KEY ||
        t.dateKey === null ||
        isTaskOverdue(t)
      );
    });
  }, [activeTab, data.tasks, getSpaceName, query]);

  const groups = useMemo(() => {
    const morning = filteredTasks
      .filter((t) => t.time && timeToMinutes(t.time) < 12 * 60)
      .sort((a, b) => timeToMinutes(b.time) - timeToMinutes(a.time));
    const afternoon = filteredTasks
      .filter((t) => t.time && timeToMinutes(t.time) >= 12 * 60)
      .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
    const anyTime = filteredTasks.filter((t) => !t.time);
    return [
      { key: 'morning', label: dict.home.morning, items: morning },
      { key: 'afternoon', label: dict.home.afternoon, items: afternoon },
      { key: 'anytime', label: dict.common.noTimeSet, items: anyTime },
    ].filter((g) => g.items.length > 0);
  }, [dict.common.noTimeSet, dict.home.afternoon, dict.home.morning, filteredTasks]);

  return (
    <div className="relative flex flex-1 min-h-0 flex-col bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-3 pb-24">
        <div className="flex items-center justify-between mb-3.5">
          <h1 className="text-[30px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-none">
            {dict.home.tasksTitle}
          </h1>
          <div className="flex items-center gap-2 text-[#0C0C1A]">
            <button
              type="button"
              aria-label={dict.common.search}
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setQuery('');
              }}
              className={`p-1.5 rounded-lg transition-colors active:scale-95 cursor-pointer ${
                searchOpen ? 'bg-[#ECEEFF] text-[#232CE6]' : 'hover:bg-[#F3F4F8]'
              }`}
            >
              <Search className="size-[20px] stroke-[2]" />
            </button>
            <button
              type="button"
              aria-label={dict.home.openCalendar}
              onClick={() => nav.push('calendar-month')}
              className="p-1.5 rounded-lg hover:bg-[#F3F4F8] active:scale-95 transition-all cursor-pointer"
            >
              <Calendar className="size-[20px] stroke-[2]" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <SearchField value={query} onChange={setQuery} autoFocus className="mb-3" />
        )}

        <ChipsRow
          items={chipEntries.map((c) => c.label)}
          active={activeChipLabel}
          onSelect={(label) => {
            const match = chipEntries.find((c) => c.label === label);
            if (match) setTasksTab(match.key);
          }}
          className="mb-4 overflow-x-auto no-scrollbar"
        />

        {groups.length === 0 ? (
          <p className="text-[13px] font-medium text-[#8B90A6] py-10 text-center">
            {dict.common.nothingHere}
          </p>
        ) : (
          <div className="space-y-4">
            {groups.map((grp) => (
              <div key={grp.key}>
                <p className="text-[12px] font-semibold text-[#8B90A6] mb-1.5">
                  {grp.label}
                </p>
                <div className="divide-y divide-[#ECEEF5]">
                  {grp.items.map((task) => {
                    const overdue = isTaskOverdue(task);
                    const subText = task.done
                      ? dict.common.done
                      : localizeSubLabel(task.subLabel, locale) || getSpaceName(task.spaceId);
                    const isAmber = !task.done && task.tone === 'amber';
                    return (
                      <div
                        key={task.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => openTaskDetail(task.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') openTaskDetail(task.id);
                        }}
                        className="flex items-center gap-3 py-3 cursor-pointer active:bg-[#F9FAFD] transition-colors"
                      >
                        <span className="w-[42px] shrink-0 text-[11.5px] font-medium text-[#8B90A6] tabular-nums">
                          {task.time
                            ? formatTime(task.time, timeFmt, locale).replace(/ (AM|PM|ص|م)/, '')
                            : dict.common.any}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-[14.5px] font-bold leading-snug ${
                              task.done ? 'line-through text-[#8B90A6]' : 'text-[#0C0C1A]'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p
                            className={`text-[11.5px] font-medium mt-0.5 ${
                              overdue
                                ? 'text-[#C83E37]'
                                : isAmber
                                  ? 'text-[#B57B14]'
                                  : 'text-[#8B90A6]'
                            }`}
                          >
                            {subText}
                          </p>
                        </div>
                        <Checkbox
                          dataDemoId={`task-toggle-${task.id}`}
                          checked={task.done}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleTaskDone(task.id);
                          }}
                          ariaLabel={task.title}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Per B3: Hold to talk on Tasks opens New task sheet */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <div className="pointer-events-auto">
          <HoldToTalkPill onClick={() => openNewTaskSheet()} />
        </div>
      </div>
    </div>
  );
};
