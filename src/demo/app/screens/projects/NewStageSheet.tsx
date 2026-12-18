import React, { useState } from 'react';
import { Calendar, ChevronRight, User } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { FIXED_PEOPLE, STAGE_DATE_PRESETS } from '../../constants';
import { localizeOption, localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { cycleValue } from '../../utils/time';

export const NewStageSheet: React.FC = () => {
  const { data, nav, dict, locale, createStage } = useZekyStore();
  const [title, setTitle] = useState(data.pack.sheetPlaceholders.newStage);
  const [startLabel, setStartLabel] = useState(STAGE_DATE_PRESETS[2]);
  const [endLabel, setEndLabel] = useState(STAGE_DATE_PRESETS[4]);
  const [owner, setOwner] = useState('You');

  const ownerChoices = ['You', ...FIXED_PEOPLE.filter((p) => !p.isSelf).map((p) => p.firstName)];

  const rows = [
    {
      icon: Calendar,
      label: dict.projects.starts,
      value: localizeOption(startLabel, locale),
      onTap: () => setStartLabel(cycleValue(STAGE_DATE_PRESETS, startLabel)),
    },
    {
      icon: Calendar,
      label: dict.projects.ends,
      value: localizeOption(endLabel, locale),
      onTap: () => setEndLabel(cycleValue(STAGE_DATE_PRESETS, endLabel)),
    },
    {
      icon: User,
      label: dict.projects.owner,
      value: owner === 'You' ? data.userName.split(' ')[0] : localizePerson(owner, locale),
      onTap: () => setOwner(cycleValue(ownerChoices, owner)),
    },
  ];

  const handleSubmit = () => {
    if (!title.trim()) return;
    createStage({
      projectId: data.activeProjectId,
      title,
      startLabel,
      endLabel,
      owner,
    });
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3">
        {dict.projects.newStageTitle}
      </h2>

      <label className="block text-[12px] font-semibold text-[#767B93] mb-1.5">
        {dict.account.nameLabel}
      </label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={data.pack.sheetPlaceholders.newStage}
        aria-label={dict.projects.stageNameLabel}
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
              className="w-full flex items-center justify-between py-3 text-start cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 text-[13.5px] font-bold text-[#0C0C1A]">
                <Icon className="size-[17px] text-[#232CE6] stroke-[1.9]" />
                <span>{r.label}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8B90A6]">
                <span>{r.value}</span>
                <ChevronRight className="size-3.5 rtl:rotate-180" />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
      >
        {dict.projects.addStage}
      </button>
    </BottomSheet>
  );
};
