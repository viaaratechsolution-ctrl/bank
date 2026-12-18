import React from 'react';
import { ChevronLeft, Flag, MoreHorizontal } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { useZekyStore } from '../../store';

export const ProjectTimelineScreen: React.FC = () => {
  const { data, nav, dict, locale, getSpaceName, getStageStats, openStage } = useZekyStore();
  const project =
    data.projects.find((p) => p.id === data.activeProjectId) || data.projects[0];

  if (!project) return null;

  const activeStage =
    project.stages.find((st) => {
      const s = getStageStats(project.id, st.id);
      return s.total > 0 && s.done < s.total;
    }) || project.stages[0];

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
        <MoreHorizontal className="size-[22px] text-[#0C0C1A] stroke-[2]" />
      </div>

      <h1 className="text-[26px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {project.title}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-3">
        {dict.projects.spacePeopleDue(getSpaceName(project.spaceId), project.peopleCount, project.dueDate)}
      </p>

      <ChipsRow
        items={[dict.projects.stages, dict.projects.board, dict.projects.timeline]}
        active={dict.projects.timeline}
        dataDemoIdMap={{
          [dict.projects.stages]: 'project-view-stages',
          [dict.projects.board]: 'project-view-board',
          [dict.projects.timeline]: 'project-view-timeline',
        }}
        onSelect={(item) => {
          if (item === dict.projects.stages) nav.replace('project-stages');
          if (item === dict.projects.board) nav.replace('project-board');
        }}
        className="mb-5"
      />

      <div className="space-y-2.5 mb-5">
        {project.stages.map((st) => {
          const sStats = getStageStats(project.id, st.id);
          const allDone = sStats.total > 0 && sStats.done >= sStats.total;
          const isCurrent = activeStage?.id === st.id && !allDone;
          const bgClass = isCurrent
            ? 'bg-[#232CE6] text-white'
            : allDone
              ? 'bg-[#F3F4F8] text-[#767B93]'
              : 'bg-[#ECEEFF] text-[#232CE6]';
          const subClass = isCurrent
            ? 'text-white/80'
            : allDone
              ? 'text-[#8B90A6]'
              : 'text-[#5A62D6]';

          return (
            <div key={st.id} className="flex items-start gap-3">
              <span className="w-[46px] shrink-0 text-[11px] font-medium text-[#8B90A6] pt-3 tabular-nums">
                {st.startLabel}
              </span>
              <button
                type="button"
                onClick={() => openStage(st.id)}
                className={`flex-1 text-start rounded-[14px] px-4 py-3 cursor-pointer transition-colors ${bgClass}`}
              >
                <p className="text-[14.5px] font-bold leading-snug">{st.title}</p>
                <p className={`text-[11.5px] font-medium mt-0.5 ${subClass}`}>
                  {st.dateRange}
                  {allDone
                    ? dict.projects.doneSuffix
                    : isCurrent
                      ? `${locale === 'ar' ? '، ' : ', '}${dict.common.tasksDoneOf(sStats.done, sStats.total)}`
                      : ''}
                </p>
              </button>
            </div>
          );
        })}
      </div>

      {activeStage && (
        <div className="flex items-center gap-2 rounded-[12px] bg-[#ECEEFF] px-3.5 py-2.5">
          <Flag className="size-[15px] text-[#232CE6] stroke-[2] shrink-0" />
          <span className="text-[12.5px] font-bold text-[#232CE6]">
            {dict.projects.runningNow(activeStage.title)}
          </span>
        </div>
      )}
    </div>
  );
};
