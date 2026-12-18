import React from 'react';
import {
  Bell,
  ChevronLeft,
  Clock,
  MessageCircle,
  Mic,
  Moon,
  Sun,
  Target,
  UserCheck,
} from 'lucide-react';
import { Toggle } from '../../components/Controls';
import { useZekyStore } from '../../store';
import { formatTime } from '../../utils/time';

export const NotificationsScreen: React.FC = () => {
  const { data, nav, dict, locale, toggleNotification } = useZekyStore();
  const n = data.notifications;
  const fmt = data.settings.timeFormat;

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

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-4">
        {dict.account.notifications}
      </h1>

      <div className="flex items-center justify-between py-3 border-b border-[#ECEEF5] mb-5">
        <div>
          <p className="text-[14.5px] font-bold text-[#0C0C1A]">{dict.account.notifAll}</p>
          <p className="text-[11.5px] font-medium text-[#8B90A6] mt-0.5">
            {dict.account.turnEverythingOff}
          </p>
        </div>
        <Toggle
          checked={n.all}
          onChange={() => toggleNotification('all')}
          ariaLabel={dict.account.notifAll}
        />
      </div>

      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1">
        {dict.account.tellMeWhen}
      </p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Clock className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.notifTaskDue}</span>
          </span>
          <Toggle
            checked={n.taskDue}
            onChange={() => toggleNotification('taskDue')}
            ariaLabel={dict.account.notifTaskDue}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <UserCheck className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.notifAssigned}</span>
          </span>
          <Toggle
            checked={n.assigned}
            onChange={() => toggleNotification('assigned')}
            ariaLabel={dict.account.notifAssigned}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <MessageCircle className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.notifNewMessage}</span>
          </span>
          <Toggle
            checked={n.newMessage}
            onChange={() => toggleNotification('newMessage')}
            ariaLabel={dict.account.notifNewMessage}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Mic className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.notifMeetingReady}</span>
          </span>
          <Toggle
            checked={n.meetingReady}
            onChange={() => toggleNotification('meetingReady')}
            ariaLabel={dict.account.notifMeetingReady}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Target className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.notifGoalMoves}</span>
          </span>
          <Toggle
            dataDemoId="notif-goal-moves"
            checked={n.goalMoves}
            onChange={() => toggleNotification('goalMoves')}
            ariaLabel={dict.account.notifGoalMoves}
          />
        </div>
      </div>

      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1">
        {dict.account.quietHours}
      </p>
      <div className="divide-y divide-[#ECEEF5]">
        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3">
            <Moon className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>
              <span className="block text-[14px] font-semibold text-[#0C0C1A]">
                {dict.account.notifDnd}
              </span>
              <span className="block text-[11.5px] font-medium text-[#8B90A6]">
                {dict.account.fromToTime(
                  formatTime('22:00', fmt, locale),
                  formatTime('07:00', fmt, locale)
                )}
              </span>
            </span>
          </span>
          <Toggle
            checked={n.doNotDisturb}
            onChange={() => toggleNotification('doNotDisturb')}
            ariaLabel={dict.account.notifDnd}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3">
            <Sun className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>
              <span className="block text-[14px] font-semibold text-[#0C0C1A]">
                {dict.account.notifMorningBrief}
              </span>
              <span className="block text-[11.5px] font-medium text-[#8B90A6]">
                {dict.account.todaysTasksAt(formatTime('08:00', fmt, locale))}
              </span>
            </span>
          </span>
          <Toggle
            checked={n.morningBrief}
            onChange={() => toggleNotification('morningBrief')}
            ariaLabel={dict.account.notifMorningBrief}
          />
        </div>
      </div>
    </div>
  );
};
