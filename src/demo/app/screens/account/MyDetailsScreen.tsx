import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useZekyStore } from '../../store';

export const MyDetailsScreen: React.FC = () => {
  const { data, nav, dict, saveProfile } = useZekyStore();
  const [userName, setUserName] = useState(data.userName);
  const [userEmail, setUserEmail] = useState(data.userEmail);
  const [userPhone, setUserPhone] = useState(data.userPhone);
  const [userRole, setUserRole] = useState(data.userRole);
  const [company, setCompany] = useState(data.company);

  const handleSave = () => {
    saveProfile({ userName, userEmail, userPhone, userRole, company });
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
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
          onClick={handleSave}
          className="text-[14px] font-bold text-[#232CE6] active:opacity-70 cursor-pointer"
        >
          {dict.common.save}
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-5">
        {dict.account.myDetails}
      </h1>

      <div className="space-y-4">
        <div>
          <label className="block text-[11.5px] font-semibold text-[#767B93] mb-1.5">
            {dict.account.nameLabel}
          </label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full rounded-[12px] border-[1.75px] border-[#232CE6] bg-white px-4 py-3 text-[14.5px] font-semibold text-[#0C0C1A] text-start focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-semibold text-[#767B93] mb-1.5">
            {dict.account.emailLabel}
          </label>
          <input
            type="email"
            dir="ltr"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            className="w-full rounded-[12px] bg-[#F3F4F8] px-4 py-3 text-[14.5px] font-medium text-[#0C0C1A] text-start focus:outline-none focus:ring-2 focus:ring-[#232CE6]/30"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-semibold text-[#767B93] mb-1.5">
            {dict.account.phoneLabel}
          </label>
          <input
            type="tel"
            dir="ltr"
            value={userPhone}
            onChange={(e) => setUserPhone(e.target.value)}
            className="w-full rounded-[12px] bg-[#F3F4F8] px-4 py-3 text-[14.5px] font-medium text-[#0C0C1A] text-start focus:outline-none focus:ring-2 focus:ring-[#232CE6]/30"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-semibold text-[#767B93] mb-1.5">
            {dict.account.roleLabel}
          </label>
          <input
            type="text"
            value={userRole}
            onChange={(e) => setUserRole(e.target.value)}
            className="w-full rounded-[12px] bg-[#F3F4F8] px-4 py-3 text-[14.5px] font-medium text-[#0C0C1A] text-start focus:outline-none focus:ring-2 focus:ring-[#232CE6]/30"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-semibold text-[#767B93] mb-1.5">
            {dict.account.companyLabel}
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-[12px] bg-[#F3F4F8] px-4 py-3 text-[14.5px] font-medium text-[#0C0C1A] text-start focus:outline-none focus:ring-2 focus:ring-[#232CE6]/30"
          />
        </div>
      </div>

      <button
        type="button"
        className="mt-auto pt-8 text-center text-[13px] font-semibold text-[#C83E37] active:opacity-70 cursor-default"
      >
        {dict.account.deleteAccount}
      </button>
    </div>
  );
};
