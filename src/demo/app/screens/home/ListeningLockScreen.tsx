import React, { useEffect, useState } from 'react';
import { WaveformBars, ZekyMark } from '../../components/Icons';
import { useZekyStore } from '../../store';

export const ListeningLockScreen: React.FC = () => {
  const { data, nav, dict } = useZekyStore();
  const fullText = data.pack.voiceCommand.lockText;
  const words = fullText.split(' ');
  const [shown, setShown] = useState(words.length);

  useEffect(() => {
    setShown(2);
    const id = window.setInterval(() => {
      setShown((n) => (n < words.length ? n + 1 : n));
    }, 260);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={nav.pop}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === 'Escape') nav.pop();
      }}
      className="flex flex-1 min-h-0 flex-col items-center justify-between bg-[#070720] text-white px-5 pt-10 pb-8 cursor-pointer"
    >
      <div className="text-center">
        <p className="text-[14px] font-medium text-white/75">{dict.home.lockDate}</p>
        <p className="text-[76px] font-bold tracking-[-0.04em] leading-none mt-2 tabular-nums">
          9:41
        </p>
      </div>

      <div
        className="w-full rounded-[24px] border border-[#232CE6]/40 bg-[#0E1238] px-5 py-5 shadow-[0_16px_44px_rgba(0,0,0,0.5)]"
        onClick={(e) => {
          e.stopPropagation();
          nav.replace('today');
          nav.openSheet('got-it');
        }}
      >
        <div className="inline-flex items-center gap-2 mb-3">
          <ZekyMark size={24} bg="#232CE6" fg="#FFFFFF" />
          <span className="text-[13px] font-semibold text-white/85">{dict.common.listening}</span>
        </div>
        <p className="text-[20px] font-bold leading-[1.25] tracking-[-0.02em] mb-4">
          {words.slice(0, shown).join(' ')}
        </p>
        <div dir="ltr">
          <WaveformBars
            bars={[
              8, 16, 26, 12, 22, 30, 14, 24, 18, 28, 12, 20, 26, 16, 22, 10, 18, 24, 12, 20, 14, 8,
            ]}
            color="#9AA3FF"
            height={32}
            gap={4}
            barWidth={2.5}
            animated
          />
        </div>
      </div>
    </div>
  );
};
