import React from 'react';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';
import { Checkbox } from '../../components/Controls';
import { BlockProgressGrid } from '../../components/ProgressSegments';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { formatShortDayLabel } from '../../utils/time';

export const GoalDetailScreen: React.FC = () => {
  const { data, nav, dict, locale, getGoalStats, incrementKeyResult, toggleTaskDone } =
    useZekyStore();
  const goal = data.goals.find((g) => g.id === data.activeGoalId) || data.goals[0];

  if (!goal) {
    return (
      <div className="flex flex-1 min-h-0 flex-col bg-white px-5 pt-2 pb-6">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 self-start"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <p className="text-[13.5px] text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      </div>
    );
  }

  const stats = getGoalStats(goal);
  const linkedTasks = data.tasks.filter((t) => goal.linkedTaskIds.includes(t.id));
  const statusLabel =
    stats.pct >= 100
      ? dict.common.completed
      : stats.pct >= 45
        ? dict.goals.onTrack
        : dict.goals.needsFocus;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <button
          type="button"
          data-demo-id="goals-team-progress"
          aria-label={dict.goals.teamProgress}
          onClick={() => nav.push('team-progress')}
          className="p-1 -me-1 text-[#0C0C1A] cursor-pointer"
        >
          <MoreHorizontal className="size-[22px] stroke-[2]" />
        </button>
      </div>

      <h1 className="text-[26px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {goal.title}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">{goal.subtitle}</p>

      <div className="rounded-[20px] bg-[#070720] p-4 text-white mb-6">
        <div className="flex items-start justify-between mb-4">
          <span className="text-[44px] font-bold tracking-[-0.04em] leading-none tabular-nums">
            {stats.pct}%
          </span>
          <div className="text-end pt-1">
            <p className="text-[13px] font-bold text-white tabular-nums">
              {dict.goals.tasksCountLabel(stats.done, stats.total)}
            </p>
            <p className="text-[11.5px] font-semibold text-[#6F7AFF] mt-0.5">{statusLabel}</p>
          </div>
        </div>
        <BlockProgressGrid
          filled={Math.round((stats.pct / 100) * 20)}
          total={20}
          dark
        />
      </div>

      <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">{dict.goals.keyResults}</p>
      {goal.keyResults.length === 0 ? (
        <p className="text-[12.5px] text-[#8B90A6] mb-6">{dict.goals.noKeyResults}</p>
      ) : (
        <div className="divide-y divide-[#ECEEF5] mb-6">
          {goal.keyResults.map((kr) => (
            <button
              key={kr.id}
              type="button"
              data-demo-id={`kr-inc-${kr.id}`}
              onClick={() => incrementKeyResult(goal.id, kr.id)}
              className="w-full text-start flex items-center justify-between py-3.5 cursor-pointer hover:bg-[#FAFBFD] -mx-1 px-1 rounded-lg"
            >
              <span className="text-[14px] font-bold text-[#0C0C1A]">{kr.label}</span>
              <span className="text-[12.5px] font-medium text-[#8B90A6] tabular-nums">
                {kr.unit === '%'
                  ? `${kr.current}%`
                  : kr.unit
                    ? `${kr.current.toLocaleString()} ${kr.unit}`
                    : dict.goals.ofTarget(kr.current, kr.target)}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[12px] font-semibold text-[#767B93]">
          {dict.goals.linkedTasks}
        </span>
        <button
          type="button"
          data-demo-id="goal-link-task"
          onClick={() => nav.openSheet('link-task')}
          className="text-[12.5px] font-bold text-[#232CE6] cursor-pointer"
        >
          {dict.goals.linkATask}
        </button>
      </div>

      {linkedTasks.length === 0 ? (
        <p className="text-[12.5px] text-[#8B90A6] py-3">{dict.goals.noLinkedTasks}</p>
      ) : (
        <div className="divide-y divide-[#ECEEF5]">
          {linkedTasks.map((tk) => (
            <div key={tk.id} className="flex items-center gap-3 py-3.5">
              <span className="w-[46px] shrink-0 text-[11px] font-bold text-[#232CE6] truncate">
                {tk.assignee === 'You'
                  ? data.userName.split(' ')[0]
                  : localizePerson(tk.assignee, locale)}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[14px] font-bold leading-snug truncate ${
                    tk.done ? 'line-through text-[#8B90A6]' : 'text-[#0C0C1A]'
                  }`}
                >
                  {tk.title}
                </p>
                <p className="text-[11.5px] font-medium text-[#8B90A6] mt-0.5">
                  {tk.dateKey ? formatShortDayLabel(tk.dateKey, locale) : dict.common.noTimeSet}
                </p>
              </div>
              <Checkbox
                checked={tk.done}
                onChange={() => toggleTaskDone(tk.id)}
                ariaLabel={tk.title}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
