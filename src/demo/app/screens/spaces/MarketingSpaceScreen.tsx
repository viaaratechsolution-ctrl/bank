import React from 'react';
import {
  ChevronLeft,
  Layers,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Target,
  Users,
} from 'lucide-react';
import { Checkbox } from '../../components/Controls';
import { BlockProgressGrid } from '../../components/ProgressSegments';
import { HoldToTalkPill } from '../../components/TabBar';
import { useZekyStore, isTaskOverdue } from '../../store';
import { localizePerson } from '../../i18n/phoneDict';
import { ZekyBaseScreenId } from '../../types';
import { formatShortDayLabel, formatTime } from '../../utils/time';

export const MarketingSpaceScreen: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    toggleTaskDone,
    openTaskDetail,
    getSpaceStats,
  } = useZekyStore();

  const tiles: {
    label: string;
    icon: React.FC<{ className?: string }>;
    target: ZekyBaseScreenId;
  }[] = [
    { label: dict.spaces.people, icon: Users, target: 'people' },
    { label: dict.spaces.meetings, icon: Mic, target: 'meetings' },
    { label: dict.spaces.goals, icon: Target, target: 'goals' },
    { label: dict.spaces.projects, icon: Layers, target: 'projects' },
    { label: dict.spaces.chatTile, icon: MessageCircle, target: 'chat-empty' }, // Per B3: opens empty Chat screen
  ];

  const space =
    data.spaces.find((s) => s.id === data.activeSpaceId) || data.spaces[0];
  const stats = getSpaceStats(space.id);
  const segTotal = Math.min(24, Math.max(1, stats.total));
  const segFilled =
    stats.total > 0 ? Math.round((stats.done / stats.total) * segTotal) : 0;

  const spaceTasks = data.tasks.filter((t) => t.spaceId === space.id).slice(0, 6);
  const timeFmt = data.settings.timeFormat;

  return (
    <div className="relative flex flex-1 min-h-0 flex-col bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-2 pb-24">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            data-demo-id="nav-back"
            aria-label={dict.common.back}
            onClick={nav.pop}
            className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
          </button>
          <button
            type="button"
            aria-label={dict.spaces.organization}
            onClick={() => nav.push('org-mekk')}
            className="p-1 -me-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
          >
            <MoreHorizontal className="size-[22px] stroke-[2]" />
          </button>
        </div>

        <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
          {space.name}
        </h1>
        <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">
          {dict.spaces.inCompanyDone(space.peopleCount, data.company, stats.done, stats.total)}
        </p>

        <BlockProgressGrid filled={segFilled} total={segTotal} className="mb-4" />

        <div className="grid grid-cols-4 gap-2 mb-5">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.target}
                type="button"
                onClick={() => nav.push(tile.target)}
                className="flex flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[#F3F4F8] py-3 px-1 hover:bg-[#E9ECF5] active:scale-95 transition-all cursor-pointer"
              >
                <Icon className="size-[19px] text-[#232CE6] stroke-[2]" />
                <span className="text-[11px] font-semibold text-[#0C0C1A]">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="text-[12.5px] font-semibold text-[#767B93]">
            {dict.spaces.todayInSpace(space.name)}
          </span>
          <span className="text-[12.5px] font-bold text-[#232CE6] cursor-default">
            {dict.home.seeAll}
          </span>
        </div>

        <div className="divide-y divide-[#ECEEF5]">
          {spaceTasks.length === 0 ? (
            <p className="text-[13px] font-medium text-[#8B90A6] py-6 text-center">
              {dict.common.nothingHere}
            </p>
          ) : (
            spaceTasks.map((task) => {
              const late = isTaskOverdue(task);
              const subText = task.done
                ? dict.common.done
                : late
                  ? dict.common.lateSinceYesterday
                  : task.dateKey === '2026-12-02' && task.time
                    ? formatTime(task.time, timeFmt, locale)
                    : task.dateKey
                      ? formatShortDayLabel(task.dateKey, locale)
                      : dict.common.any;
              return (
                <div
                  key={task.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openTaskDetail(task.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openTaskDetail(task.id);
                  }}
                  className="flex items-center gap-3 py-3 active:bg-[#F9FAFD] cursor-pointer"
                >
                  <span
                    className={`w-[42px] shrink-0 text-[11px] font-bold ${
                      late ? 'text-[#C83E37]' : 'text-[#232CE6]'
                    }`}
                  >
                    {localizePerson(task.assignee === 'You' ? 'Sara' : task.assignee, locale)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[14px] font-bold leading-snug ${
                        task.done ? 'line-through text-[#8B90A6]' : 'text-[#0C0C1A]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p
                      className={`text-[11.5px] font-medium mt-0.5 ${
                        late ? 'text-[#C83E37]' : 'text-[#8B90A6]'
                      }`}
                    >
                      {subText}
                    </p>
                  </div>
                  <Checkbox
                    checked={task.done}
                    onChange={(e) => {
                      e.stopPropagation();
                      toggleTaskDone(task.id);
                    }}
                    ariaLabel={task.title}
                  />
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <div className="pointer-events-auto">
          <HoldToTalkPill onClick={() => nav.push('listening')} />
        </div>
      </div>
    </div>
  );
};
