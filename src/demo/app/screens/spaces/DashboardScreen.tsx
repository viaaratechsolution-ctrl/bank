import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { useZekyStore } from '../../store';
import { ZekyDashboardPeriod } from '../../types';

const PERIODS: ZekyDashboardPeriod[] = ['This week', 'Month', '3 months'];

export const DashboardScreen: React.FC = () => {
  const { data, nav, dict, setDashboardPeriod, getDashboardStats } = useZekyStore();
  const stats = getDashboardStats();

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3.5">
        {dict.spaces.dashboardTitle}
      </h1>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-4">
        {PERIODS.map((p) => {
          const isActive = p === data.dashboardPeriod;
          return (
            <button
              key={p}
              type="button"
              data-demo-id={`dash-period-${p}`}
              onClick={() => setDashboardPeriod(p)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors active:scale-95 cursor-pointer ${
                isActive
                  ? 'bg-[#232CE6] text-white'
                  : 'bg-[#F3F4F8] text-[#4E536E] hover:bg-[#E7E9F2]'
              }`}
            >
              {dict.spaces.dashboardPeriods[p]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-[18px] bg-[#070720] p-4 text-white">
          <p className="text-[36px] font-bold tracking-[-0.04em] leading-none tabular-nums">
            {stats.tasksDone}
          </p>
          <p className="text-[12px] font-medium text-[#A1A6C7] mt-2">{dict.spaces.tasksDoneLabel}</p>
        </div>
        <div className="rounded-[18px] bg-[#F3F4F8] p-4 text-[#0C0C1A]">
          <p className="text-[36px] font-bold tracking-[-0.04em] leading-none tabular-nums">
            {stats.onTimePct}%
          </p>
          <p className="text-[12px] font-medium text-[#767B93] mt-2">{dict.spaces.finishedOnTime}</p>
        </div>
        <div className="rounded-[18px] bg-[#F3F4F8] p-4 text-[#0C0C1A]">
          <p className="text-[22px] font-bold leading-none tabular-nums">
            {stats.overdue}
          </p>
          <p className="text-[12px] font-medium text-[#767B93] mt-1.5">{dict.spaces.overdueLabel}</p>
        </div>
        <div className="rounded-[18px] bg-[#F3F4F8] p-4 text-[#0C0C1A]">
          <p className="text-[22px] font-bold leading-none tabular-nums">
            {stats.meetingsRecorded}
          </p>
          <p className="text-[12px] font-medium text-[#767B93] mt-1.5">{dict.spaces.meetingsRecorded}</p>
        </div>
      </div>

      <div className="mb-5">
        <p className="text-[12.5px] font-semibold text-[#767B93] mb-3">{dict.spaces.donePerDay}</p>
        <div className="flex items-end justify-between gap-2.5 h-[108px] px-1">
          {stats.bars.map((b, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-2">
              <div className="w-full flex items-end justify-center flex-1">
                <div
                  className="w-full max-w-[30px] rounded-[7px] transition-all duration-300"
                  style={{
                    height: `${b.pct}%`,
                    backgroundColor: b.active ? '#232CE6' : '#ECEEFF',
                  }}
                />
              </div>
              <span
                className={`text-[11px] font-bold ${
                  b.active ? 'text-[#232CE6]' : 'text-[#8B90A6]'
                }`}
              >
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[12.5px] font-semibold text-[#767B93] mb-1.5">{dict.common.team}</p>
        <div className="divide-y divide-[#ECEEF5]">
          {stats.team.map((m) => (
            <div key={m.id} className="flex items-center justify-between py-3">
              <span className="text-[14px] font-bold text-[#0C0C1A]">{m.name}</span>
              <span className="text-[12.5px] font-medium text-[#8B90A6] tabular-nums">
                {dict.spaces.doneCount(m.done)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
