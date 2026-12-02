import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { AmbientBackground } from '../components/AmbientBackground';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { IndustryMarquee } from '../components/IndustryMarquee';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import { INDUSTRY_ICONS } from '../utils/icons';
import { useMotionProfile } from '../utils/motion';

const AboutSection = lazy(() => import('../sections/AboutSection'));
const HowItWorksSection = lazy(() => import('../sections/HowItWorksSection'));
const GetAppSection = lazy(() => import('../sections/GetAppSection'));
const TeamSection = lazy(() => import('../sections/TeamSection'));
const CtaSection = lazy(() => import('../sections/CtaSection'));

const SectionFallback = () => <div className="min-h-[320px]" aria-hidden="true" />;

interface HomePageProps {
  onNavigate: (path: string) => void;
  transitionSlug?: string | null;
}

export const HomePage: React.FC<HomePageProps> = React.memo(({ onNavigate, transitionSlug }) => {
  const { lang, isRtl, t, summaries } = useLanguage();
  const { isLiteMode, hasFinePointer } = useMotionProfile();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const enableCardSpotlight = !isLiteMode && hasFinePointer;

  useEffect(() => {
    if (isLiteMode || typeof window === 'undefined') {
      setHeroInView(true);
      return;
    }

    const el = heroSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isLiteMode]);

  const handleCardPointerMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!enableCardSpotlight) return;
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    },
    [enableCardSpotlight]
  );

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section ref={heroSectionRef} className="relative overflow-hidden border-b border-[var(--border)]">
        <AmbientBackground inView={heroInView} variant="home" />

        <div className="viaara-container relative py-16 md:py-24 text-center">
          <p
            className={`hero-enter inline-flex items-center gap-2 text-[13px] font-semibold text-primary ${labelStyle}`}
            style={{ animationDelay: '0ms' }}
          >
            <Sparkles className="size-4 shrink-0" />
            <span>{t.home.heroBadge}</span>
          </p>

          <h1
            className="hero-enter mx-auto mt-4 max-w-4xl text-balance text-[length:var(--text-hero)] font-bold leading-[1.15] text-foreground"
            style={{ animationDelay: isLiteMode ? '0ms' : '90ms' }}
          >
            {t.home.heroTitlePrefix}{' '}
            <span className="text-gradient-brand text-gradient-shimmer">
              {t.home.heroTitleHighlight}
            </span>
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-[65ch] text-[16px] sm:text-[18px] text-muted-foreground"
            style={{ animationDelay: isLiteMode ? '0ms' : '180ms' }}
          >
            {t.home.heroSubtitle}
          </p>

          <div
            className="hero-enter mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: isLiteMode ? '0ms' : '270ms' }}
          >
            <a href="#industries" className="btn-primary">
              <Layers className="size-4" />
              <span>{t.home.exploreCta}</span>
              <DirectionalArrow className="size-4" />
            </a>

            <a href="#contact" className="btn-secondary">
              <span>{t.home.bookCta}</span>
            </a>
          </div>
        </div>

        <IndustryMarquee onNavigate={onNavigate} />
      </section>

      {/* Industry Switcher Grid */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="section-divider-glow scroll-mt-24 section-surface-alt"
      >
        <div className="viaara-container viaara-section">
          <Reveal className="max-w-2xl mx-auto text-center">
            <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
              {t.home.gridKicker}
            </p>
            <h2
              id="industries-heading"
              className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {t.home.gridTitlePrefix}{' '}
              <span className="text-gradient-brand">{t.home.gridTitleHighlight}</span>
            </h2>
            <p className="mt-4 max-w-[65ch] mx-auto text-[16px] text-muted-foreground">
              {t.home.gridSubtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5 items-stretch text-start">
            {summaries.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[industry.icon];
              return (
                <Reveal
                  key={industry.slug}
                  variant="card"
                  delayMs={isLiteMode ? 0 : idx * 60}
                  className="h-full"
                >
                  <a
                    href={`/${industry.slug}`}
                    onMouseMove={enableCardSpotlight ? handleCardPointerMove : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${industry.slug}`);
                    }}
                    className={`viaara-card viaara-card-interactive group h-full p-6 xl:p-5 cursor-pointer flex flex-col justify-between gap-5 ${
                      enableCardSpotlight ? 'spotlight-card' : ''
                    }`}
                  >
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={
                            !isLiteMode && transitionSlug === industry.slug
                              ? { viewTransitionName: 'industry-icon-hero' }
                              : undefined
                          }
                          className="size-12 xl:size-11 rounded-[var(--radius-md)] flex items-center justify-center border border-[var(--border-accent)] bg-[var(--accent-soft)] text-primary shrink-0 transition-transform duration-200 group-hover:scale-105"
                        >
                          <Icon className="size-6 xl:size-5 stroke-[1.75]" />
                        </span>

                        <span className="inline-flex items-center gap-1 text-[13px] xl:text-[12px] font-semibold text-primary">
                          <span>{t.home.launchDemo}</span>
                          <DirectionalArrow className="size-4 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </span>
                      </div>

                      <div>
                        <h3
                          style={
                            !isLiteMode && transitionSlug === industry.slug
                              ? { viewTransitionName: 'industry-title-hero' }
                              : undefined
                          }
                          className="text-[19px] xl:text-[17px] font-bold text-foreground leading-[1.3]"
                        >
                          {industry.name}
                        </h3>
                        <p className="mt-2 text-[14px] xl:text-[13px] leading-relaxed text-muted-foreground">
                          {industry.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3.5 border-t border-[var(--border)] text-[12.5px] xl:text-[12px] text-muted-foreground">
                      <span dir="ltr">/{industry.slug}</span>
                      <span className="tabular-nums">
                        <AnimatedNumber value={industry.taskCount} durationMs={800} />{' '}
                        {t.home.readyWorkflows}
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Viaara Tech Section */}
      <Suspense fallback={<SectionFallback />}>
        <AboutSection />
      </Suspense>

      {/* 3-Step How It Works */}
      <Suspense fallback={<SectionFallback />}>
        <HowItWorksSection altSurface />
      </Suspense>

      {/* Download the App */}
      <Suspense fallback={<SectionFallback />}>
        <GetAppSection />
      </Suspense>

      {/* Full Team Section */}
      <Suspense fallback={<SectionFallback />}>
        <TeamSection variant="full" altSurface />
      </Suspense>

      {/* CTA */}
      <Suspense fallback={<SectionFallback />}>
        <CtaSection />
      </Suspense>
    </div>
  );
});

export default HomePage;
