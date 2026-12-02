import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

interface ScrollProgressBarProps {
  navigationTick?: number;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = React.memo(
  ({ navigationTick = 0 }) => {
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();

    if (isLiteMode || prefersReducedMotion) {
      return null;
    }

    return <ScrollProgressBarDesktop navigationTick={navigationTick} />;
  }
);

const ScrollProgressBarDesktop: React.FC<ScrollProgressBarProps> = ({ navigationTick = 0 }) => {
  const { isRtl } = useLanguage();
  const barRef = useRef<HTMLDivElement | null>(null);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${next.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (navigationTick <= 0) return;
    setSweeping(true);
    const timer = window.setTimeout(() => {
      setSweeping(false);
    }, 460);
    return () => window.clearTimeout(timer);
  }, [navigationTick]);

  return (
    <>
      {/* Continuous Reading Scroll Indicator (DOM ref updated directly inside rAF, zero React re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] overflow-hidden"
      >
        <div
          ref={barRef}
          className={`h-full w-full bg-primary ${isRtl ? 'origin-right' : 'origin-left'}`}
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Top Accent Sweep During Route Navigation (300-500ms) */}
      {sweeping && (
        <div
          key={navigationTick}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2.5px] overflow-hidden"
        >
          <div
            className={`nav-progress-sweep h-full w-full bg-primary ${
              isRtl ? 'origin-right' : 'origin-left'
            }`}
          />
        </div>
      )}
    </>
  );
};
