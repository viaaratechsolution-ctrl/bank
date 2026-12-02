import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useMotionProfile } from '../utils/motion';

interface PageBackgroundProps {
  industrySlug?: string;
}

interface BandVisibility {
  top: boolean;
  mid: boolean;
  low: boolean;
}

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

const PARTICLES = [
  { band: 'top' as const, left: '11%', top: '14%', delay: '0s', duration: '19s', size: 3.5, mobile: true },
  { band: 'top' as const, left: '28%', top: '24%', delay: '-5s', duration: '22s', size: 3, mobile: false },
  { band: 'top' as const, left: '64%', top: '18%', delay: '-9s', duration: '18s', size: 3.5, mobile: true },
  { band: 'top' as const, left: '84%', top: '27%', delay: '-3s', duration: '23s', size: 3, mobile: false },
  { band: 'top' as const, left: '46%', top: '11%', delay: '-11s', duration: '20s', size: 3, mobile: true },
  { band: 'mid' as const, left: '16%', top: '42%', delay: '-4s', duration: '21s', size: 3.5, mobile: true },
  { band: 'mid' as const, left: '39%', top: '53%', delay: '-13s', duration: '24s', size: 3, mobile: false },
  { band: 'mid' as const, left: '72%', top: '46%', delay: '-7s', duration: '19s', size: 3.5, mobile: true },
  { band: 'mid' as const, left: '89%', top: '58%', delay: '-15s', duration: '22s', size: 3, mobile: false },
  { band: 'mid' as const, left: '54%', top: '64%', delay: '-2s', duration: '20s', size: 3, mobile: false },
  { band: 'low' as const, left: '14%', top: '76%', delay: '-6s', duration: '21s', size: 3.5, mobile: true },
  { band: 'low' as const, left: '34%', top: '86%', delay: '-12s', duration: '19s', size: 3, mobile: false },
  { band: 'low' as const, left: '68%', top: '81%', delay: '-8s', duration: '23s', size: 3.5, mobile: true },
  { band: 'low' as const, left: '87%', top: '91%', delay: '-14s', duration: '20s', size: 3, mobile: false },
] as const;

const NOISE_SVG_DATA_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

export const PageBackground: React.FC<PageBackgroundProps> = React.memo(({ industrySlug }) => {
  const { prefersReducedMotion, isLiteMode } = useMotionProfile();

  if (isLiteMode || prefersReducedMotion) {
    return null;
  }

  return <PageBackgroundDesktop industrySlug={industrySlug} />;
});

const PageBackgroundDesktop: React.FC<PageBackgroundProps> = ({ industrySlug }) => {
  const { prefersReducedMotion, isLiteMode, hasFinePointer } = useMotionProfile();

  const topBandRef = useRef<HTMLDivElement | null>(null);
  const midBandRef = useRef<HTMLDivElement | null>(null);
  const lowBandRef = useRef<HTMLDivElement | null>(null);
  const orbsLayerRef = useRef<HTMLDivElement | null>(null);
  const shapesLayerRef = useRef<HTMLDivElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  const [bandsInView, setBandsInView] = useState<BandVisibility>({
    top: true,
    mid: true,
    low: true,
  });

  // Shift background orbs slightly per industry while keeping the shared teal/green palette
  const slugShift = useMemo(() => {
    if (!industrySlug) return { xA: 0, xB: 0, yShift: 0 };
    const h = hashSlug(industrySlug);
    return {
      xA: ((h % 7) - 3) * 3,
      xB: (((h >> 3) % 7) - 3) * 3,
      yShift: (((h >> 5) % 5) - 2) * 1.5,
    };
  }, [industrySlug]);

  // Pause off-screen vertical bands
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const map = new Map<Element, keyof BandVisibility>();
    if (topBandRef.current) map.set(topBandRef.current, 'top');
    if (midBandRef.current) map.set(midBandRef.current, 'mid');
    if (lowBandRef.current) map.set(lowBandRef.current, 'low');

    if (map.size === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setBandsInView((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const entry of entries) {
            const key = map.get(entry.target);
            if (key && next[key] !== entry.isIntersecting) {
              next[key] = entry.isIntersecting;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );

    map.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Subtle transform-only scroll parallax (max 36px differential)
  useEffect(() => {
    if (prefersReducedMotion || isLiteMode || typeof window === 'undefined') {
      if (orbsLayerRef.current) orbsLayerRef.current.style.transform = '';
      if (shapesLayerRef.current) shapesLayerRef.current.style.transform = '';
      return;
    }

    let rafId: number | null = null;
    const updateParallax = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const orbY = -(ratio * 22);
      const shapeY = ratio * 14;
      if (orbsLayerRef.current) {
        orbsLayerRef.current.style.transform = `translate3d(0, ${orbY.toFixed(1)}px, 0)`;
      }
      if (shapesLayerRef.current) {
        shapesLayerRef.current.style.transform = `translate3d(0, ${shapeY.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (rafId !== null || document.hidden) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [prefersReducedMotion, isLiteMode]);

  // Desktop-only soft cursor glow (stops rAF loop automatically when settled)
  useEffect(() => {
    if (prefersReducedMotion || !hasFinePointer || typeof window === 'undefined') return;
    const glowEl = cursorGlowRef.current;
    if (!glowEl) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId: number | null = null;
    let hasMoved = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glowEl.style.transform = `translate3d(${(currentX - 270).toFixed(1)}px, ${(
        currentY - 270
      ).toFixed(1)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        glowEl.style.opacity = 'var(--cursor-glow-opacity)';
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerLeave = () => {
      glowEl.style.opacity = '0';
      hasMoved = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [prefersReducedMotion, hasFinePointer]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Sentinel bands to pause off-screen animations cleanly */}
      <div ref={topBandRef} className="absolute inset-x-0 top-0 h-[34%]" />
      <div ref={midBandRef} className="absolute inset-x-0 top-[33%] h-[34%]" />
      <div ref={lowBandRef} className="absolute inset-x-0 top-[66%] h-[34%]" />

      {/* Layer 3: Subtle Middle Grid Pattern + Shimmer */}
      <div
        data-ambient-paused={bandsInView.mid ? 'false' : 'true'}
        className="absolute inset-x-0 top-[24%] h-[42%] overflow-hidden opacity-45"
      >
        <div className="ambient-grid absolute -inset-6" />
        <div className="ambient-grid-shimmer absolute inset-0" />
      </div>

      {/* Layer 2: Pre-Blurred Drifting Teal/Green Glow Orbs across sections */}
      <div ref={orbsLayerRef} className="absolute inset-0">
        {/* Orb 1: Mid-top behind Industries / Demo */}
        <div
          data-ambient-paused={bandsInView.top ? 'false' : 'true'}
          className="absolute inset-x-0 top-[14%] h-[420px]"
        >
          <div
            className="orb-drift-a absolute rounded-full blur-[135px] h-[360px] w-[520px] md:h-[420px] md:w-[660px]"
            style={{
              left: `${12 + slugShift.xA}%`,
              top: `${slugShift.yShift}%`,
              background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
            }}
          />
        </div>

        {/* Orb 2: Mid-section behind About / Workflow */}
        <div
          data-ambient-paused={bandsInView.mid ? 'false' : 'true'}
          className="absolute inset-x-0 top-[39%] h-[440px]"
        >
          <div
            className="orb-drift-b absolute rounded-full blur-[140px] h-[320px] w-[460px] md:h-[400px] md:w-[620px]"
            style={{
              right: `${8 + slugShift.xB}%`,
              background: 'radial-gradient(circle, var(--accent) 0%, transparent 72%)',
            }}
          />
        </div>

        {/* Orb 3: Lower-mid behind Team */}
        <div
          data-ambient-paused={bandsInView.mid ? 'false' : 'true'}
          className="absolute inset-x-0 top-[59%] h-[420px]"
        >
          <div
            className="orb-drift-a absolute rounded-full blur-[140px] h-[380px] w-[580px]"
            style={{
              left: `${50 + slugShift.xA}%`,
              transform: 'translateX(-50%)',
              animationDelay: '-9s',
              background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
            }}
          />
        </div>

        {/* Orb 4: Lower band behind CTA / Footer */}
        <div
          data-ambient-paused={bandsInView.low ? 'false' : 'true'}
          className="absolute inset-x-0 bottom-[6%] h-[380px]"
        >
          <div
            className="orb-drift-b absolute rounded-full blur-[135px] h-[300px] w-[420px] md:h-[360px] md:w-[560px]"
            style={{
              left: `${18 - slugShift.xB}%`,
              animationDelay: '-4s',
              background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
            }}
          />
        </div>

        {/* Orb 5: Footer subtle green accent glow */}
        <div
          data-ambient-paused={bandsInView.low ? 'false' : 'true'}
          className="absolute inset-x-0 bottom-[1%] h-[300px]"
        >
          <div
            className="orb-drift-a absolute rounded-full blur-[130px] h-[280px] w-[460px]"
            style={{
              right: `${14 + slugShift.xA}%`,
              animationDelay: '-14s',
              background: 'radial-gradient(circle, var(--accent) 0%, transparent 74%)',
            }}
          />
        </div>
      </div>

      {/* Layer 4: Faint Decorative Geometry & Product Line-Art (opacity < 0.12) */}
      <div ref={shapesLayerRef} className="absolute inset-0">
        {/* Top-mid outlined concentric ring */}
        <div
          data-ambient-paused={bandsInView.top ? 'false' : 'true'}
          className="shape-float absolute top-[21%] start-[4%] opacity-[0.07]"
        >
          <svg width="112" height="112" viewBox="0 0 112 112" fill="none">
            <circle cx="56" cy="56" r="52" stroke="var(--primary)" strokeWidth="1" strokeDasharray="5 7" />
            <circle cx="56" cy="56" r="34" stroke="var(--foreground)" strokeWidth="0.75" strokeOpacity="0.6" />
          </svg>
        </div>

        {/* Small floating '+' cross markers */}
        <div
          data-ambient-paused={bandsInView.top ? 'false' : 'true'}
          className="shape-spin absolute top-[30%] end-[6%] opacity-[0.09]"
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <path d="M13 3V23M3 13H23" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Mid-section faint checklist line-art */}
        <div
          data-ambient-paused={bandsInView.mid ? 'false' : 'true'}
          className="shape-float absolute top-[44%] start-[3%] opacity-[0.06]"
          style={{ animationDelay: '-8s' }}
        >
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
            <rect x="14" y="12" width="68" height="72" rx="12" stroke="var(--primary)" strokeWidth="1.2" />
            <path d="M28 34L34 40L44 29" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="50" y1="35" x2="70" y2="35" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M28 52L34 58L44 47" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="50" y1="53" x2="66" y2="53" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="28" y1="69" x2="62" y2="69" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
          </svg>
        </div>

        {/* Mid-section faint calendar / branch grid line-art */}
        <div
          data-ambient-paused={bandsInView.mid ? 'false' : 'true'}
          className="shape-float absolute top-[57%] end-[4%] opacity-[0.06]"
          style={{ animationDelay: '-14s' }}
        >
          <svg width="92" height="92" viewBox="0 0 92 92" fill="none">
            <rect x="14" y="20" width="64" height="58" rx="10" stroke="var(--foreground)" strokeWidth="1.2" />
            <line x1="14" y1="36" x2="78" y2="36" stroke="var(--primary)" strokeWidth="1.2" />
            <line x1="32" y1="14" x2="32" y2="26" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="60" y1="14" x2="60" y2="26" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="32" cy="50" r="3" stroke="var(--primary)" strokeWidth="1.2" />
            <circle cx="46" cy="50" r="3" stroke="var(--foreground)" strokeWidth="1.2" />
            <circle cx="60" cy="62" r="3" stroke="var(--primary)" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Lower section faint chat bubble & ring */}
        <div
          data-ambient-paused={bandsInView.low ? 'false' : 'true'}
          className="shape-float absolute top-[76%] start-[5%] opacity-[0.065]"
          style={{ animationDelay: '-5s' }}
        >
          <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
            <path
              d="M16 26C16 20.477 20.477 16 26 16H62C67.523 16 72 20.477 72 26V50C72 55.523 67.523 60 62 60H36L20 72V60H26"
              stroke="var(--primary)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="30" y1="34" x2="58" y2="34" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="30" y1="44" x2="48" y2="44" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
          </svg>
        </div>

        {/* Lower-right rotating ring + cross */}
        <div
          data-ambient-paused={bandsInView.low ? 'false' : 'true'}
          className="shape-spin absolute bottom-[10%] end-[5%] opacity-[0.075]"
        >
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
            <circle cx="42" cy="42" r="36" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 8" />
            <path d="M42 32V52M32 42H52" stroke="var(--foreground)" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Layer 5: Tiny Upward Floating Particles (Desktop only) */}
      {PARTICLES.map((p, idx) => (
        <div
          key={idx}
          data-ambient-paused={bandsInView[p.band] ? 'false' : 'true'}
          className="ambient-particle absolute rounded-full bg-primary"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: 0.2,
          }}
        />
      ))}

      {/* Layer 8: Soft Cursor-Following Teal Glow (Desktop Fine-Pointer Only) */}
      {hasFinePointer && !prefersReducedMotion && (
        <div
          ref={cursorGlowRef}
          className="fixed left-0 top-0 size-[540px] rounded-full opacity-0 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 68%)',
          }}
        />
      )}

      {/* Layer 9: Subtle Static Film Noise Overlay (< 3% opacity, desktop) */}
      <div
        className="fixed inset-0"
        style={{
          backgroundImage: NOISE_SVG_DATA_URI,
          backgroundRepeat: 'repeat',
          opacity: 'var(--noise-opacity)',
        }}
      />
    </div>
  );
};
