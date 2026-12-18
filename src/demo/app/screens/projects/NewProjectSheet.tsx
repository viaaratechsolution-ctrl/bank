import React, { useState } from 'react';
import { Calendar, ChevronRight, Users } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { ChipsRow } from '../../components/Controls';
import { PROJECT_DUE_PRESETS } from '../../constants';
import { localizeOption, localizeProjectTemplate } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { cycleValue } from '../../utils/time';
import { ZekyProjectTemplate } from '../../types';

const TEMPLATES: ZekyProjectTemplate[] = ['Blank', 'Campaign', 'Launch', 'Event'];

export const NewProjectSheet: React.FC = () => {
  const { data, nav, dict, locale, setNewProjectTemplate, createProject } = useZekyStore();
  const [title, setTitle] = useState(data.pack.sheetPlaceholders.newProject);
  const [spaceId, setSpaceId] = useState(data.spaces[0]?.id || 'sp-1');
  const [dueDate, setDueDate] = useState(PROJECT_DUE_PRESETS[0]);

  const spaceName = data.spaces.find((s) => s.id === spaceId)?.name || dict.common.team;
  const templateItems = TEMPLATES.map((t) => localizeProjectTemplate(t, locale));
  const activeTemplateLabel = localizeProjectTemplate(data.newProjectTemplate, locale);

  const handleSubmit = () => {
    if (!title.trim()) return;
    createProject({
      title,
      template: data.newProjectTemplate,
      spaceId,
      dueDate,
    });
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3">
        {dict.projects.newProjectTitle}
      </h2>

      <label className="block text-[12px] font-semibold text-[#767B93] mb-1.5">
        {dict.account.nameLabel}
      </label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={data.pack.sheetPlaceholders.newProject}
        aria-label={dict.projects.projectNameLabel}
        className="w-full rounded-[12px] border-[1.75px] border-[#232CE6] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#0C0C1A] text-start focus:outline-none mb-4"
      />

      <p className="text-[12px] font-semibold text-[#767B93] mb-2">
        {dict.projects.startFromTemplate}
      </p>
      <ChipsRow
        items={templateItems}
        active={activeTemplateLabel}
        onSelect={(label) => {
          const idx = templateItems.indexOf(label);
          if (idx >= 0) setNewProjectTemplate(TEMPLATES[idx]);
        }}
        className="mb-4 flex-wrap"
      />

      <div className="divide-y divide-[#ECEEF5] mb-5">
        <button
          type="button"
          onClick={() =>
            setSpaceId(
              cycleValue(
                data.spaces.map((s) => s.id),
                spaceId
              )
            )
          }
          className="w-full flex items-center justify-between py-3 text-start cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[13.5px] font-bold text-[#0C0C1A]">
            <Users className="size-[17px] text-[#232CE6] stroke-[1.9]" />
            <span>{dict.home.space}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8B90A6]">
            <span>{spaceName}</span>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
          </span>
        </button>
        <button
          type="button"
          onClick={() => setDueDate(cycleValue(PROJECT_DUE_PRESETS, dueDate))}
          className="w-full flex items-center justify-between py-3 text-start cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[13.5px] font-bold text-[#0C0C1A]">
            <Calendar className="size-[17px] text-[#232CE6] stroke-[1.9]" />
            <span>{dict.projects.dueDate}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8B90A6]">
            <span>{localizeOption(dueDate, locale)}</span>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
          </span>
        </button>
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
      >
        {dict.projects.createProject}
      </button>
    </BottomSheet>
  );
};
