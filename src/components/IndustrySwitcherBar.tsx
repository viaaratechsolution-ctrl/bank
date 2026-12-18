import React, { useEffect, useRef } from 'react';
import { Home } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { INDUSTRY_ICONS } from '../utils/icons';
import { useMotionProfile } from '../utils/motion';

interface IndustrySwitcherBarProps {
  activeSlug: string;
  onSelectIndustry: (path: string) => void;
}

export const IndustrySwitcherBar: React.FC<IndustrySwitcherBarProps> = React.memo(
  ({ activeSlug, onSelectIndustry }) => {
    const { t, summaries } = useLanguage();
    const { prefersReducedMotion, isLiteMode } = useMotionProfile();
    const activeButtonRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
      const btn = activeButtonRef.current;
      if (!btn) return;
      btn.scrollIntoView({
        block: 'nearest',
        inline: 'center',
        behavior: prefersReducedMotion || isLiteMode ? 'auto' : 'smooth',
      });
    }, [activeSlug, prefersReducedMotion, isLiteMode]);

    return (
      <div
        className={`md:sticky md:top-16 z-40 border-b border-[var(--border)] ${
          isLiteMode ? 'bg-[var(--background)]' : 'bg-[var(--glass-bg)] backdrop-blur-xl'
        }`}
      >
        <div className="viaara-container py-2 flex items-center gap-2 overflow-x-auto touch-scroll-x no-scrollbar">
          <button
            type="button"
            onClick={() => onSelectIndustry('/')}
            aria-label={t.industryPage.allAria}
            className="min-h-[44px] sm:min-h-[40px] shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3.5 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
          >
            <Home className="size-4" />
            <span>{t.industryPage.allBtn}</span>
          </button>

          {summaries.map((item) => {
            const Icon = INDUSTRY_ICONS[item.icon];
            const isActive = item.slug === activeSlug;
            return (
              <button
                key={item.slug}
                ref={isActive ? activeButtonRef : undefined}
                type="button"
                onClick={() => onSelectIndustry(`/${item.slug}`)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[44px] sm:min-h-[40px] shrink-0 whitespace-nowrap inline-flex items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-[13px] transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? isLiteMode
                      ? 'border-transparent bg-[var(--primary-solid)] text-[var(--primary-solid-fg)] font-bold'
                      : 'border-transparent text-[var(--primary-solid-fg)] font-bold'
                    : 'border-[var(--border)] bg-card text-muted-foreground font-semibold hover:text-foreground hover:border-[var(--border-hover)]'
                }`}
              >
                {isActive && !isLiteMode && (
                  <motion.span
                    layoutId="industry-switcher-active-pill"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-[var(--radius-md)] bg-[var(--primary-solid)] shadow-2xs pointer-events-none"
                  />
                )}
                <Icon className="relative z-10 size-4 shrink-0" />
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
