import React from 'react';
import { BellOff, Signal, Wifi } from 'lucide-react';

interface StatusBarProps {
  variant: 'light' | 'dark' | 'chat-empty';
}

export const StatusBar: React.FC<StatusBarProps> = ({ variant }) => {
  // Unique Chat (empty) status bar from Chats___Calls_9e1fc2dd.jpg (#2)
  if (variant === 'chat-empty') {
    return (
      <div
        dir="ltr"
        className="relative z-30 flex h-[40px] shrink-0 items-center justify-between px-5 text-[13px] font-semibold text-[#0C0C1A] select-none bg-white"
      >
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span>8:14</span>
          <span
            className="inline-flex size-[12px] items-center justify-center rounded-[3px] bg-[#0C0C1A] text-[8px] font-bold text-white leading-none"
            aria-hidden="true"
          >
            8
          </span>
        </span>
        <span className="inline-flex items-center gap-1 text-[#0C0C1A]" aria-hidden="true">
          <BellOff className="size-3.5 text-[#374151]" />
          <Signal className="size-3.5" />
          <Wifi className="size-3.5" />
          <span className="inline-flex h-[14px] min-w-[24px] items-center justify-center rounded-full border border-[#374151] px-1 text-[9px] font-bold tabular-nums leading-none">
            87
          </span>
        </span>
      </div>
    );
  }

  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-white' : 'text-[#0C0C1A]';
  const bg = isDark ? 'bg-[#070720]' : 'bg-white';

  return (
    <div
      dir="ltr"
      className={`relative z-30 flex h-[48px] shrink-0 items-center justify-between px-7 pt-1 text-[14px] font-bold tracking-[-0.02em] select-none ${textColor} ${bg}`}
    >
      <span className="tabular-nums">9:41</span>
      <span
        className="absolute left-1/2 top-[11px] h-[30px] w-[112px] -translate-x-1/2 rounded-full bg-black"
        aria-hidden="true"
      />
      <span className={`flex items-center gap-1.5 ${textColor}`} aria-hidden="true">
        <Signal className="size-3.5" />
        <Wifi className="size-3.5" />
        <span className="relative inline-flex items-center">
          <span
            className={`inline-block h-[11px] w-[22px] rounded-[3.5px] border ${
              isDark ? 'border-white/60' : 'border-[#0C0C1A]/50'
            } p-[1.5px]`}
          >
            <span
              className={`block h-full w-full rounded-[1.5px] ${
                isDark ? 'bg-white' : 'bg-[#0C0C1A]'
              }`}
            />
          </span>
          <span
            className={`ml-[1px] inline-block h-[4px] w-[1.5px] rounded-r-[1px] ${
              isDark ? 'bg-white/60' : 'bg-[#0C0C1A]/50'
            }`}
          />
        </span>
      </span>
    </div>
  );
};
