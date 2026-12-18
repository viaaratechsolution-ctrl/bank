import React from 'react';

/** Small pill-segment progress bar used in Spaces, Goals, Projects, Team progress */
export const ProgressSegments: React.FC<{
  filled: number;
  total: number;
  height?: number;
  className?: string;
}> = ({ filled, total, height = 7, className = '' }) => (
  <div className={`flex items-center gap-[3px] w-full ${className}`} aria-hidden="true">
    {Array.from({ length: total }).map((_, i) => (
      <span
        key={i}
        className="flex-1 rounded-[2px]"
        style={{
          height: `${height}px`,
          backgroundColor: i < filled ? '#232CE6' : '#C9CEF7',
        }}
      />
    ))}
  </div>
);

/** Two-row rounded-square block grid used on Marketing space and Goal detail hero */
export const BlockProgressGrid: React.FC<{
  filled: number;
  total: number;
  dark?: boolean;
  className?: string;
}> = ({ filled, total, dark = false, className = '' }) => (
  <div className={`grid grid-cols-10 gap-[5px] ${className}`} aria-hidden="true">
    {Array.from({ length: total }).map((_, i) => (
      <span
        key={i}
        className="h-[24px] rounded-[6px]"
        style={{
          backgroundColor: i < filled ? '#232CE6' : dark ? '#262849' : '#ECEEF5',
        }}
      />
    ))}
  </div>
);

/** Thick pill block bar used in Project Stages card (5 wide segments) */
export const StageBlocksBar: React.FC<{
  filled: number;
  total: number;
}> = ({ filled, total }) => (
  <div className="flex items-center gap-[6px]" aria-hidden="true">
    {Array.from({ length: total }).map((_, i) => (
      <span
        key={i}
        className="h-[22px] flex-1 rounded-[6px]"
        style={{
          backgroundColor: i < filled ? '#232CE6' : '#FFFFFF',
          border: i < filled ? 'none' : '1px solid #E5E7F0',
        }}
      />
    ))}
  </div>
);
