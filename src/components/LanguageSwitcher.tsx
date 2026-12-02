import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { prefetchIndustryForLang } from '../data/loadIndustry';
import { useLanguage } from '../i18n/LanguageContext';
import { Language, SUPPORTED_LANGUAGES, getLanguageMeta } from '../i18n/types';
import { useMotionProfile } from '../utils/motion';

interface LanguageSwitcherProps {
  openDirection?: 'down' | 'up';
  activeIndustrySlug?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = React.memo(
  ({ openDirection = 'down', activeIndustrySlug }) => {
    const { lang, setLang, prefetchLang, t } = useLanguage();
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();
    const minimalMotion = isLiteMode || prefersReducedMotion;

    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const currentMeta = getLanguageMeta(lang);

    useEffect(() => {
      if (!open) return;
      const handleOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setOpen(false);
          triggerRef.current?.focus();
        }
      };
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('mousedown', handleOutside);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [open]);

    const handlePrefetch = (targetLang: Language) => {
      prefetchLang(targetLang);
      if (activeIndustrySlug) {
        prefetchIndustryForLang(activeIndustrySlug, targetLang);
      }
    };

    const handlePrefetchAll = () => {
      for (const item of SUPPORTED_LANGUAGES) {
        if (item.code !== lang) {
          handlePrefetch(item.code);
        }
      }
    };

    const handleSelect = (nextLang: Language) => {
      setOpen(false);
      setLang(nextLang);
      triggerRef.current?.focus();
    };

    const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      const items = itemRefs.current.filter(Boolean) as HTMLButtonElement[];
      if (items.length === 0) return;
      const currentIdx = items.findIndex((el) => el === document.activeElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = currentIdx < items.length - 1 ? currentIdx + 1 : 0;
        items[nextIdx]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = currentIdx > 0 ? currentIdx - 1 : items.length - 1;
        items[prevIdx]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        items[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        items[items.length - 1]?.focus();
      }
    };

    const positionClass =
      openDirection === 'up'
        ? 'bottom-full mb-2 end-0 origin-bottom-right rtl:origin-bottom-left'
        : 'top-full mt-2 end-0 origin-top-right rtl:origin-top-left';

    const menuList = (
      <>
        {SUPPORTED_LANGUAGES.map((item, idx) => {
          const isSelected = item.code === lang;
          return (
            <button
              key={item.code}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              lang={item.code}
              dir={item.dir}
              onMouseEnter={() => handlePrefetch(item.code)}
              onFocus={() => handlePrefetch(item.code)}
              onClick={() => handleSelect(item.code)}
              className={`w-full min-h-[40px] flex items-center justify-between gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-[13px] transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[var(--accent-soft)] text-primary font-bold'
                  : 'text-foreground hover:bg-[var(--surface-hover)] font-medium'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="inline-block w-6 text-[11px] font-bold tracking-wide text-muted-foreground shrink-0">
                  {item.shortLabel}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {isSelected && <Check className="size-4 text-primary shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </>
    );

    return (
      <div className="relative" ref={containerRef}>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={handlePrefetchAll}
          onFocus={handlePrefetchAll}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`${t.langSwitcher.ariaLabel}: ${currentMeta.label}`}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-2.5 sm:px-3 py-1.5 text-[13px] font-semibold text-foreground transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Globe className="size-4 text-primary shrink-0" aria-hidden="true" />
          <span className="tracking-wide">{currentMeta.shortLabel}</span>
          <ChevronDown
            className={`size-3.5 text-muted-foreground transition-transform duration-200 shrink-0 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {minimalMotion ? (
          open && (
            <div
              role="menu"
              aria-label={t.langSwitcher.menuAriaLabel}
              onKeyDown={handleMenuKeyDown}
              className={`absolute ${positionClass} w-44 rounded-[var(--radius-lg)] border border-[var(--border-hover)] bg-popover p-1.5 shadow-[var(--shadow-card-hover)] z-50 space-y-0.5`}
            >
              {menuList}
            </div>
          )
        ) : (
          <AnimatePresence>
            {open && (
              <motion.div
                role="menu"
                aria-label={t.langSwitcher.menuAriaLabel}
                onKeyDown={handleMenuKeyDown}
                initial={{ opacity: 0, scale: 0.96, y: openDirection === 'up' ? 6 : -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: openDirection === 'up' ? 4 : -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute ${positionClass} w-44 rounded-[var(--radius-lg)] border border-[var(--border-hover)] bg-popover p-1.5 shadow-[var(--shadow-card-hover)] z-50 space-y-0.5`}
              >
                {menuList}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  }
);
