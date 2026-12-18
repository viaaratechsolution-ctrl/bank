import React from 'react';
import { BarChart3, ChevronLeft, ChevronRight, Shield, Users } from 'lucide-react';
import { useZekyStore } from '../../store';

export const OrgMekkScreen: React.FC = () => {
  const { data, nav, dict } = useZekyStore();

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

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {data.company}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-5">
        {dict.spaces.seatsCount(
          data.spaces.length,
          data.pack.divisions.reduce((a, b) => a + b.members, 0)
        )}
      </p>

      <div className="grid grid-cols-2 gap-2.5 mb-5">
        <button
          type="button"
          data-demo-id="org-roles-row"
          onClick={() => nav.push('roles')}
          className="rounded-[16px] bg-[#F3F4F8] p-4 text-start hover:bg-[#EBEDF5] active:scale-[0.98] transition-all cursor-pointer"
        >
          <Shield className="size-[20px] text-[#232CE6] mb-3 stroke-[2]" />
          <p className="text-[14.5px] font-bold text-[#0C0C1A]">{dict.spaces.roles}</p>
          <p className="text-[11.5px] font-medium text-[#767B93] mt-0.5">
            {dict.spaces.permsAccess}
          </p>
        </button>

        <button
          type="button"
          data-demo-id="org-dashboard-row"
          onClick={() => nav.push('dashboard')}
          className="rounded-[16px] bg-[#070720] p-4 text-start text-white active:scale-[0.98] transition-all cursor-pointer"
        >
          <BarChart3 className="size-[20px] text-[#8E98FF] mb-3 stroke-[2]" />
          <p className="text-[14.5px] font-bold">{dict.spaces.dashboard}</p>
          <p className="text-[11.5px] font-medium text-[#A1A6C7] mt-0.5">
            {dict.spaces.liveTeamNumbers}
          </p>
        </button>
      </div>

      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1.5">{dict.spaces.divisions}</p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        {data.pack.divisions.map((div) => (
          <div key={div.id} className="flex items-center justify-between py-3.5">
            <div>
              <p className="text-[14.5px] font-bold text-[#0C0C1A]">{div.name}</p>
              <p className="text-[12px] font-medium text-[#8B90A6]">{div.subtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#767B93]">
              <Users className="size-3.5" />
              <span>{div.members}</span>
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="w-full flex items-center justify-between rounded-[14px] border border-[#ECEEF5] px-4 py-3 text-[14px] font-semibold text-[#232CE6] active:bg-[#F9FAFD] cursor-default"
      >
        <span>{dict.spaces.addCompany}</span>
        <ChevronRight className="size-4 rtl:rotate-180" />
      </button>
    </div>
  );
};
