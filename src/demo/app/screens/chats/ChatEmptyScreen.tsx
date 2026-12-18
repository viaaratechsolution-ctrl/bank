import React from 'react';
import { ChevronLeft, Users } from 'lucide-react';
import { ZekyMark } from '../../components/Icons';
import { useZekyStore } from '../../store';

export const ChatEmptyScreen: React.FC = () => {
  const { data, nav, locale, dict, openChat } = useZekyStore();
  const mainChannel = data.chats.find((c) => c.isMainChannel) || data.chats[0];
  const directThreads = data.sessionDirectChatIds
    .map((id) => data.chats.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white px-5 pt-2 pb-6">
      <div className="mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-4">
        {locale === 'ar' ? dict.chats.title : 'Chat'}
      </h1>

      <p className="text-[12.5px] font-semibold text-[#767B93] mb-2">{dict.chats.teamChannel}</p>
      <button
        type="button"
        onClick={() => mainChannel && openChat(mainChannel.id)}
        className="w-full text-start flex items-center justify-between gap-3 py-2.5 pb-4 border-b border-[#ECEEF5] mb-5 cursor-pointer hover:bg-[#FAFBFD] -mx-1 px-1 rounded-lg"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="size-[42px] rounded-full bg-[#ECEEFF] flex items-center justify-center text-[#232CE6] shrink-0">
            <Users className="size-[19px] stroke-[2]" />
          </span>
          <div className="min-w-0">
            <p className="text-[14.5px] font-bold text-[#0C0C1A] leading-snug">
              {dict.chats.teamChannel}
            </p>
            <p className="text-[12px] font-medium text-[#8B90A6] truncate mt-0.5">
              {dict.chats.tapOpenTeamChannel}
            </p>
          </div>
        </div>
        <span className="text-[11.5px] font-medium text-[#8B90A6] shrink-0">
          {dict.chats.sunShort}
        </span>
      </button>

      <div className="flex items-center justify-between mb-2">
        <span className="text-[12.5px] font-semibold text-[#767B93]">
          {dict.chats.directMessages}
        </span>
        <button
          type="button"
          onClick={() => nav.openSheet('new-chat')}
          className="text-[13px] font-bold text-[#232CE6] cursor-pointer"
        >
          {dict.chats.newShort}
        </button>
      </div>

      {directThreads.length > 0 ? (
        <div className="divide-y divide-[#ECEEF5]">
          {directThreads.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => openChat(ch.id)}
              className="w-full text-start flex items-center justify-between gap-3 py-3 cursor-pointer hover:bg-[#FAFBFD]"
            >
              <div className="min-w-0">
                <p className="text-[14.5px] font-bold text-[#0C0C1A] leading-snug">{ch.name}</p>
                <p className="text-[12px] font-medium text-[#8B90A6] truncate mt-0.5">
                  {ch.preview}
                </p>
              </div>
              <span className="text-[11px] font-medium text-[#8B90A6] shrink-0">
                {ch.timeLabel}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center pb-14">
          <ZekyMark size={54} bg="#232CE6" fg="#FFFFFF" className="mb-4" />
          <p className="text-[17px] font-bold text-[#0C0C1A]">{dict.chats.noDirectMessages}</p>
          <p className="text-[12.5px] font-medium text-[#8B90A6] mt-1 max-w-[240px]">
            {dict.chats.noDirectMessagesSub}
          </p>
        </div>
      )}
    </div>
  );
};
