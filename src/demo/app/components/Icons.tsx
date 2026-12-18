import React from 'react';

/** Exact Zeky chamfered square logo with two vertical rounded bars */
export const ZekyMark: React.FC<{
  className?: string;
  bg?: string;
  fg?: string;
  size?: number;
}> = ({ className = '', bg = '#232CE6', fg = '#FFFFFF', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M11.5 2H26C30.4183 2 34 5.58172 34 10V26C34 30.4183 30.4183 34 26 34H10C5.58172 34 2 30.4183 2 26V11.5C2 10.6716 2.32911 9.87713 2.91421 9.29289L9.29289 2.91421C9.87713 2.32911 10.6716 2 11.5 2Z"
      fill={bg}
    />
    <rect x="12.2" y="12" width="4.4" height="12" rx="2.2" fill={fg} />
    <rect x="19.6" y="12" width="4.4" height="12" rx="2.2" fill={fg} />
  </svg>
);

/** Crisp vertical waveform bars matching Zeky's voice & audio UI */
export const WaveformBars: React.FC<{
  bars?: number[];
  color?: string;
  width?: number;
  height?: number;
  gap?: number;
  barWidth?: number;
  className?: string;
  animated?: boolean;
}> = ({
  bars = [8, 16, 24, 14, 28, 18, 10, 22, 14],
  color = '#FFFFFF',
  height = 28,
  gap = 2.5,
  barWidth = 2.5,
  className = '',
  animated = false,
}) => (
  <span
    className={`inline-flex items-center justify-center ${className}`}
    style={{ gap: `${gap}px`, height: `${height}px` }}
    aria-hidden="true"
  >
    {bars.map((h, i) => (
      <span
        key={i}
        className={animated ? 'voice-wave-bar' : undefined}
        style={{
          width: `${barWidth}px`,
          height: `${Math.min(height, h)}px`,
          borderRadius: '9999px',
          backgroundColor: color,
          animationDelay: animated ? `${(i % 5) * 110}ms` : undefined,
        }}
      />
    ))}
  </span>
);

/** Glowing concentric orb used in Listening, Incoming Call, and Active Call */
export const ZekyVoiceOrb: React.FC<{ size?: 'lg' | 'md'; animated?: boolean }> = ({
  size = 'lg',
  animated = true,
}) => {
  const outer = size === 'lg' ? 236 : 216;
  const mid = size === 'lg' ? 174 : 160;
  const inner = size === 'lg' ? 108 : 102;
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: `${outer}px`, height: `${outer}px` }}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 rounded-full ${animated ? 'zeky-halo-pulse' : ''}`}
        style={{
          background:
            'radial-gradient(circle, rgba(35,44,230,0.34) 0%, rgba(16,22,78,0.52) 55%, rgba(7,7,32,0) 74%)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: `${mid}px`,
          height: `${mid}px`,
          backgroundColor: 'rgba(20, 27, 112, 0.72)',
        }}
      />
      <div
        className="relative rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(35,44,230,0.55)]"
        style={{
          width: `${inner}px`,
          height: `${inner}px`,
          backgroundColor: '#232CE6',
        }}
      >
        <WaveformBars
          bars={[10, 20, 34, 24, 42, 30, 38, 22, 30, 18, 10]}
          color="#FFFFFF"
          height={44}
          gap={3.2}
          barWidth={3}
          animated={animated}
        />
      </div>
    </div>
  );
};
