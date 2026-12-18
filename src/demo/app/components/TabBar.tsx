import React from 'react';
import { CheckSquare, Home, User, Users } from 'lucide-react';
import { useZekyStore } from '../store';
import { WaveformBars, ZekyMark } from './Icons';

export const TabBar: React.FC<{
  active: 'today' | 'tasks' | 'spaces' | 'account';
  onToday: () => void;
  onTasks: () => void;
  onSpaces: () => void;
  onAccount: () => void;
}> = ({ active, onToday, onTasks, onSpaces, onAccount }) => {
  const { dict } = useZekyStore();
  return (
    <div className="relative z-20 flex h-[60px] shrink-0 items-center justify-around border-t border-[#ECEEF5] bg-white px-2 select-none">
      <button
        type="button"
        data-demo-id="tab-today"
        onClick={onToday}
        className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-transform active:scale-95 cursor-pointer ${
          active === 'today' ? 'text-[#232CE6]' : 'text-[#767B93]'
        }`}
      >
        <Home className={`size-[20px] ${active === 'today' ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] font-semibold">{dict.tabs.today}</span>
      </button>
      <button
        type="button"
        data-demo-id="tab-tasks"
        onClick={onTasks}
        className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-transform active:scale-95 cursor-pointer ${
          active === 'tasks' ? 'text-[#232CE6]' : 'text-[#767B93]'
        }`}
      >
        <CheckSquare className={`size-[20px] ${active === 'tasks' ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] font-semibold">{dict.tabs.tasks}</span>
      </button>
      <button
        type="button"
        data-demo-id="tab-spaces"
        onClick={onSpaces}
        className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-transform active:scale-95 cursor-pointer ${
          active === 'spaces' ? 'text-[#232CE6]' : 'text-[#767B93]'
        }`}
      >
        <Users className={`size-[20px] ${active === 'spaces' ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] font-semibold">{dict.tabs.spaces}</span>
      </button>
      <button
        type="button"
        data-demo-id="tab-account"
        onClick={onAccount}
        className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-transform active:scale-95 cursor-pointer ${
          active === 'account' ? 'text-[#232CE6]' : 'text-[#767B93]'
        }`}
      >
        <User className={`size-[20px] ${active === 'account' ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] font-semibold">{dict.tabs.account}</span>
      </button>
    </div>
  );
};

export const HoldToTalkPill: React.FC<{ onClick: () => void; className?: string }> = ({
  onClick,
  className = '',
}) => {
  const { dict } = useZekyStore();
  return (
    <button
      type="button"
      data-demo-id="hold-to-talk"
      onClick={onClick}
      className={`inline-flex items-center gap-3 rounded-full bg-[#070720] ps-2 pe-4 py-2 text-white shadow-[0_12px_28px_rgba(7,7,32,0.34)] border border-[#232CE6]/35 cursor-pointer hover:bg-[#0D0E33] active:scale-[0.97] transition-all ${className}`}
    >
      <ZekyMark size={30} bg="#232CE6" fg="#FFFFFF" />
      <span className="text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap">
        {dict.holdToTalk}
      </span>
      <WaveformBars
        bars={[6, 14, 20, 10, 18, 12, 6]}
        color="#9AA3FF"
        height={20}
        gap={2}
        barWidth={2}
      />
    </button>
  );
};
