import React, { useMemo, useState } from 'react';
import { ChevronLeft, Plus, Search } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { SearchField } from '../../components/SearchField';
import { useZekyStore } from '../../store';

export const ChatsListScreen: React.FC = () => {
  const { data, nav, dict, setChatsTab, openChat } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const threads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...data.chats]
      .sort((a, b) => b.lastTimestamp - a.lastTimestamp)
      .filter((ch) => {
        if (data.chatsTab === 'Spaces' && ch.kind !== 'space') return false;
        if (data.chatsTab === 'Direct' && ch.kind !== 'direct') return false;
        if (q) {
          return (
            ch.name.toLowerCase().includes(q) || ch.preview.toLowerCase().includes(q)
          );
        }
        return true;
      });
  }, [data.chats, data.chatsTab, query]);

  const tabMap = {
    [dict.chats.tabs.All]: 'All',
    [dict.chats.tabs.Spaces]: 'Spaces',
    [dict.chats.tabs.Direct]: 'Direct',
  } as const;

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
        <div className="flex items-center gap-3 text-[#0C0C1A]">
          <button
            type="button"
            aria-label={dict.chats.searchChats}
            onClick={() => {
              setSearchOpen((v) => {
                if (v) setQuery('');
                return !v;
              });
            }}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <Search className="size-[19px] stroke-[2]" />
          </button>
          <button
            type="button"
            aria-label={dict.chats.newChat}
            onClick={() => nav.openSheet('new-chat')}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <Plus className="size-[22px] stroke-[2.2]" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={dict.chats.searchChats}
          autoFocus
          className="mb-3"
        />
      )}

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3">
        {dict.chats.title}
      </h1>

      <ChipsRow
        items={[dict.chats.tabs.All, dict.chats.tabs.Spaces, dict.chats.tabs.Direct]}
        active={dict.chats.tabs[data.chatsTab]}
        onSelect={(label) => setChatsTab(tabMap[label] || 'All')}
        className="mb-3"
      />

      {threads.length === 0 ? (
        <p className="text-[13px] font-medium text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      ) : (
        <div className="divide-y divide-[#ECEEF5]">
          {threads.map((th) => (
            <button
              key={th.id}
              type="button"
              data-demo-id={`chat-row-${th.id}`}
              onClick={() => openChat(th.id)}
              className="w-full text-start flex items-start justify-between gap-3 py-3.5 cursor-pointer hover:bg-[#F9FAFD] -mx-1 px-1 rounded-lg"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-bold text-[#0C0C1A] leading-snug">{th.name}</p>
                <p className="text-[12.5px] font-medium text-[#8B90A6] truncate mt-0.5">
                  {th.preview}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span className="text-[11px] font-medium text-[#8B90A6] tabular-nums">
                  {th.timeLabel}
                </span>
                {th.unread > 0 && (
                  <span className="size-[19px] rounded-full bg-[#232CE6] text-white text-[10.5px] font-bold flex items-center justify-center tabular-nums">
                    {th.unread}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
