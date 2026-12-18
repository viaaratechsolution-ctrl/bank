import React from 'react';
import { Calendar, ChevronLeft, Smartphone } from 'lucide-react';
import { Checkbox, Toggle } from '../../components/Controls';
import { useZekyStore } from '../../store';

export const ConnectCalendarScreen: React.FC = () => {
  const { data, nav, dict, toggleCalendarField, toggleVisibleCalendar } = useZekyStore();
  const { phoneOn, googleOn, outlookOn, addZekyOn, visible } = data.calendar;
  const visibleCount = (visible.work ? 1 : 0) + (visible.personal ? 1 : 0) + (visible.holidays ? 1 : 0);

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

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-[1.12] mb-2">
        {dict.calendar.connectYourCalendar}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] leading-relaxed mb-5">
        {dict.calendar.connectBody}
      </p>

      <div className="divide-y divide-[#ECEEF5] mb-6">
        <div className="flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <Smartphone className="size-[19px] text-[#232CE6] stroke-[1.9]" />
            <div>
              <p className="text-[14px] font-bold text-[#0C0C1A] leading-snug">
                {dict.calendar.phoneCalendar}
              </p>
              <p
                className={`text-[11.5px] ${
                  phoneOn ? 'font-semibold text-[#232CE6]' : 'font-medium text-[#8B90A6]'
                }`}
              >
                {phoneOn
                  ? dict.calendar.connectedCount(visibleCount || 3)
                  : dict.calendar.notConnected}
              </p>
            </div>
          </div>
          <Toggle
            checked={phoneOn}
            onChange={() => toggleCalendarField('phoneOn')}
            ariaLabel={dict.calendar.phoneCalendar}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <Calendar className="size-[19px] text-[#232CE6] stroke-[1.9]" />
            <div>
              <p className="text-[14px] font-bold text-[#0C0C1A] leading-snug">
                {dict.calendar.googleCalendar}
              </p>
              <p
                className={`text-[11.5px] ${
                  googleOn ? 'font-semibold text-[#232CE6]' : 'font-medium text-[#8B90A6]'
                }`}
              >
                {googleOn ? dict.calendar.connected : dict.calendar.notConnected}
              </p>
            </div>
          </div>
          <Toggle
            checked={googleOn}
            onChange={() => toggleCalendarField('googleOn')}
            ariaLabel={dict.calendar.googleCalendar}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <Calendar className="size-[19px] text-[#232CE6] stroke-[1.9]" />
            <div>
              <p className="text-[14px] font-bold text-[#0C0C1A] leading-snug">
                {dict.calendar.outlookCalendar}
              </p>
              <p
                className={`text-[11.5px] ${
                  outlookOn ? 'font-semibold text-[#232CE6]' : 'font-medium text-[#8B90A6]'
                }`}
              >
                {outlookOn ? dict.calendar.connected : dict.calendar.notConnected}
              </p>
            </div>
          </div>
          <Toggle
            checked={outlookOn}
            onChange={() => toggleCalendarField('outlookOn')}
            ariaLabel={dict.calendar.outlookCalendar}
          />
        </div>
      </div>

      <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">
        {dict.calendar.calendarsToShow}
      </p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        {(['work', 'personal', 'holidays'] as const).map((key) => {
          const label = dict.calendar.calendars[key];
          return (
            <div key={key} className="flex items-center justify-between py-3.5">
              <span className="text-[14px] font-bold text-[#0C0C1A]">{label}</span>
              <Checkbox
                checked={visible[key]}
                onChange={() => toggleVisibleCalendar(key)}
                ariaLabel={label}
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between py-3.5 border-t border-[#ECEEF5]">
        <span className="text-[13.5px] font-bold text-[#0C0C1A] pe-3">
          {dict.calendar.addZekyEvents}
        </span>
        <Toggle
          checked={addZekyOn}
          onChange={() => toggleCalendarField('addZekyOn')}
          ariaLabel={dict.calendar.addZekyEvents}
        />
      </div>
    </div>
  );
};
