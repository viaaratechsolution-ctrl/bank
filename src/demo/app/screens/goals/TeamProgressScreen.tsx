import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { ProgressSegments } from '../../components/ProgressSegments';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';

export const TeamProgressScreen: React.FC = () => {
  const { nav, dict, locale, getDashboardStats } = useZekyStore();
  const dash = getDashboardStats();
  const totals = [16, 14, 14, 10, 12];
  const streakDays = [7, 5, 4, 6, 2];

  const totalDone = dash.team.reduce((acc, m) => acc + m.done, 0);

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {dict.goals.teamProgress}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">
        {dict.goals.teamProgressDesc(totalDone)}
      </p>

      <div className="space-y-3">
        {dash.team.map((m, idx) => {
          const target = Math.max(m.done, totals[idx % totals.length]);
          return (
            <div key={m.id} className="rounded-[16px] bg-[#F3F4F8] px-4 py-3.5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <p className="text-[15px] font-bold text-[#0C0C1A] leading-snug">
                    {localizePerson(m.name, locale)}
                  </p>
                  <p className="text-[12px] font-medium text-[#767B93] mt-0.5">
                    {dict.goals.tasksCountLabel(m.done, target)}
                  </p>
                </div>
                <span className="text-[11.5px] font-bold text-[#232CE6] whitespace-nowrap pt-0.5">
                  {dict.goals.daysInRow(streakDays[idx % streakDays.length])}
                </span>
              </div>
              <ProgressSegments filled={m.done} total={target} height={8} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
