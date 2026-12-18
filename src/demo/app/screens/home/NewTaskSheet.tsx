import React, { useEffect, useRef, useState } from 'react';
import { Bell, Calendar, Clock, User, Users } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { WaveformBars } from '../../components/Icons';
import { FIXED_PEOPLE, TIME_PRESETS } from '../../constants';
import { useZekyStore } from '../../store';
import { localizeOption, localizePerson } from '../../i18n/phoneDict';
import { cycleValue, formatTime } from '../../utils/time';

const DAY_CHIPS = [
  { key: '2026-12-02', label: 'Today' },
  { key: '2026-12-03', label: 'Tomorrow' },
  { key: '2026-12-04', label: 'Fri 4 Dec' },
];

export const NewTaskSheet: React.FC = () => {
  const { data, nav, locale, dict, createTask, getSpaceName, showFeedback } = useZekyStore();
  const [title, setTitle] = useState(data.pack.sheetPlaceholders.newTask);
  const [dateKey, setDateKey] = useState('2026-12-03');
  const [time, setTime] = useState('10:00');
  const [assignee, setAssignee] = useState('Mona');
  const [spaceId, setSpaceId] = useState(
    data.newTaskPreselect?.spaceId || data.spaces[0]?.id || 'sp-1'
  );
  const [reminderOn, setReminderOn] = useState(true);
  const [dictating, setDictating] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
  }, []);

  const dayLabel = DAY_CHIPS.find((d) => d.key === dateKey)?.label || 'Tomorrow';

  const startDictation = () => {
    if (dictating) return;
    const words = data.pack.sheetPlaceholders.newTask.split(' ');
    let idx = 0;
    setTitle('');
    setDictating(true);
    timerRef.current = window.setInterval(() => {
      idx++;
      setTitle(words.slice(0, idx).join(' '));
      if (idx >= words.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDictating(false);
      }
    }, 220);
  };

  const handleAdd = () => {
    if (!title.trim()) return;
    createTask({
      title: title.trim(),
      dateKey,
      time,
      assignee,
      spaceId,
      reminder: reminderOn ? '15 minutes before' : 'Never',
      projectId: data.newTaskPreselect?.projectId,
      stageId: data.newTaskPreselect?.stageId,
    });
    nav.closeSheet();
    showFeedback(dict.feedback.taskAdded);
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#0C0C1A] mb-3.5">
        {dict.home.newTaskTitle}
      </h2>

      <input
        type="text"
        data-demo-id="new-task-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleAdd();
        }}
        placeholder={data.pack.sheetPlaceholders.newTask}
        className="w-full rounded-[14px] border-[1.75px] border-[#232CE6] bg-white px-4 py-3 text-[14.5px] font-semibold text-[#0C0C1A] placeholder:text-[#A0A5BA] mb-3.5 focus:outline-none"
      />

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() =>
            setDateKey(cycleValue(DAY_CHIPS.map((d) => d.key), dateKey))
          }
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#ECEEFF] px-3 py-1.5 text-[12px] font-semibold text-[#232CE6] active:scale-95 transition-transform cursor-pointer"
        >
          <Calendar className="size-3.5" />
          <span>{localizeOption(dayLabel, locale)}</span>
        </button>

        <button
          type="button"
          onClick={() => setTime(cycleValue(TIME_PRESETS, time))}
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#ECEEFF] px-3 py-1.5 text-[12px] font-semibold text-[#232CE6] tabular-nums active:scale-95 transition-transform cursor-pointer"
        >
          <Clock className="size-3.5" />
          <span>{formatTime(time, data.settings.timeFormat, locale)}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            const people = FIXED_PEOPLE.map((p) => (p.isSelf ? 'You' : p.firstName));
            setAssignee(cycleValue(people, assignee));
          }}
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#ECEEFF] px-3 py-1.5 text-[12px] font-semibold text-[#232CE6] active:scale-95 transition-transform cursor-pointer"
        >
          <User className="size-3.5" />
          <span>{localizePerson(assignee, locale)}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setSpaceId(cycleValue(data.spaces.map((s) => s.id), spaceId))
          }
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#ECEEFF] px-3 py-1.5 text-[12px] font-semibold text-[#232CE6] active:scale-95 transition-transform cursor-pointer"
        >
          <Users className="size-3.5" />
          <span>{getSpaceName(spaceId)}</span>
        </button>

        <button
          type="button"
          onClick={() => setReminderOn((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[12px] font-semibold active:scale-95 transition-colors cursor-pointer ${
            reminderOn ? 'bg-[#ECEEFF] text-[#232CE6]' : 'bg-[#F3F4F8] text-[#767B93]'
          }`}
        >
          <Bell className="size-3.5" />
          <span>{dict.home.reminder}</span>
        </button>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label={dict.home.dictateTask}
          onClick={startDictation}
          className={`size-[48px] shrink-0 rounded-[14px] flex items-center justify-center active:scale-95 transition-colors cursor-pointer ${
            dictating ? 'bg-[#232CE6]' : 'bg-[#070720]'
          }`}
        >
          <WaveformBars
            bars={[8, 16, 22, 14, 18, 10]}
            color="#FFFFFF"
            height={22}
            gap={2}
            barWidth={2}
            animated={dictating}
          />
        </button>
        <button
          type="button"
          data-demo-id="new-task-add"
          onClick={handleAdd}
          className="flex-1 rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] active:scale-[0.99] transition-all cursor-pointer"
        >
          {dict.home.addTask}
        </button>
      </div>
    </BottomSheet>
  );
};
