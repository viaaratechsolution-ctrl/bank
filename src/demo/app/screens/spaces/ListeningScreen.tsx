import React, { useEffect, useState } from 'react';
import { Check, Keyboard, X } from 'lucide-react';
import { ZekyMark, ZekyVoiceOrb } from '../../components/Icons';
import { useZekyStore } from '../../store';

export const ListeningScreen: React.FC = () => {
  const { data, nav, dict, openNewTaskSheet } = useZekyStore();
  const vc = data.pack.voiceCommand;
  const firstWords = vc.firstPart.split(' ');
  const secondWords = vc.secondPart.split(' ');
  const totalWords = firstWords.length + secondWords.length;

  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    setWordCount(1);
    const id = window.setInterval(() => {
      setWordCount((n) => (n < totalWords ? n + 1 : n));
    }, 170);
    return () => window.clearInterval(id);
  }, [totalWords, vc.firstPart]);

  const shownFirst = firstWords.slice(0, Math.min(firstWords.length, wordCount)).join(' ');
  const shownSecond =
    wordCount > firstWords.length
      ? secondWords.slice(0, wordCount - firstWords.length).join(' ')
      : '';

  const showChip1 = wordCount >= Math.max(4, firstWords.length - 2);
  const showChip2 = wordCount >= totalWords - 1;

  const finishToGotIt = () => {
    nav.pop();
    nav.openSheet('got-it');
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#070720] text-white px-6 pt-2 pb-7">
      <div className="flex items-center justify-between mb-8">
        <div className="inline-flex items-center gap-2.5">
          <ZekyMark size={26} bg="#FFFFFF" fg="#070720" />
          <span className="text-[14px] font-semibold text-white/90">{dict.common.listening}</span>
        </div>
        <button
          type="button"
          aria-label={dict.common.close}
          onClick={nav.pop}
          className="p-1.5 text-white/80 hover:text-white active:scale-95 transition-all cursor-pointer"
        >
          <X className="size-[22px] stroke-[2]" />
        </button>
      </div>

      <div className="max-w-[320px] min-h-[150px]">
        <p className="text-[28px] font-bold leading-[1.2] tracking-[-0.025em]">
          <span className="text-white">{shownFirst}</span>{' '}
          <span className="text-[#787DA0]">{shownSecond}</span>
        </p>
        <div className="flex items-center gap-2 mt-5 min-h-[28px]">
          {showChip1 && (
            <span className="rounded-full border border-[#323A78] bg-[#10133C] px-3 py-1 text-[12px] font-semibold text-[#8E98FF]">
              {vc.chips[0]}
            </span>
          )}
          {showChip2 && (
            <span className="rounded-full border border-[#323A78] bg-[#10133C] px-3 py-1 text-[12px] font-semibold text-[#8E98FF]">
              {vc.chips[1]}
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <ZekyVoiceOrb size="lg" animated />
      </div>

      <div className="flex items-center justify-between px-4">
        <button
          type="button"
          aria-label={dict.spaces.typeInstead}
          onClick={() => {
            nav.pop();
            openNewTaskSheet();
          }}
          className="size-[48px] rounded-full bg-[#171933] flex items-center justify-center text-white/85 hover:bg-[#23264D] active:scale-95 transition-all cursor-pointer"
        >
          <Keyboard className="size-[20px] stroke-[1.9]" />
        </button>
        <button
          type="button"
          aria-label={dict.home.stopListening}
          onClick={nav.pop}
          className="size-[68px] rounded-full bg-white flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] cursor-pointer active:scale-95 transition-transform"
        >
          <span className="size-[18px] rounded-[4px] bg-[#070720]" />
        </button>
        <button
          type="button"
          data-demo-id="listening-confirm"
          aria-label={dict.spaces.confirm}
          onClick={finishToGotIt}
          className="size-[48px] rounded-full bg-[#171933] flex items-center justify-center text-white hover:bg-[#23264D] active:scale-95 transition-all cursor-pointer"
        >
          <Check className="size-[20px] stroke-[2.2]" />
        </button>
      </div>
    </div>
  );
};
