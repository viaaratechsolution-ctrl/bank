import React, { useEffect, useState } from 'react';
import { MicOff, UserPlus, Volume2, X } from 'lucide-react';
import { ZekyMark, ZekyVoiceOrb } from '../../components/Icons';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { formatMmSs } from '../../utils/time';

export const ActiveCallScreen: React.FC = () => {
  const { data, nav, locale, dict, toggleCallMuted, toggleCallSpeaker, endCall } =
    useZekyStore();
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const spaceName = data.spaces[0]?.name || dict.common.team;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#070720] text-white px-6 pt-6 pb-8">
      <div>
        <p className="text-[12.5px] font-semibold text-[#6F7AFF]">
          {dict.chats.onTheCall(spaceName, data.callParticipants)}
        </p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] text-white mt-0.5">
          {localizePerson('Ahmed Ali', locale)}
        </h1>
        <p className="text-[13px] font-medium text-[#8E94B8] mt-1 tabular-nums">
          {formatMmSs(elapsedSec)}
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <ZekyVoiceOrb size="md" animated />
      </div>

      <div className="flex items-center gap-3 rounded-[16px] bg-[#10133C] border border-[#242B6E] px-3.5 py-3 mb-6">
        <ZekyMark size={30} bg="#232CE6" fg="#FFFFFF" />
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-white leading-tight">
            {dict.chats.zekyRecordingCall}
          </p>
          <p className="text-[11.5px] font-medium text-[#9DA3C4] mt-0.5">
            {dict.chats.tasksAndSummaryAfter}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            data-demo-id="call-mute"
            onClick={toggleCallMuted}
            className={`size-[50px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              data.callMuted ? 'bg-[#232CE6] text-white' : 'bg-[#171933] text-white/90'
            }`}
          >
            <MicOff className="size-[19px] stroke-[2]" />
          </button>
          <span className="text-[11px] font-medium text-[#A1A6C7]">{dict.chats.mute}</span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={toggleCallSpeaker}
            className={`size-[50px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              data.callSpeaker ? 'bg-[#232CE6] text-white' : 'bg-[#171933] text-white/90'
            }`}
          >
            <Volume2 className="size-[19px] stroke-[2]" />
          </button>
          <span className="text-[11px] font-medium text-[#A1A6C7]">{dict.chats.speaker}</span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={() => nav.openSheet('new-chat')}
            className="size-[50px] rounded-full bg-[#171933] text-white/90 flex items-center justify-center hover:bg-[#232CE6] transition-colors cursor-pointer"
          >
            <UserPlus className="size-[19px] stroke-[2]" />
          </button>
          <span className="text-[11px] font-medium text-[#A1A6C7]">{dict.chats.addPerson}</span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            data-demo-id="call-end"
            aria-label={dict.chats.endCall}
            onClick={() => endCall(formatMmSs(elapsedSec))}
            className="size-[50px] rounded-full bg-[#DC3545] flex items-center justify-center text-white hover:brightness-110 transition cursor-pointer"
          >
            <X className="size-[20px] stroke-[2.5]" />
          </button>
          <span className="text-[11px] font-medium text-[#A1A6C7]">{dict.chats.endCall}</span>
        </div>
      </div>
    </div>
  );
};
