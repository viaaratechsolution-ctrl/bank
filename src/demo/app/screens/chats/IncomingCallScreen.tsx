import React from 'react';
import { Phone, X } from 'lucide-react';
import { ZekyVoiceOrb } from '../../components/Icons';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';

export const IncomingCallScreen: React.FC = () => {
  const { data, nav, locale, dict } = useZekyStore();
  const spaceName = data.spaces[0]?.name || dict.common.team;
  const answerLabel = locale === 'en' ? 'Answer' : dict.chats.accept;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#070720] text-white px-6 pt-6 pb-8">
      <div>
        <p className="text-[12.5px] font-medium text-[#8E94B8]">
          {dict.chats.voiceCallFrom(spaceName)}
        </p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] text-white mt-0.5">
          {localizePerson('Ahmed Ali', locale)}
        </h1>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <ZekyVoiceOrb size="lg" animated />
      </div>

      <div className="flex items-center justify-around px-6">
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            aria-label={dict.chats.decline}
            onClick={nav.pop}
            className="size-[60px] rounded-full bg-[#DC3545] flex items-center justify-center text-white shadow-lg hover:brightness-110 transition cursor-pointer"
          >
            <X className="size-[24px] stroke-[2.5]" />
          </button>
          <span className="text-[11.5px] font-medium text-[#A1A6C7]">{dict.chats.decline}</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            data-demo-id="call-answer"
            aria-label={answerLabel}
            onClick={() => nav.replace('active-call')}
            className="size-[60px] rounded-full bg-white flex items-center justify-center text-[#070720] shadow-lg hover:scale-[1.03] transition cursor-pointer"
          >
            <Phone className="size-[22px] stroke-[2.2]" />
          </button>
          <span className="text-[11.5px] font-medium text-[#A1A6C7]">{answerLabel}</span>
        </div>
      </div>
    </div>
  );
};
