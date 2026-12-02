import React, { useMemo } from 'react';
import { useMotionProfile } from '../utils/motion';

interface AmbientBackgroundProps {
  inView: boolean;
  variant?: 'home' | 'industry';
  industrySlug?: string;
}

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export const AmbientBackground: React.FC<AmbientBackgroundProps> = React.memo(
  ({ inView, variant = 'home', industrySlug }) => {
    const { isLiteMode } = useMotionProfile();

    const orbOffset = useMemo(() => {
      if (!industrySlug) return { leftA: 22, rightB: 16 };
      const h = hashSlug(industrySlug);
      return {
        leftA: 14 + (h % 16),
        rightB: 10 + ((h >> 4) % 16),
      };
    }, [industrySlug]);

    // Mobile Lite Mode: ONE static soft radial-gradient glow only (no blur filter, no animation, no grid shimmer, no SVG shapes)
    if (isLiteMode) {
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(ellipse 85% 65% at 50% 18%, var(--accent-soft) 0%, transparent 72%)',
          }}
        />
      );
    }

    return (
      <div
        aria-hidden="true"
        data-ambient-paused={inView ? 'false' : 'true'}
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Layer 3: Subtle Dotted Grid + Soft Radial Fade Mask + Slow Moving Shimmer */}
        <div className="ambient-grid absolute -inset-6 opacity-60" />
        <div className="ambient-grid-shimmer absolute inset-0" />

        {/* Layer 2: Large Pre-Blurred Drifting Teal / Green Glow Orbs (Out of Phase) */}
        <div
          className={`orb-drift-a absolute top-0 rounded-full blur-[140px] ${
            variant === 'home' ? 'h-[400px] w-[620px]' : 'h-[380px] w-[580px]'
          }`}
          style={{
            left: `${orbOffset.leftA}%`,
            background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 70%)',
          }}
        />

        <div
          className={`orb-drift-b absolute top-12 rounded-full blur-[140px] ${
            variant === 'home' ? 'h-[340px] w-[520px]' : 'h-[320px] w-[480px]'
          }`}
          style={{
            right: `${orbOffset.rightB}%`,
            background: 'radial-gradient(circle, var(--accent) 0%, transparent 72%)',
          }}
        />

        {/* Layer 4: Faint Hero Decorative Geometry & Workspace Line-Art (opacity < 0.12) */}
        <div className="shape-float absolute top-14 start-[6%] opacity-[0.08]">
          <svg width="78" height="78" viewBox="0 0 78 78" fill="none">
            <circle
              cx="39"
              cy="39"
              r="35"
              stroke="var(--primary)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="39"
              cy="39"
              r="20"
              stroke="var(--foreground)"
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
          </svg>
        </div>

        <div className="shape-spin absolute top-20 end-[9%] opacity-[0.085]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3V21M3 12H21"
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div
          className="shape-float absolute bottom-14 end-[6%] opacity-[0.06]"
          style={{ animationDelay: '-11s' }}
        >
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
            <rect
              x="16"
              y="18"
              width="52"
              height="54"
              rx="8"
              stroke="var(--primary)"
              strokeWidth="1.2"
            />
            <line
              x1="28"
              y1="32"
              x2="40"
              y2="32"
              stroke="var(--foreground)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line
              x1="46"
              y1="32"
              x2="56"
              y2="32"
              stroke="var(--primary)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line
              x1="28"
              y1="45"
              x2="40"
              y2="45"
              stroke="var(--primary)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line
              x1="46"
              y1="45"
              x2="56"
              y2="45"
              stroke="var(--foreground)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <rect
              x="35"
              y="56"
              width="14"
              height="16"
              rx="2"
              stroke="var(--foreground)"
              strokeWidth="1.1"
            />
          </svg>
        </div>
      </div>
    );
  }
);
