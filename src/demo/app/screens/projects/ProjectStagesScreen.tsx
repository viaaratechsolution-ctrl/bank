import React from 'react';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';
import { Checkbox, ChipsRow } from '../../components/Controls';
import { StageBlocksBar } from '../../components/ProgressSegments';
import { useZekyStore } from '../../store';

export const ProjectStagesScreen: React.FC = () => {
  const {
    data,
    nav,
    dict,
    getProjectStats,
    getStageStats,
    getSpaceName,
    toggleStageAllTasks,
    openStage,
  } = useZekyStore();

  const project =
    data.projects.find((p) => p.id === data.activeProjectId) || data.projects[0];

  if (!project) return null;

  const pStats = getProjectStats(project);

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3 shrink-0">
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

      <h1 className="text-[26px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight shrink-0">
        {project.title}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-3 shrink-0">
        {dict.projects.spacePeopleDue(getSpaceName(project.spaceId), project.peopleCount, project.dueDate)}
      </p>

      <ChipsRow
        items={[dict.projects.stages, dict.projects.board, dict.projects.timeline]}
        active={dict.projects.stages}
        dataDemoIdMap={{
          [dict.projects.stages]: 'project-view-stages',
          [dict.projects.board]: 'project-view-board',
          [dict.projects.timeline]: 'project-view-timeline',
        }}
        onSelect={(item) => {
          if (item === dict.projects.board) nav.replace('project-board');
          if (item === dict.projects.timeline) nav.replace('project-timeline');
        }}
        className="mb-4 shrink-0"
      />

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-4">
        <div className="rounded-[16px] bg-[#F3F4F8] p-3.5 mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[13px] font-bold text-[#0C0C1A]">
              {dict.projects.stagesDoneOf(pStats.stagesDone, pStats.stagesTotal)}
            </span>
            <span className="text-[12.5px] font-bold text-[#232CE6] tabular-nums">
              {pStats.pct}%
            </span>
          </div>
          <StageBlocksBar filled={pStats.stagesDone} total={Math.max(1, pStats.stagesTotal)} />
        </div>

        <div className="divide-y divide-[#ECEEF5]">
          {project.stages.map((st) => {
            const sStats = getStageStats(project.id, st.id);
            const allDone = sStats.total > 0 && sStats.done >= sStats.total;
            const inProgress = !allDone && sStats.done > 0;
            return (
              <div
                key={st.id}
                onClick={() => openStage(st.id)}
                className="flex items-center justify-between py-3.5 cursor-pointer hover:bg-[#F9FAFD] -mx-1 px-1 rounded-lg"
              >
                <button
                  type="button"
                  data-demo-id={`stage-row-${st.id}`}
                  onClick={() => openStage(st.id)}
                  className="text-start min-w-0 flex-1 cursor-pointer"
                >
                  <p className="text-[14.5px] font-bold text-[#0C0C1A] leading-snug">{st.title}</p>
                  <p
                    className={`text-[12px] font-medium mt-0.5 ${
                      inProgress ? 'text-[#232CE6]' : 'text-[#8B90A6]'
                    }`}
                  >
                    {dict.goals.tasksCountLabel(sStats.done, sStats.total)}
                    {inProgress
                      ? dict.projects.inProgressSuffix
                      : allDone
                        ? dict.projects.doneSuffix
                        : dict.projects.startsPrefix(st.startLabel)}
                  </p>
                </button>
                <Checkbox
                  checked={allDone}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleStageAllTasks(project.id, st.id);
                  }}
                  ariaLabel={st.title}
                />
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => nav.openSheet('new-stage')}
        className="w-full shrink-0 rounded-[14px] border-[1.5px] border-[#0C0C1A] bg-white py-3 text-[14px] font-bold text-[#0C0C1A] hover:bg-[#F3F4F8] transition-colors cursor-pointer"
      >
        {dict.projects.addStage}
      </button>
    </div>
  );
};
