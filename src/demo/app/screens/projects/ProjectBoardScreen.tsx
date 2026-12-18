import React from 'react';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';
import { Checkbox, ChipsRow } from '../../components/Controls';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { formatShortDayLabel } from '../../utils/time';
import { ZekyBoardColumn } from '../../types';

const COLUMN_DEFS: { id: ZekyBoardColumn; width: string }[] = [
  { id: 'todo', width: 'w-[244px]' },
  { id: 'doing', width: 'w-[224px]' },
  { id: 'done', width: 'w-[224px]' },
];

export const ProjectBoardScreen: React.FC = () => {
  const {
    data,
    nav,
    dict,
    locale,
    getSpaceName,
    advanceBoardTask,
    openNewTaskSheet,
    openTaskDetail,
  } = useZekyStore();

  const project =
    data.projects.find((p) => p.id === data.activeProjectId) || data.projects[0];

  if (!project) return null;

  const projectTasks = data.tasks.filter((t) => t.projectId === project.id);

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white pt-2 pb-6">
      <div className="px-5 shrink-0">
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
          active={dict.projects.board}
          dataDemoIdMap={{
            [dict.projects.stages]: 'project-view-stages',
            [dict.projects.board]: 'project-view-board',
            [dict.projects.timeline]: 'project-view-timeline',
          }}
          onSelect={(item) => {
            if (item === dict.projects.stages) nav.replace('project-stages');
            if (item === dict.projects.timeline) nav.replace('project-timeline');
          }}
          className="mb-4"
        />
      </div>

      <div className="flex-1 min-h-0 overflow-x-auto no-scrollbar px-5">
        <div className="flex items-start gap-3 w-max pb-4">
          {COLUMN_DEFS.map((col) => {
            const cards = projectTasks.filter((t) => {
              const c: ZekyBoardColumn = t.boardColumn ?? (t.done ? 'done' : 'todo');
              return c === col.id;
            });
            return (
              <div
                key={col.id}
                className={`${col.width} shrink-0 rounded-[18px] bg-[#F3F4F8] p-3`}
              >
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <span className="text-[13.5px] font-bold text-[#0C0C1A]">
                    {dict.projects.boardCols[col.id]}
                  </span>
                  <span className="text-[12px] font-semibold text-[#8B90A6] tabular-nums">
                    {cards.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {cards.length === 0 && (
                    <p className="text-[12px] font-medium text-[#8B90A6] px-1 py-3">
                      {dict.common.nothingHere}
                    </p>
                  )}
                  {cards.map((c) => (
                    <div
                      key={c.id}
                      data-demo-id={`board-card-${c.id}`}
                      onClick={() => openTaskDetail(c.id)}
                      className="flex items-start justify-between gap-2 rounded-[12px] bg-white p-3 shadow-xs cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p
                          className={`text-[13.5px] font-bold leading-snug ${
                            c.done ? 'line-through text-[#8B90A6]' : 'text-[#0C0C1A]'
                          }`}
                        >
                          {c.title}
                        </p>
                        <p className="text-[11.5px] font-medium text-[#8B90A6] mt-0.5">
                          {localizePerson(c.assignee, locale)}
                          {locale === 'ar' ? '، ' : ', '}
                          {c.dateKey ? formatShortDayLabel(c.dateKey, locale) : dict.common.any}
                        </p>
                      </div>
                      <Checkbox
                        dataDemoId={`board-check-${c.id}`}
                        checked={c.done}
                        onChange={(e) => {
                          e.stopPropagation();
                          advanceBoardTask(c.id);
                        }}
                        ariaLabel={c.title}
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openNewTaskSheet({
                      projectId: project.id,
                      stageId: project.stages[0]?.id,
                      spaceId: project.spaceId,
                    })
                  }
                  className="mt-3 px-1 text-[12.5px] font-bold text-[#232CE6] cursor-pointer"
                >
                  {dict.home.addTask}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
