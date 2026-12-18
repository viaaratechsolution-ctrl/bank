import React from 'react';
import {
  Bell,
  Calendar,
  ChevronRight,
  Gift,
  HelpCircle,
  LogOut,
  Mic,
  Settings,
  Shield,
  User,
} from 'lucide-react';
import { HoldToTalkPill } from '../../components/TabBar';
import { useZekyStore } from '../../store';

export const AccountScreen: React.FC = () => {
  const { data, nav, dict } = useZekyStore();
  const calConnected =
    data.calendar.phoneOn || data.calendar.googleOn || data.calendar.outlookOn;

  return (
    <div className="relative flex flex-1 min-h-0 flex-col bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-3 pb-24">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="min-w-0">
            <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight truncate">
              {data.userName}
            </h1>
            <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 truncate">
              {dict.account.roleAtCompany(data.userRole, data.company)}
            </p>
          </div>
          <button
            type="button"
            data-demo-id="account-settings-row"
            aria-label={dict.account.settings}
            onClick={() => nav.push('settings')}
            className="p-1.5 rounded-lg text-[#0C0C1A] hover:bg-[#F3F4F8] active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <Settings className="size-[20px] stroke-[2]" />
          </button>
        </div>

        {/* Teams plan dark card */}
        <div className="flex items-center justify-between gap-3 rounded-[16px] bg-[#070720] px-4 py-4 mb-4 text-white">
          <div>
            <p className="text-[15px] font-bold leading-snug">{dict.account.teamsPlanTitle}</p>
            <p className="text-[11.5px] font-medium text-[#A1A6C7] mt-0.5">
              {dict.account.teamsPlanSub}
            </p>
          </div>
          <button
            type="button"
            className="rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#0C0C1A] active:scale-95 transition-transform cursor-default"
          >
            {dict.account.manage}
          </button>
        </div>

        {/* Menu rows */}
        <div className="divide-y divide-[#ECEEF5] border-b border-[#ECEEF5]">
          <button
            type="button"
            onClick={() => nav.push('my-details')}
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <User className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.account.myDetails}</span>
            </span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </button>

          <button
            type="button"
            onClick={() => nav.push('your-voice')}
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <Mic className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.account.yourVoice}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[12.5px] font-bold text-[#232CE6]">
                {data.voice.voicePrintActive ? dict.account.onLabel : dict.account.offLabel}
              </span>
              <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => nav.push('connect-calendar')}
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <Calendar className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.calendar.title}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[12.5px] font-medium text-[#8B90A6]">
                {calConnected ? dict.calendar.connected : dict.calendar.notConnected}
              </span>
              <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
            </span>
          </button>

          <button
            type="button"
            data-demo-id="account-notifications-row"
            onClick={() => nav.push('notifications')}
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <Bell className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.account.notifications}</span>
            </span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </button>

          <button
            type="button"
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-default"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <Gift className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.account.inviteFriends}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[12px] font-bold text-[#232CE6]">
                {dict.account.freeMonth}
              </span>
              <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => nav.push('help')}
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <HelpCircle className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.account.help}</span>
            </span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </button>

          <button
            type="button"
            onClick={() => nav.push('privacy')}
            className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#0C0C1A]">
              <Shield className="size-[18px] text-[#232CE6] stroke-[2]" />
              <span>{dict.account.privacy}</span>
            </span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </button>
        </div>

        <button
          type="button"
          className="mt-4 inline-flex items-center gap-3 py-2 text-[14.5px] font-semibold text-[#C83E37] active:opacity-70 cursor-default"
        >
          <LogOut className="size-[18px] stroke-[2] rtl:rotate-180" />
          <span>{dict.account.logOut}</span>
        </button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <div className="pointer-events-auto">
          <HoldToTalkPill onClick={() => nav.push('listening')} />
        </div>
      </div>
    </div>
  );
};
