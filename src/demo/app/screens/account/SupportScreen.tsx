import React, { useState } from 'react';
import { ChevronLeft, Send } from 'lucide-react';
import { WaveformBars } from '../../components/Icons';
import { VoiceNotePlayer } from '../../components/VoiceNotePlayer';
import { useZekyStore } from '../../store';

export const SupportScreen: React.FC = () => {
  const { data, nav, dict, sendSupportMessage, sendSupportVoiceNote } = useZekyStore();
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      sendSupportMessage(text.trim());
      setText('');
    } else {
      sendSupportVoiceNote();
    }
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white">
      <div className="flex items-center justify-between px-5 pt-2 pb-3 border-b border-[#ECEEF5] shrink-0">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <h1 className="text-[16px] font-bold text-[#0C0C1A]">{dict.account.supportTitle}</h1>
        <span className="w-[28px]" aria-hidden="true" />
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 py-4 space-y-3">
        <p className="text-[11px] font-medium text-[#8B90A6] text-center mb-2">
          {dict.account.supportTimestamp}
        </p>

        {data.supportMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isSelf ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[82%] rounded-[18px] px-4 py-2.5 text-[13.5px] font-medium leading-snug ${
                msg.isSelf
                  ? 'bg-[#232CE6] text-white rounded-be-[6px]'
                  : 'bg-[#F3F4F8] text-[#0C0C1A] rounded-bs-[6px]'
              }`}
            >
              {msg.voiceDuration ? (
                <VoiceNotePlayer
                  bars={[6, 12, 16, 10, 18, 12, 8, 14, 10]}
                  label={msg.voiceDuration}
                  variant={msg.isSelf ? 'bubble-blue' : 'bubble-light'}
                />
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-[#ECEEF5] flex items-center gap-2.5 shrink-0 bg-white">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder={dict.account.messagePlaceholder}
          className="flex-1 rounded-full bg-[#F3F4F8] px-4 py-2.5 text-[14px] font-medium text-[#0C0C1A] placeholder:text-[#8B90A6] text-start focus:outline-none"
        />
        <button
          type="button"
          aria-label={text.trim() ? dict.chats.sendMessage : dict.chats.sendVoiceNote}
          onClick={handleSend}
          className="size-[42px] shrink-0 rounded-full bg-[#232CE6] text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
        >
          {text.trim() ? (
            <Send className="size-[17px] rtl:-scale-x-100" />
          ) : (
            <WaveformBars
              bars={[6, 14, 18, 10, 14]}
              color="#FFFFFF"
              height={18}
              gap={2}
              barWidth={2}
            />
          )}
        </button>
      </div>
    </div>
  );
};
