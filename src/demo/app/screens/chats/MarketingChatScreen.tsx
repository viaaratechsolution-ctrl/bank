import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, MoreHorizontal, Phone, Send } from 'lucide-react';
import { WaveformBars, ZekyMark } from '../../components/Icons';
import { VoiceNotePlayer } from '../../components/VoiceNotePlayer';
import { useZekyStore } from '../../store';
import { localizePerson } from '../../i18n/phoneDict';

export const MarketingChatScreen: React.FC = () => {
  const { data, nav, locale, dict, sendChatMessage, sendChatVoiceNote } = useZekyStore();
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const chat =
    data.chats.find((c) => c.id === data.activeChatId) || data.chats[0];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [chat?.messages.length]);

  if (!chat) return null;

  const handleSend = () => {
    const clean = draft.trim();
    if (clean) {
      sendChatMessage(chat.id, clean);
      setDraft('');
    } else {
      sendChatVoiceNote(chat.id);
    }
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-2 pb-3 border-b border-[#ECEEF5] shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            data-demo-id="nav-back"
            aria-label={dict.common.back}
            onClick={nav.pop}
            className="p-1 text-[#0C0C1A] cursor-pointer shrink-0"
          >
            <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
          </button>
          <div className="min-w-0">
            <p className="text-[16px] font-bold text-[#0C0C1A] leading-tight truncate">
              {chat.name}
            </p>
            <p className="text-[11.5px] font-medium text-[#8B90A6]">
              {chat.participantsLabel ||
                (chat.kind === 'direct' ? dict.chats.directChat : dict.chats.teamSpace)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#0C0C1A] shrink-0">
          <button
            type="button"
            data-demo-id="chat-start-call"
            aria-label={dict.chats.startCall}
            onClick={() => nav.push('incoming-call')}
            className="p-1.5 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <Phone className="size-[19px] stroke-[2]" />
          </button>
          <button
            type="button"
            aria-label={dict.chats.moreOptions}
            onClick={() => nav.openSheet('new-chat')}
            className="p-1.5 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <MoreHorizontal className="size-[20px] stroke-[2]" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        {chat.messages.length === 0 && (
          <p className="text-[12.5px] font-medium text-[#8B90A6] text-center py-8">
            {dict.chats.sendMessageStart}
          </p>
        )}

        {chat.messages.map((msg) => {
          const senderName = localizePerson(msg.sender, locale);
          if (msg.heardTask) {
            const ht = msg.heardTask;
            return (
              <div
                key={msg.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (!ht.added) nav.openSheet('send-task');
                }}
                onKeyDown={(e) => {
                  if (!ht.added && (e.key === 'Enter' || e.key === ' ')) {
                    nav.openSheet('send-task');
                  }
                }}
                className="rounded-[18px] bg-[#ECEEFF] p-3 cursor-pointer hover:bg-[#E4E7FF] transition-colors"
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <ZekyMark size={18} bg="#232CE6" fg="#FFFFFF" />
                  <span className="text-[11.5px] font-bold text-[#232CE6]">
                    {dict.chats.zekyHeardTaskIn(senderName)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-[12px] bg-white px-3.5 py-3 shadow-xs">
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#0C0C1A] leading-snug truncate">
                      {ht.title}
                    </p>
                    <p className="text-[11.5px] font-medium text-[#8B90A6] mt-0.5">{ht.meta}</p>
                  </div>
                  <button
                    type="button"
                    data-demo-id="chat-heard-add"
                    disabled={ht.added}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!ht.added) nav.openSheet('send-task');
                    }}
                    className={`rounded-[8px] px-3 py-1.5 text-[12px] font-bold shrink-0 ${
                      ht.added
                        ? 'bg-[#F3F4F8] text-[#8B90A6] cursor-default'
                        : 'bg-[#ECEEFF] text-[#232CE6] cursor-pointer'
                    }`}
                  >
                    {ht.added ? dict.common.added : dict.common.add}
                  </button>
                </div>
              </div>
            );
          }

          if (msg.voiceDuration) {
            return (
              <div
                key={msg.id}
                className={`flex ${msg.isSelf ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-[18px] ps-2 pe-3.5 py-2 ${
                    msg.isSelf
                      ? 'rounded-te-[6px] bg-[#232CE6]'
                      : 'rounded-ts-[6px] bg-[#F3F4F8]'
                  }`}
                >
                  <VoiceNotePlayer
                    variant={msg.isSelf ? 'bubble-blue' : 'bubble-light'}
                    label={msg.voiceDuration}
                    durationSec={5}
                  />
                </div>
              </div>
            );
          }

          if (msg.isSelf) {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[82%] rounded-[18px] rounded-te-[6px] bg-[#232CE6] px-3.5 py-2.5 text-[13px] font-medium leading-snug text-white">
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex justify-start">
              <div className="max-w-[82%] rounded-[18px] rounded-ts-[6px] bg-[#F3F4F8] px-3.5 py-2.5">
                {chat.kind === 'space' && (
                  <p className="text-[11px] font-bold text-[#232CE6] mb-0.5">{senderName}</p>
                )}
                <p className="text-[13px] font-medium leading-snug text-[#0C0C1A]">{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2.5 px-4 py-3 border-t border-[#ECEEF5] bg-white shrink-0"
      >
        <input
          type="text"
          data-demo-id="chat-msg-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={dict.account.messagePlaceholder}
          aria-label={dict.account.messagePlaceholder}
          className="flex-1 rounded-full bg-[#F3F4F8] px-4 py-2.5 text-[13px] font-medium text-[#0C0C1A] placeholder:text-[#8B90A6] focus:outline-none"
        />
        <button
          type="submit"
          data-demo-id="chat-send-btn"
          aria-label={draft.trim() ? dict.chats.sendMessage : dict.chats.sendVoiceNote}
          className="size-[38px] rounded-full bg-[#232CE6] flex items-center justify-center shrink-0 text-white cursor-pointer hover:bg-[#1D24C9] transition-colors"
        >
          {draft.trim() ? (
            <Send className="size-[16px] stroke-[2.2] rtl:-scale-x-100" />
          ) : (
            <WaveformBars
              bars={[6, 12, 16, 10, 14, 8]}
              color="#FFFFFF"
              height={18}
              gap={2}
              barWidth={2}
            />
          )}
        </button>
      </form>
    </div>
  );
};
