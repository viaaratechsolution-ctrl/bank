import React, { useState } from 'react';
import { Bell, Calendar, ChevronRight, Clock, Users } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { WaveformBars } from '../../components/Icons';
import { useZekyStore } from '../../store';
import { localizeOption, localizeReminder } from '../../i18n/phoneDict';
import { DAY_PRESETS, REMINDER_PRESETS, TIME_PRESETS } from '../../constants';
import { cycleValue, formatDateHeading, formatTime } from '../../utils/time';

export const NewEventSheet: React.FC = () => {
  const { data, nav, locale, dict, createEvent } = useZekyStore();
  const [title, setTitle] = useState(data.pack.sheetPlaceholders.newEvent);
  const [dateKey, setDateKey] = useState('2026-12-03');
  const [startTime, setStartTime] = useState('14:00');
  const [people, setPeople] = useState(data.spaces[1]?.name || data.spaces[0]?.name || 'Team');
  const [reminder, setReminder] = useState('1 hour before');
  const [dictating, setDictating] = useState(false);

  const timeFormat = data.settings.timeFormat;
  const peopleChoices = [...data.spaces.map((s) => s.name), 'Ahmed and Mona', 'Just you'];

  const [h, m] = startTime.split(':').map(Number);
  const endTime = `${String(((h || 0) + 1) % 24).padStart(2, '0')}:${String(m || 0).padStart(2, '0')}`;

  const fields = [
    {
      icon: Calendar,
      label: dict.calendar.dayLabel,
      value: formatDateHeading(dateKey, locale),
      onTap: () => setDateKey(cycleValue(DAY_PRESETS.map((p) => p.key), dateKey)),
    },
    {
      icon: Clock,
      label: dict.calendar.time,
      value: `${formatTime(startTime, timeFormat, locale)} ${dict.calendar.toWord} ${formatTime(endTime, timeFormat, locale)}`,
      onTap: () => setStartTime(cycleValue(TIME_PRESETS, startTime)),
    },
    {
      icon: Users,
      label: dict.calendar.people,
      value: localizeOption(people, locale),
      onTap: () => setPeople(cycleValue(peopleChoices, people)),
    },
    {
      icon: Bell,
      label: dict.calendar.reminder,
      value: localizeReminder(reminder, locale),
      onTap: () => setReminder(cycleValue(REMINDER_PRESETS, reminder)),
    },
  ];

  const handleSubmit = () => {
    const clean = title.trim();
    if (!clean) return;
    createEvent({
      title: clean,
      dateKey,
      startTime,
      endTime,
      place: 'Office',
      people,
      reminder,
      calendar: 'work',
      notes: '',
      spaceId: data.spaces[0]?.id || 'sp-1',
    });
    nav.closeSheet();
  };

  const handleVoice = () => {
    setDictating(true);
    setTitle(data.pack.sheetPlaceholders.newEvent);
    window.setTimeout(() => setDictating(false), 900);
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3.5">
        {dict.calendar.newEvent}
      </h2>
      <input
        type="text"
        data-demo-id="event-title-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={data.pack.sheetPlaceholders.newEvent}
        aria-label={dict.calendar.eventTitle}
        className="w-full rounded-[12px] border-[1.75px] border-[#232CE6] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#0C0C1A] focus:outline-none mb-3"
      />

      <div className="divide-y divide-[#ECEEF5] mb-5">
        {fields.map((f) => {
          const Icon = f.icon;
          return (
            <button
              key={f.label}
              type="button"
              onClick={f.onTap}
              className="w-full flex items-center justify-between py-3 text-start cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 text-[13.5px] font-bold text-[#0C0C1A]">
                <Icon className="size-[17px] text-[#232CE6] stroke-[1.9]" />
                <span>{f.label}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8B90A6] max-w-[165px]">
                <span className="truncate">{f.value}</span>
                <ChevronRight className="size-3.5 shrink-0 rtl:rotate-180" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label={dict.calendar.voiceInput}
          onClick={handleVoice}
          className={`size-[48px] shrink-0 rounded-[14px] flex items-center justify-center cursor-pointer transition-colors ${
            dictating ? 'bg-[#232CE6]' : 'bg-[#070720]'
          }`}
        >
          <WaveformBars
            bars={dictating ? [10, 18, 20, 14, 22, 12] : [6, 12, 18, 10, 14, 8]}
            color="#FFFFFF"
            height={20}
            gap={2}
            barWidth={2}
          />
        </button>
        <button
          type="button"
          data-demo-id="event-add-btn"
          onClick={handleSubmit}
          className="flex-1 rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
        >
          {dict.calendar.addEvent}
        </button>
      </div>
    </BottomSheet>
  );
};
