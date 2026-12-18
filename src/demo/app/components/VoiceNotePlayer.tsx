import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useZekyStore } from '../store';

const DEFAULT_BARS = [6, 12, 18, 10, 22, 14, 8, 20, 16, 10, 18, 12, 8, 16, 20, 10, 14, 8];

export const VoiceNotePlayer: React.FC<{
  bars?: number[];
  durationSec?: number;
  label?: string;
  variant?: 'card' | 'bubble-light' | 'bubble-blue' | 'audio-row';
  activeColor?: string;
  inactiveColor?: string;
  className?: string;
}> = ({
  bars = DEFAULT_BARS,
  durationSec = 6,
  label,
  variant = 'card',
  className = '',
}) => {
  const { dict } = useZekyStore();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1

  useEffect(() => {
    if (!playing) return;
    const stepMs = 80;
    const delta = stepMs / (durationSec * 1000);
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p + delta >= 1) {
          setPlaying(false);
          return 0;
        }
        return p + delta;
      });
    }, stepMs);
    return () => window.clearInterval(id);
  }, [durationSec, playing]);

  const isBlueBubble = variant === 'bubble-blue';
  const filledColor = isBlueBubble ? '#FFFFFF' : '#232CE6';
  const emptyColor = isBlueBubble ? 'rgba(255,255,255,0.38)' : '#C8CEEE';

  const filledCount = playing || progress > 0 ? Math.max(1, Math.round(progress * bars.length)) : bars.length;

  return (
    <div
      dir="ltr"
      className={`flex items-center gap-3 ${
        variant === 'card'
          ? 'rounded-[16px] bg-[#F3F4F8] px-3.5 py-3'
          : variant === 'audio-row'
            ? 'rounded-[14px] bg-[#F3F4F8] px-3.5 py-2.5'
            : ''
      } ${className}`}
    >
      <button
        type="button"
        aria-label={playing ? dict.common.pauseVoiceNote : dict.common.playVoiceNote}
        onClick={(e) => {
          e.stopPropagation();
          setPlaying((v) => !v);
        }}
        className={`size-[34px] shrink-0 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${
          isBlueBubble ? 'bg-white text-[#232CE6]' : 'bg-[#232CE6] text-white'
        }`}
      >
        {playing ? (
          <Pause className="size-3.5 fill-current" />
        ) : (
          <Play className="size-3.5 fill-current ml-0.5" />
        )}
      </button>

      <div className="flex flex-1 items-center gap-[2.5px] h-[24px] min-w-0">
        {bars.map((h, i) => (
          <span
            key={i}
            className="rounded-full transition-colors duration-100 shrink-0"
            style={{
              width: '2.5px',
              height: `${Math.min(22, h)}px`,
              backgroundColor:
                i < filledCount ? filledColor : emptyColor,
            }}
          />
        ))}
      </div>

      {label && (
        <span
          className={`shrink-0 text-[11px] font-medium tabular-nums ${
            isBlueBubble ? 'text-white/85' : 'text-[#8B90A6]'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};
