import React from 'react';
import { ChevronRight, Link2, Plus, User } from 'lucide-react';
import { ProgressSegments } from '../../components/ProgressSegments';
import { HoldToTalkPill } from '../../components/TabBar';
import { useZekyStore } from '../../store';

export const SpacesListScreen: React.FC = () => {
  const {
    data,
    nav,
    dict,
    setActiveSpaceId,
    getSpaceStats,
    getPersonalTaskCount,
    setTasksTab,
  } = useZekyStore();

  const personalCount = getPersonalTaskCount();

  return (
    <div className="relative flex flex-1 min-h-0 flex-col bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-3 pb-24">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-none">
            {dict.spaces.title}
          </h1>
          <div className="flex items-center gap-3 text-[#0C0C1A]">
            <button
              type="button"
              aria-label={dict.spaces.joinASpace}
              onClick={() => nav.openSheet('join-space')}
              className="p-1.5 rounded-lg hover:bg-[#F3F4F8] active:scale-95 transition-all cursor-pointer"
            >
              <Link2 className="size-[20px] stroke-[2]" />
            </button>
            <button
              type="button"
              aria-label={dict.spaces.newSpace}
              onClick={() => nav.openSheet('new-space')}
              className="p-1.5 rounded-lg hover:bg-[#F3F4F8] active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="size-[22px] stroke-[2.2]" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {data.spaces.map((sp) => {
            const stats = getSpaceStats(sp.id);
            const segTotal = Math.min(24, Math.max(1, stats.total));
            const segFilled =
              stats.total > 0 ? Math.round((stats.done / stats.total) * segTotal) : 0;
            return (
              <div
                key={sp.id}
                data-demo-id={`space-${sp.id}`}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveSpaceId(sp.id);
                  nav.push('space-marketing');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveSpaceId(sp.id);
                    nav.push('space-marketing');
                  }
                }}
                className="rounded-[16px] bg-[#F3F4F8] px-4 py-3.5 transition-all hover:bg-[#EBEDF5] active:scale-[0.99] cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-[16px] font-bold text-[#0C0C1A] leading-snug">
                      {sp.name}
                    </p>
                    <p className="text-[12px] font-medium text-[#767B93] mt-0.5">
                      {dict.common.peopleCount(sp.peopleCount)}
                    </p>
                  </div>
                  <span className="text-[12px] font-bold text-[#232CE6] tabular-nums whitespace-nowrap pt-0.5">
                    {dict.common.tasksDoneOf(stats.done, stats.total)}
                  </span>
                </div>
                <ProgressSegments filled={segFilled} total={segTotal} height={7} />
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <p className="text-[12px] font-semibold text-[#767B93] mb-2">{dict.spaces.justYou}</p>
          <button
            type="button"
            onClick={() => {
              setTasksTab('Today');
              nav.push('tasks');
            }}
            className="w-full flex items-center justify-between py-2.5 border-b border-[#ECEEF5] active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-[#0C0C1A]">
              <User className="size-[17px] text-[#767B93] stroke-[1.9]" />
              <span>{dict.spaces.myPersonalTasks}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#767B93]">
              <span className="tabular-nums">{dict.common.tasksCount(personalCount)}</span>
              <ChevronRight className="size-3.5 rtl:rotate-180" />
            </span>
          </button>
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
