import { useEffect, useState } from 'react';

export interface MotionProfile {
  prefersReducedMotion: boolean;
  isLiteMode: boolean;
  isCompactDevice: boolean;
  hasFinePointer: boolean;
}

function readMotionProfile(): MotionProfile {
  if (typeof window === 'undefined') {
    return {
      prefersReducedMotion: false,
      isLiteMode: false,
      isCompactDevice: false,
      hasFinePointer: true,
    };
  }

  const prefersReducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const isSmallViewport = Boolean(
    window.matchMedia?.('(max-width: 1023px)').matches
  );
  const cores =
    typeof navigator !== 'undefined' && typeof navigator.hardwareConcurrency === 'number'
      ? navigator.hardwareConcurrency
      : 8;
  const mem =
    typeof navigator !== 'undefined' &&
    'deviceMemory' in navigator &&
    typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === 'number'
      ? ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8)
      : 8;

  const isLowEndHardware = cores <= 4 || mem <= 4;
  const isLiteMode = isSmallViewport || isLowEndHardware;
  const hasFinePointer = Boolean(
    window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
  );

  if (typeof document !== 'undefined') {
    document.documentElement.dataset.lite = isLiteMode ? 'true' : 'false';
  }

  return {
    prefersReducedMotion,
    isLiteMode,
    isCompactDevice: isLiteMode,
    hasFinePointer,
  };
}

export function useMotionProfile(): MotionProfile {
  const [profile, setProfile] = useState<MotionProfile>(readMotionProfile);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqSmall = window.matchMedia('(max-width: 1023px)');
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');

    const sync = () => {
      const next = readMotionProfile();
      setProfile((prev) =>
        prev.prefersReducedMotion === next.prefersReducedMotion &&
        prev.isLiteMode === next.isLiteMode &&
        prev.hasFinePointer === next.hasFinePointer
          ? prev
          : next
      );
    };

    sync();
    mqReduced.addEventListener('change', sync);
    mqSmall.addEventListener('change', sync);
    mqFine.addEventListener('change', sync);
    return () => {
      mqReduced.removeEventListener('change', sync);
      mqSmall.removeEventListener('change', sync);
      mqFine.removeEventListener('change', sync);
    };
  }, []);

  return profile;
}

export function supportsViewTransitions(): boolean {
  if (typeof document === 'undefined') return false;
  return (
    'startViewTransition' in document &&
    typeof (document as Document & { startViewTransition?: unknown }).startViewTransition ===
      'function'
  );
}

const highlightTimers = new WeakMap<HTMLElement, number>();

export function scrollToSectionWithHighlight(sectionId: string, reducedMotion = false): boolean {
  if (typeof document === 'undefined') return false;
  const target = document.getElementById(sectionId);
  if (!target) return false;

  target.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  if (!reducedMotion) {
    const existing = highlightTimers.get(target);
    if (existing) window.clearTimeout(existing);

    delete target.dataset.navHighlighted;
    // Force reflow so re-clicking the same anchor replays the soft highlight cleanly
    void target.offsetWidth;
    target.dataset.navHighlighted = 'true';

    const timer = window.setTimeout(() => {
      delete target.dataset.navHighlighted;
      highlightTimers.delete(target);
    }, 950);
    highlightTimers.set(target, timer);
  }

  return true;
}
