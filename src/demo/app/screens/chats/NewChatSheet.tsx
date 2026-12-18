import React, { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { Checkbox } from '../../components/Controls';
import { SearchField } from '../../components/SearchField';
import { FIXED_PEOPLE } from '../../constants';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';

export const NewChatSheet: React.FC = () => {
  const { baseScreen, nav, locale, dict, startOrOpenChat, addCallParticipants } = useZekyStore();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const isCallMode = baseScreen === 'active-call';

  const people = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FIXED_PEOPLE.filter((p) => {
      if (p.isSelf) return false;
      if (!q) return true;
      const locName = localizePerson(p.fullName, locale);
      return p.fullName.toLowerCase().includes(q) || locName.toLowerCase().includes(q);
    }).slice(0, 4);
  }, [locale, query]);

  const selectedFirstNames = FIXED_PEOPLE.filter((p) => !p.isSelf && selected[p.id]).map(
    (p) => localizePerson(p.firstName, locale)
  );
  const count = selectedFirstNames.length;

  const handleSubmit = () => {
    if (count === 0) return;
    if (isCallMode) {
      addCallParticipants(count);
      nav.closeSheet();
      return;
    }
    startOrOpenChat(selectedFirstNames);
    nav.push('chat-marketing');
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3">
        {isCallMode ? dict.chats.addToCall : dict.chats.newChat}
      </h2>

      <SearchField
        value={query}
        onChange={setQuery}
        placeholder={dict.common.searchByName}
        className="mb-3"
      />

      <div className="divide-y divide-[#ECEEF5] mb-5">
        {people.map((p) => {
          const displayName = localizePerson(p.fullName, locale);
          return (
            <div key={p.id} className="flex items-center justify-between py-3">
              <span className="text-[14px] font-bold text-[#0C0C1A]">{displayName}</span>
              <Checkbox
                checked={Boolean(selected[p.id])}
                onChange={() => setSelected((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                ariaLabel={displayName}
              />
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className={`w-full rounded-[14px] py-3.5 text-[14.5px] font-bold text-white transition-colors ${
          count > 0
            ? 'bg-[#232CE6] hover:bg-[#1D24C9] cursor-pointer'
            : 'bg-[#A8ADE8] cursor-default'
        }`}
      >
        {isCallMode ? dict.chats.addNToCall(count) : dict.chats.startChatWith(count)}
      </button>
    </BottomSheet>
  );
};
