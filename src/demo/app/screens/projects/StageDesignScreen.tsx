import React from 'react';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';
import { Checkbox } from '../../components/Controls';
import { ProgressSegments } from '../../components/ProgressSegments';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { formatShortDayLabel } from '../../utils/time';

export const StageDesignScreen: React.FC = () => {
  const { data, nav, dict, locale, getStageStats, toggleTaskDone, openTaskDetail } =
    useZekyStore();

  const project =
    data.projects.find((p) => p.id === data.activeProjectId) || data.projects[0];
  const stage =
    project?.stages.find((s) => s.id === data.activeStageId) || project?.stages[0];

  if (!project || !stage) return null;

  const stats = getStageStats(project.id, stage.id);
  const stageTasks = data.tasks.filter(
    (t) => t.projectId === project.id && t.stageId === stage.id
  );
  const todo = stageTasks.filter((t) => !t.done);
  const done = stageTasks.filter((t) => t.done);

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
        <span className="text-[13.5px] font-bold text-[#0C0C1A] truncate max-w-[180px]">
          {project.title}
        </span>
        <MoreHorizontal className="size-[22px] text-[#0C0C1A] stroke-[2]" />
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {stage.title}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">
        {dict.projects.ownerLabel(stage.dateRange, localizePerson(stage.owner, locale))}
      </p>

      <div className="rounded-[16px] bg-[#F3F4F8] p-3.5 mb-5">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[13px] font-bold text-[#0C0C1A]">
            {dict.goals.tasksCountLabel(stats.done, stats.total)}
          </span>
          <span className="text-[12.5px] font-bold text-[#232CE6] tabular-nums">
            {stats.pct}%
          </span>
        </div>
        <ProgressSegments
          filled={stats.done}
          total={Math.max(1, stats.total)}
          height={14}
        />
      </div>

      <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">
        {dict.projects.boardCols.todo}
      </p>
      {todo.length === 0 ? (
        <p className="text-[12.5px] text-[#8B90A6] py-3 mb-4">{dict.common.nothingHere}</p>
      ) : (
        <div className="divide-y divide-[#ECEEF5] mb-5">
          {todo.map((t) => (
            <div key={t.id} className="flex items-center gap-3 py-3.5">
              <span className="w-[46px] shrink-0 text-[11px] font-bold text-[#232CE6] truncate">
                {localizePerson(t.assignee, locale)}
              </span>
              <button
                type="button"
                onClick={() => openTaskDetail(t.id)}
                className="min-w-0 flex-1 text-start cursor-pointer"
              >
                <p className="text-[14px] font-bold leading-snug text-[#0C0C1A] truncate">
                  {t.title}
                </p>
                <p className="text-[11.5px] font-medium text-[#8B90A6] mt-0.5">
                  {t.dateKey ? formatShortDayLabel(t.dateKey, locale) : dict.common.noTimeSet}
                </p>
              </button>
              <Checkbox
                dataDemoId={`stage-task-toggle-${t.id}`}
                checked={t.done}
                onChange={() => toggleTaskDone(t.id)}
                ariaLabel={t.title}
              />
            </div>
          ))}
        </div>
      )}

      <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">
        {dict.projects.boardCols.done}
      </p>
      {done.length === 0 ? (
        <p className="text-[12.5px] text-[#8B90A6] py-3">{dict.common.nothingHere}</p>
      ) : (
        <div className="divide-y divide-[#ECEEF5]">
          {done.map((t) => (
            <div key={t.id} className="flex items-center gap-3 py-3.5">
              <span className="w-[46px] shrink-0 text-[11px] font-bold text-[#232CE6] truncate">
                {localizePerson(t.assignee, locale)}
              </span>
              <button
                type="button"
                onClick={() => openTaskDetail(t.id)}
                className="min-w-0 flex-1 text-start cursor-pointer"
              >
                <p className="text-[14px] font-bold leading-snug text-[#767B93] line-through truncate">
                  {t.title}
                </p>
              </button>
              <Checkbox
                dataDemoId={`stage-task-toggle-${t.id}`}
                checked={t.done}
                onChange={() => toggleTaskDone(t.id)}
                ariaLabel={t.title}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
