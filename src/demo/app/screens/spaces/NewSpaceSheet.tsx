import React, { useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { ChipsRow, Toggle } from '../../components/Controls';
import { useZekyStore } from '../../store';
import { localizeSpaceKind } from '../../i18n/phoneDict';
import { ZekySpaceKind } from '../../types';

const KINDS: ZekySpaceKind[] = ['Work team', 'Family', 'Project', 'Friends'];

export const NewSpaceSheet: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    setNewSpaceKind,
    toggleNewSpaceLinkJoin,
    createSpace,
  } = useZekyStore();
  const [name, setName] = useState(data.pack.sheetPlaceholders.newSpace);

  const handleCreate = () => {
    if (!name.trim()) return;
    createSpace(name.trim());
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#0C0C1A] mb-3.5">
        {dict.spaces.newSpaceTitle}
      </h2>

      <label className="block text-[11.5px] font-semibold text-[#767B93] mb-1.5">
        {dict.spaces.name}
      </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleCreate();
        }}
        placeholder={data.pack.sheetPlaceholders.newSpace}
        className="w-full rounded-[12px] border-[1.75px] border-[#232CE6] bg-white px-4 py-3 text-[14.5px] font-semibold text-[#0C0C1A] mb-4 focus:outline-none"
      />

      <p className="text-[11.5px] font-semibold text-[#767B93] mb-2">{dict.spaces.kind}</p>
      <ChipsRow
        items={KINDS.map((k) => localizeSpaceKind(k, locale))}
        active={localizeSpaceKind(data.newSpaceKind, locale)}
        onSelect={(label) => {
          const found = KINDS.find((k) => localizeSpaceKind(k, locale) === label);
          if (found) setNewSpaceKind(found);
        }}
        className="mb-4 flex-wrap"
      />

      <div className="flex items-center justify-between py-3 border-t border-[#ECEEF5] mb-4">
        <span className="text-[13.5px] font-semibold text-[#0C0C1A]">
          {dict.spaces.linkJoinLabel}
        </span>
        <Toggle
          checked={data.newSpaceLinkJoin}
          onChange={toggleNewSpaceLinkJoin}
          ariaLabel={dict.spaces.linkJoinLabel}
        />
      </div>

      <button
        type="button"
        onClick={handleCreate}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] active:scale-[0.99] transition-all cursor-pointer"
      >
        {dict.spaces.createSpace}
      </button>
    </BottomSheet>
  );
};
