import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { DEFAULT_JOIN_CODE } from '../../constants';
import { useZekyStore } from '../../store';

export const JoinSpaceSheet: React.FC = () => {
  const { data, nav, dict, joinPreviewSpace } = useZekyStore();
  const [chars, setChars] = useState<string[]>(DEFAULT_JOIN_CODE.split(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const codeComplete = chars.every((c) => c.trim().length === 1);
  const preview = data.pack.joinPreview;

  const handleChange = (idx: number, val: string) => {
    const ch = val.toUpperCase().slice(-1);
    setChars((prev) => {
      const next = [...prev];
      next[idx] = ch;
      return next;
    });
    if (ch && idx < 7) {
      refs.current[idx + 1]?.focus();
    }
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A]">
        {dict.spaces.joinASpace}
      </h2>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">
        {dict.spaces.enterCodeSub}
      </p>

      <div dir="ltr" className="grid grid-cols-8 gap-1.5 mb-4">
        {chars.map((ch, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            maxLength={1}
            value={ch}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !chars[i] && i > 0) {
                refs.current[i - 1]?.focus();
              }
            }}
            className="h-[44px] w-full rounded-[10px] border border-[#E2E5F0] bg-[#F8F9FC] text-center text-[15px] font-bold text-[#0C0C1A] focus:border-[#232CE6] focus:outline-none"
          />
        ))}
      </div>

      {codeComplete && (
        <div className="flex items-center justify-between rounded-[14px] bg-[#ECEEFF] px-4 py-3 mb-4">
          <div>
            <p className="text-[14px] font-bold text-[#232CE6] leading-tight">
              {preview.name}
            </p>
            <p className="text-[12px] font-medium text-[#5A62D6] mt-0.5">
              {dict.spaces.inShortPeople(data.pack.short, preview.peopleCount)}
            </p>
          </div>
          <span className="size-[22px] rounded-[6px] bg-[#232CE6] flex items-center justify-center text-white">
            <Check className="size-3.5 stroke-[3]" />
          </span>
        </div>
      )}

      <button
        type="button"
        disabled={!codeComplete}
        onClick={joinPreviewSpace}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] disabled:opacity-40 active:scale-[0.99] transition-all cursor-pointer"
      >
        {dict.common.join}
      </button>
      <button
        type="button"
        onClick={() => setChars(DEFAULT_JOIN_CODE.split(''))}
        className="w-full pt-3 pb-1 text-center text-[13px] font-bold text-[#232CE6] cursor-pointer"
      >
        {dict.spaces.pasteInviteLink}
      </button>
    </BottomSheet>
  );
};
