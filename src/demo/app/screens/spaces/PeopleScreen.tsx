import React, { useMemo, useState } from 'react';
import { ChevronLeft, Link2, Plus } from 'lucide-react';
import { SearchField } from '../../components/SearchField';
import { FIXED_PEOPLE } from '../../constants';
import { useZekyStore } from '../../store';
import { localizePerson, localizeRoleTab } from '../../i18n/phoneDict';

export const PeopleScreen: React.FC = () => {
  const { data, nav, locale, dict } = useZekyStore();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const space =
    data.spaces.find((s) => s.id === data.activeSpaceId) || data.spaces[0];

  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(`https://${data.pack.inviteLink}`);
    } catch {
      // ignore clipboard errors in sandboxed iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const peopleList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FIXED_PEOPLE.map((p) => {
      const roleBadge = localizeRoleTab(p.role as 'Manager' | 'Supervisor' | 'Member', locale);
      if (p.isSelf) {
        return {
          ...p,
          displayName: data.userName,
          roleLabel: data.userRole,
          roleBadge,
        };
      }
      return {
        ...p,
        displayName: localizePerson(p.fullName, locale),
        roleLabel: roleBadge,
        roleBadge,
      };
    }).filter(
      (p) =>
        !q ||
        p.displayName.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.roleLabel.toLowerCase().includes(q)
    );
  }, [data.userName, data.userRole, locale, query]);

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label={dict.common.copyLink}
          onClick={handleCopy}
          className="p-1 rounded-lg hover:bg-[#F3F4F8] text-[#0C0C1A] active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="size-[22px] stroke-[2.2]" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {dict.spaces.people}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-3.5">
        {dict.spaces.peopleInSpace(space.peopleCount, space.name)}
      </p>

      <div className="flex items-center justify-between gap-2 rounded-[14px] bg-[#ECEEFF] px-3.5 py-2.5 mb-3.5">
        <span className="inline-flex items-center gap-2 min-w-0">
          <Link2 className="size-[16px] text-[#232CE6] shrink-0" />
          <span dir="ltr" className="text-[12.5px] font-bold text-[#232CE6] truncate">
            {data.pack.inviteLink}
          </span>
        </span>
        <button
          type="button"
          data-demo-id="people-copy-link"
          onClick={handleCopy}
          className="shrink-0 rounded-[8px] bg-[#232CE6] px-3 py-1 text-[11.5px] font-bold text-white active:scale-95 transition-transform cursor-pointer"
        >
          {copied ? dict.common.copied : dict.common.copy}
        </button>
      </div>

      <div data-demo-id="people-search" className="mb-3">
        <SearchField
          value={query}
          onChange={setQuery}
          inputDemoId="people-search-input"
        />
      </div>

      <div className="divide-y divide-[#ECEEF5]">
        {peopleList.length === 0 ? (
          <p className="text-[13px] font-medium text-[#8B90A6] py-6 text-center">
            {dict.common.nothingHere}
          </p>
        ) : (
          peopleList.map((person) => (
            <div
              key={person.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="size-[38px] shrink-0 rounded-full bg-[#F3F4F8] flex items-center justify-center text-[12px] font-bold text-[#232CE6]">
                  {person.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-bold text-[#0C0C1A] truncate leading-snug">
                    {person.displayName}
                  </p>
                  <p className="text-[12px] font-medium text-[#8B90A6] truncate">
                    {person.roleLabel}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#232CE6] bg-[#ECEEFF] px-2.5 py-1 rounded-[7px] shrink-0">
                {person.roleBadge}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
