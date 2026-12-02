import React, { useEffect, useRef, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

interface HowItWorksSectionProps {
  altSurface?: boolean;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = React.memo(
  ({ altSurface = false }) => {
    const { lang, isRtl, t } = useLanguage();
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();
    const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';
    const listRef = useRef<HTMLOListElement | null>(null);
    const [lineVisible, setLineVisible] = useState(isLiteMode || prefersReducedMotion);

    useEffect(() => {
      if (isLiteMode || prefersReducedMotion) {
        setLineVisible(true);
        return;
      }
      const el = listRef.current;
      if (!el) return;
      if (typeof IntersectionObserver === 'undefined') {
        setLineVisible(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setLineVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [isLiteMode, prefersReducedMotion]);

    const hw = t.howItWorks;

    return (
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className={`section-divider-glow section-cv scroll-mt-24 ${
          altSurface ? 'section-surface-alt' : ''
        }`}
      >
        <div className="viaara-container viaara-section">
          <Reveal className="max-w-2xl mx-auto text-center">
            <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
              {hw.kicker}
            </p>
            <h2
              id="workflow-heading"
              className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {hw.titlePrefix}{' '}
              <span className="text-gradient-industry">{hw.titleHighlight}</span>
            </h2>
            <p className="mt-4 max-w-[65ch] mx-auto text-[16px] text-muted-foreground">
              {hw.subtitle}
            </p>
          </Reveal>

          <ol
            ref={listRef}
            className="relative mt-12 grid gap-6 md:grid-cols-3 items-stretch text-start"
          >
            {/* Desktop Horizontal Connecting Line Drawn Once on Scroll */}
            {!isLiteMode && (
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-x-[16.66%] top-[48px] h-[2px] z-0"
              >
                <svg
                  viewBox="0 0 100 2"
                  preserveAspectRatio="none"
                  className={`size-full overflow-visible ${isRtl ? '-scale-x-100' : ''}`}
                >
                  <line
                    x1="0"
                    y1="1"
                    x2="100"
                    y2="1"
                    stroke="var(--border)"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1="0"
                    y1="1"
                    x2="100"
                    y2="1"
                    pathLength={1}
                    stroke="var(--primary)"
                    strokeWidth="2"
                    strokeOpacity="0.65"
                    vectorEffect="non-scaling-stroke"
                    data-visible={lineVisible ? 'true' : 'false'}
                    className="howitworks-line-path"
                  />
                </svg>
              </div>
            )}

            {hw.steps.map((step, idx) => (
              <Reveal key={step.num} variant="card" delayMs={idx * 75} className="relative z-10 h-full">
                <li className="viaara-card viaara-card-interactive h-full flex flex-col p-6 sm:p-8 list-none">
                  <span className="text-[40px] leading-none font-bold text-primary tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="mt-6 text-[20px] font-bold text-foreground leading-[1.3]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    );
  }
);

export default HowItWorksSection;
