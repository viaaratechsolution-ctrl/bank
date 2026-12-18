import React from 'react';
import {
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Mic,
  MoreHorizontal,
  Users,
} from 'lucide-react';
import { useZekyStore } from '../../store';
import {
  localizeOption,
  localizePeopleList,
  localizeReminder,
} from '../../i18n/phoneDict';
import { DAY_PRESETS, REMINDER_PRESETS, TIME_PRESETS } from '../../constants';
import { cycleValue, formatDateHeading, formatTime } from '../../utils/time';

const PEOPLE_PRESETS = [
  'Ahmed, Mona and you',
  'Karim and you',
  'Whole team',
  'Just you',
];

const CALENDAR_PRESETS: ('work' | 'personal' | 'holidays')[] = [
  'work',
  'personal',
  'holidays',
];

export const EventDetailsScreen: React.FC = () => {
  const { data, nav, locale, dict, updateEvent, openRecordingWithTitle } = useZekyStore();
  const ev =
    data.events.find((e) => e.id === data.activeEventId) ||
    data.events[0];

  if (!ev) {
    return (
      <div className="flex flex-1 min-h-0 flex-col bg-white px-5 pt-2 pb-6">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer self-start"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <p className="text-[14px] font-medium text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      </div>
    );
  }

  const timeFormat = data.settings.timeFormat;

  const cycleTime = () => {
    const nextStart = cycleValue(TIME_PRESETS, ev.startTime);
    const [h, m] = nextStart.split(':').map(Number);
    const endH = String((h + 1) % 24).padStart(2, '0');
    const endTime = `${endH}:${String(m || 0).padStart(2, '0')}`;
    updateEvent(ev.id, { startTime: nextStart, endTime });
  };

  const cycleDay = () => {
    const keys = DAY_PRESETS.map((p) => p.key);
    const nextKey = cycleValue(keys, ev.dateKey);
    updateEvent(ev.id, { dateKey: nextKey });
  };

  const rows = [
    {
      icon: Clock,
      label: dict.calendar.time,
      value: `${formatTime(ev.startTime, timeFormat, locale)} ${dict.calendar.toWord} ${formatTime(ev.endTime, timeFormat, locale)}`,
      onTap: cycleTime,
    },
    {
      icon: MapPin,
      label: dict.calendar.place,
      value: localizeOption(ev.place, locale),
      onTap: cycleDay,
    },
    {
      icon: Users,
      label: dict.calendar.people,
      value: localizePeopleList(localizeOption(ev.people, locale), locale),
      onTap: () => updateEvent(ev.id, { people: cycleValue(PEOPLE_PRESETS, ev.people) }),
    },
    {
      icon: Bell,
      label: dict.calendar.reminder,
      value: localizeReminder(ev.reminder, locale),
      onTap: () => updateEvent(ev.id, { reminder: cycleValue(REMINDER_PRESETS, ev.reminder) }),
    },
    {
      icon: Calendar,
      label: dict.calendar.calendarLabel,
      value: dict.calendar.calendars[ev.calendar],
      onTap: () => updateEvent(ev.id, { calendar: cycleValue(CALENDAR_PRESETS, ev.calendar) }),
    },
  ];

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label={dict.calendar.calendarSettings}
          onClick={() => nav.push('connect-calendar')}
          className="p-1 -me-1 text-[#0C0C1A] cursor-pointer"
        >
          <MoreHorizontal className="size-[22px] stroke-[2]" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {ev.title}
      </h1>
      <button
        type="button"
        onClick={cycleDay}
        className="text-start text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-5 cursor-pointer hover:text-[#232CE6]"
      >
        {formatDateHeading(ev.dateKey, locale)}
      </button>

      <div className="divide-y divide-[#ECEEF5] mb-6">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <button
              key={r.label}
              type="button"
              onClick={r.onTap}
              className="w-full flex items-center justify-between py-3.5 text-start cursor-pointer hover:bg-[#FAFBFD] -mx-1 px-1 rounded-lg"
            >
              <span className="inline-flex items-center gap-3 text-[14px] font-bold text-[#0C0C1A]">
                <Icon className="size-[18px] text-[#232CE6] stroke-[1.9]" />
                <span>{r.label}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#8B90A6] max-w-[175px]">
                <span className="truncate">{r.value}</span>
                <ChevronRight className="size-3.5 shrink-0 rtl:rotate-180" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mb-6">
        <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">{dict.calendar.notes}</p>
        <textarea
          value={ev.notes}
          onChange={(e) => updateEvent(ev.id, { notes: e.target.value })}
          rows={3}
          aria-label={dict.calendar.eventNotes}
          className="w-full rounded-[12px] bg-[#FAFBFD] border border-[#ECEEF5] px-3 py-2 text-[13.5px] font-medium text-[#0C0C1A] leading-relaxed resize-none focus:outline-none focus:border-[#232CE6]"
        />
      </div>

      <button
        type="button"
        onClick={() => openRecordingWithTitle(ev.title)}
        className="w-full flex items-center gap-3.5 rounded-[18px] bg-[#070720] px-4 py-3.5 text-start text-white hover:bg-[#0E1038] transition-colors cursor-pointer"
      >
        <span className="size-[38px] rounded-full bg-[#232CE6] flex items-center justify-center shrink-0">
          <Mic className="size-[18px] stroke-[2.2]" />
        </span>
        <div className="min-w-0">
          <p className="text-[13.5px] font-bold leading-snug">{dict.calendar.recordMeetingBtn}</p>
          <p className="text-[11.5px] font-medium text-[#9DA3C4] mt-0.5">
            {dict.calendar.recordMeetingSub}
          </p>
        </div>
      </button>
    </div>
  );
};
