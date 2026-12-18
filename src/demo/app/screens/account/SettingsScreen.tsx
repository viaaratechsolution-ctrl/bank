import React from 'react';
import {
  Bell,
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Lock,
  Shield,
  Star,
  Volume2,
} from 'lucide-react';
import { Toggle } from '../../components/Controls';
import {
  APPEARANCE_PRESETS,
  DEFAULT_REMINDER_TIME_PRESETS,
  LANGUAGE_PRESETS,
  TIME_FORMAT_PRESETS,
  WEEK_START_PRESETS,
} from '../../constants';
import { localizeOption } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { cycleValue, formatTime } from '../../utils/time';

export const SettingsScreen: React.FC = () => {
  const { data, nav, dict, locale, updateSettings } = useZekyStore();
  const s = data.settings;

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
        {dict.account.settings}
      </h1>

      {/* General */}
      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1">{dict.account.general}</p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        <button
          type="button"
          onClick={() =>
            updateSettings({ language: cycleValue(LANGUAGE_PRESETS, s.language) })
          }
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Globe className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.language}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizeOption(s.language, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            updateSettings({ appearance: cycleValue(APPEARANCE_PRESETS, s.appearance) })
          }
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Star className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.appearance}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizeOption(s.appearance, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            updateSettings({ weekStartsOn: cycleValue(WEEK_START_PRESETS, s.weekStartsOn) })
          }
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Calendar className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.weekStartsOn}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizeOption(s.weekStartsOn, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          data-demo-id="settings-time-format"
          onClick={() =>
            updateSettings({ timeFormat: cycleValue(TIME_FORMAT_PRESETS, s.timeFormat) })
          }
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Clock className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.timeFormat}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizeOption(s.timeFormat, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>
      </div>

      {/* Tasks */}
      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1">
        {dict.account.tasksSection}
      </p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        <button
          type="button"
          onClick={() =>
            updateSettings({
              defaultReminderTime: cycleValue(
                DEFAULT_REMINDER_TIME_PRESETS,
                s.defaultReminderTime
              ),
            })
          }
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Bell className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.defaultReminderTime}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93] tabular-nums">
            <span>{formatTime(s.defaultReminderTime, s.timeFormat, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <CheckSquare className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.hideFinishedTasks}</span>
          </span>
          <Toggle
            dataDemoId="settings-hide-finished"
            checked={s.hideFinishedTasks}
            onChange={() => updateSettings({ hideFinishedTasks: !s.hideFinishedTasks })}
            ariaLabel={dict.account.hideFinishedTasks}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Volume2 className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.soundOnDone}</span>
          </span>
          <Toggle
            checked={s.soundOnDone}
            onChange={() => updateSettings({ soundOnDone: !s.soundOnDone })}
            ariaLabel={dict.account.soundOnDone}
          />
        </div>
      </div>

      {/* Security */}
      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1">
        {dict.account.security}
      </p>
      <div className="divide-y divide-[#ECEEF5]">
        <button
          type="button"
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-default"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Lock className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.changePassword}</span>
          </span>
          <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-default"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Shield className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.signedInDevices}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{dict.account.twoDevices}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>
      </div>
    </div>
  );
};
