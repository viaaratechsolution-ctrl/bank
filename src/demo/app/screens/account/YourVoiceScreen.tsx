import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Mic,
  Trash2,
  Volume2,
} from 'lucide-react';
import { Toggle } from '../../components/Controls';
import { WaveformBars } from '../../components/Icons';
import { ACCENT_PRESETS } from '../../constants';
import { localizeOption } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { cycleValue } from '../../utils/time';

export const YourVoiceScreen: React.FC = () => {
  const { data, nav, dict, locale, updateVoice, showFeedback } = useZekyStore();
  const v = data.voice;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#070720] text-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-white active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] leading-tight mb-4">
        {dict.account.yourVoice}
      </h1>

      <div className="rounded-[20px] bg-[#101440] border border-[#232CE6]/30 px-5 py-6 text-center mb-5">
        <div className="flex justify-center mb-4" dir="ltr">
          <WaveformBars
            bars={[
              8, 16, 28, 14, 24, 34, 18, 30, 20, 36, 16, 28, 22, 32, 14, 24, 18, 26, 12, 8,
            ]}
            color={v.voicePrintActive ? '#9AA3FF' : '#4B527A'}
            height={38}
            gap={4}
            barWidth={2.5}
            animated={v.voicePrintActive}
          />
        </div>
        <p className="text-[18px] font-bold leading-snug">
          {v.voicePrintActive ? dict.account.zekyKnowsVoice : dict.account.voicePrintDeletedTitle}
        </p>
        <p className="text-[12px] font-medium text-[#A1A6C7] mt-1">
          {v.voicePrintActive ? dict.account.recordedNov12 : dict.account.reRecordHint}
        </p>
      </div>

      <div className="divide-y divide-white/10 mb-5">
        <div className="flex items-center justify-between py-3.5">
          <div>
            <p className="text-[14px] font-bold">{dict.account.heyZekyLabel}</p>
            <p className="text-[11.5px] font-medium text-[#A1A6C7]">
              {dict.account.handsFreeSub}
            </p>
          </div>
          <Toggle
            checked={v.heyZeky}
            onChange={() => updateVoice({ heyZeky: !v.heyZeky })}
            ariaLabel={dict.common.heyZeky}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="text-[14px] font-bold">{dict.account.listenLockedLabel}</span>
          <Toggle
            checked={v.listenLocked}
            onChange={() => updateVoice({ listenLocked: !v.listenLocked })}
            ariaLabel={dict.account.listenLockedLabel}
          />
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="text-[14px] font-bold">{dict.account.replyOutLoudLabel}</span>
          <Toggle
            checked={v.replyOutLoud}
            onChange={() => updateVoice({ replyOutLoud: !v.replyOutLoud })}
            ariaLabel={dict.account.replyOutLoudLabel}
          />
        </div>
      </div>

      <div className="divide-y divide-white/10 border-y border-white/10 mb-5">
        <button
          type="button"
          onClick={() => updateVoice({ accent: cycleValue(ACCENT_PRESETS, v.accent) })}
          className="w-full flex items-center justify-between py-3.5 cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold">
            <Globe className="size-[17px] text-[#8E98FF]" />
            <span>{dict.account.accentLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#A1A6C7]">
            <span>{localizeOption(v.accent, locale)}</span>
            <ChevronRight className="size-4 rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            updateVoice({ voicePrintActive: true });
            showFeedback(dict.account.voicePrintUpdated);
          }}
          className="w-full flex items-center justify-between py-3.5 cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold">
            <Mic className="size-[17px] text-[#8E98FF]" />
            <span>{dict.account.recordVoiceAgain}</span>
          </span>
          <ChevronRight className="size-4 text-[#A1A6C7] rtl:rotate-180" />
        </button>

        <button
          type="button"
          onClick={() => nav.push('listening-lock')}
          className="w-full flex items-center justify-between py-3.5 cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold">
            <Volume2 className="size-[17px] text-[#8E98FF]" />
            <span>{dict.account.testVoice}</span>
          </span>
          <ChevronRight className="size-4 text-[#A1A6C7] rtl:rotate-180" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          updateVoice({ voicePrintActive: false });
          showFeedback(dict.feedback.voicePrintDeleted);
        }}
        className="inline-flex items-center gap-2.5 py-2 text-[14px] font-semibold text-[#F87171] active:opacity-75 cursor-pointer"
      >
        <Trash2 className="size-[17px]" />
        <span>{dict.account.deleteVoicePrint}</span>
      </button>
    </div>
  );
};
