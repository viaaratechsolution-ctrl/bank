import React, { useState } from 'react';
import { Calendar, ChevronRight, Target, Users } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { WaveformBars } from '../../components/Icons';
import { GOAL_DUE_PRESETS, GOAL_MEASURE_PRESETS } from '../../constants';
import { localizeOption } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { cycleValue } from '../../utils/time';

export const NewGoalSheet: React.FC = () => {
  const { data, nav, dict, locale, createGoal } = useZekyStore();
  const [title, setTitle] = useState(data.pack.sheetPlaceholders.newGoal);
  const [measure, setMeasure] = useState(GOAL_MEASURE_PRESETS[1]);
  const [dueDate, setDueDate] = useState(GOAL_DUE_PRESETS[0]);
  const [owner, setOwner] = useState(
    data.spaces[1]?.name || data.spaces[0]?.name || dict.common.team
  );
  const [dictating, setDictating] = useState(false);

  const ownerChoices = [...data.spaces.map((s) => s.name), 'Personal'];

  const rows = [
    {
      icon: Target,
      label: dict.goals.howMeasure,
      value: localizeOption(measure, locale),
      onTap: () => setMeasure(cycleValue(GOAL_MEASURE_PRESETS, measure)),
    },
    {
      icon: Calendar,
      label: dict.goals.byWhen,
      value: localizeOption(dueDate, locale),
      onTap: () => setDueDate(cycleValue(GOAL_DUE_PRESETS, dueDate)),
    },
    {
      icon: Users,
      label: dict.goals.whoseIsIt,
      value: owner === 'Personal' ? dict.common.personal : owner,
      onTap: () => setOwner(cycleValue(ownerChoices, owner)),
    },
  ];

  const handleSubmit = () => {
    if (!title.trim()) return;
    createGoal({ title, measure, dueDate, owner });
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3">
        {dict.goals.newGoalTitle}
      </h2>
      <label className="block text-[12px] font-semibold text-[#767B93] mb-1.5">
        {dict.goals.goalNameLabel}
      </label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={data.pack.sheetPlaceholders.newGoal}
        aria-label={dict.goals.goalTitle}
        className="w-full rounded-[12px] border-[1.75px] border-[#232CE6] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#0C0C1A] text-start focus:outline-none mb-3"
      />

      <div className="divide-y divide-[#ECEEF5] mb-5">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <button
              key={r.label}
              type="button"
              onClick={r.onTap}
              className="w-full flex items-center justify-between py-3.5 text-start cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 text-[13.5px] font-bold text-[#0C0C1A]">
                <Icon className="size-[17px] text-[#232CE6] stroke-[1.9]" />
                <span>{r.label}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8B90A6] shrink-0">
                <span>{r.value}</span>
                <ChevronRight className="size-3.5 rtl:rotate-180" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label={dict.calendar.voiceInput}
          onClick={() => {
            setDictating(true);
            setTitle(data.pack.sheetPlaceholders.newGoal);
            window.setTimeout(() => setDictating(false), 900);
          }}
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
          onClick={handleSubmit}
          className="flex-1 rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
        >
          {dict.goals.addGoal}
        </button>
      </div>
    </BottomSheet>
  );
};
