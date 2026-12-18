import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { VIAARA_TEAM } from '../data/team';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

interface TeamSectionProps {
  variant?: 'full' | 'compact';
  altSurface?: boolean;
}

interface TeamPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  isLiteMode: boolean;
}

const TeamPhoto: React.FC<TeamPhotoProps> = React.memo(
  ({ src, alt, className = '', imgClassName = '', isLiteMode }) => {
    const [loaded, setLoaded] = useState(false);

    return (
      <div className={`relative overflow-hidden bg-secondary ${className}`}>
        {!loaded && !isLiteMode && (
          <div aria-hidden="true" className="absolute inset-0 bg-secondary animate-pulse" />
        )}
        <img
          src={src}
          alt={alt}
          width={480}
          height={480}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`size-full object-cover object-top ${
            isLiteMode
              ? ''
              : `transition-all duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`
          } ${imgClassName}`}
        />
      </div>
    );
  }
);

export const TeamSection: React.FC<TeamSectionProps> = React.memo(
  ({ variant = 'full', altSurface = false }) => {
    const { lang, isRtl, t, pickText } = useLanguage();
    const { isLiteMode } = useMotionProfile();
    const teamT = t.teamSection;
    const [activeCompactId, setActiveCompactId] = useState<string | null>(null);
    const scrollerRef = useRef<HTMLDivElement | null>(null);

    const roleBadgeTypography = lang === 'en' ? 'uppercase tracking-wider' : '';

    const getMemberCopy = (member: (typeof VIAARA_TEAM)[number]) => {
      const tr = teamT.members?.[member.id];
      return {
        name: tr?.name ?? pickText(member.name),
        role: tr?.role ?? pickText(member.role),
        description: tr?.description ?? pickText(member.description),
      };
    };

    const handleCarouselScroll = (dir: 'prev' | 'next') => {
      const el = scrollerRef.current;
      if (!el) return;
      const step = 220;
      const signedDelta = dir === 'next' ? (isRtl ? -step : step) : isRtl ? step : -step;
      el.scrollBy({ left: signedDelta, behavior: isLiteMode ? 'auto' : 'smooth' });
    };

    if (variant === 'compact') {
      const activeMember = VIAARA_TEAM.find((m) => m.id === activeCompactId);
      const activeCopy = activeMember ? getMemberCopy(activeMember) : null;

      return (
        <section
          aria-label={teamT.sectionAria}
          className={`section-divider-glow section-cv ${
            altSurface ? 'section-surface-alt' : ''
          }`}
        >
          <div className="viaara-container py-12">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                <picture className="inline-flex items-center shrink-0">
                  <source
                    srcSet="/brand/viaara-logo-160.webp 1x, /brand/viaara-logo-320.webp 2x"
                    type="image/webp"
                  />
                  <img
                    src="/brand/viaara-logo-160.png"
                    alt="Viaara Tech"
                    width={160}
                    height={59}
                    loading="lazy"
                    decoding="async"
                    className="brand-logo-img h-6 sm:h-7 w-auto object-contain"
                  />
                </picture>
                <span className="text-muted-foreground/50" aria-hidden="true">
                  ·
                </span>
                <p className={`text-[13px] font-semibold text-muted-foreground ${roleBadgeTypography}`}>
                  {teamT.compactTitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCarouselScroll('prev')}
                  aria-label={teamT.prevAria}
                  className="size-11 rounded-[var(--radius-md)] border border-[var(--border)] bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleCarouselScroll('next')}
                  aria-label={teamT.nextAria}
                  className="size-11 rounded-[var(--radius-md)] border border-[var(--border)] bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
                </button>
              </div>
            </div>

            <div
              ref={scrollerRef}
              className="mt-6 flex items-stretch justify-start lg:justify-center gap-4 overflow-x-auto touch-scroll-x no-scrollbar pb-2"
            >
              {VIAARA_TEAM.map((member) => {
                const copy = getMemberCopy(member);
                const isSelected = activeCompactId === member.id;

                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setActiveCompactId(isSelected ? null : member.id)}
                    onMouseEnter={() => setActiveCompactId(member.id)}
                    aria-expanded={isSelected}
                    className={`group shrink-0 flex flex-col items-center text-center gap-2 w-36 rounded-[var(--radius-lg)] p-3 border transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-card border-[var(--border-accent)]'
                        : 'bg-transparent border-transparent hover:bg-card hover:border-[var(--border)]'
                    }`}
                  >
                    <TeamPhoto
                      src={member.photo}
                      alt={`${teamT.photoAltPrefix} ${copy.name}`}
                      isLiteMode={isLiteMode}
                      className="size-14 rounded-full ring-2 ring-[var(--border)] shrink-0"
                      imgClassName={isLiteMode ? '' : 'group-hover:scale-[1.04]'}
                    />
                    <span className="text-[13px] font-bold text-foreground leading-tight">
                      {copy.name}
                    </span>
                    <span
                      className={`text-[13px] font-semibold text-primary leading-tight ${roleBadgeTypography}`}
                    >
                      {copy.role}
                    </span>
                    <span className="sr-only">{copy.description}</span>
                  </button>
                );
              })}
            </div>

            {isLiteMode ? (
              activeMember && activeCopy && (
                <div className="viaara-card mx-auto mt-4 max-w-2xl px-5 py-4 text-center">
                  <p className="text-[14px] font-bold text-foreground">
                    {activeCopy.name}{' '}
                    <span className="text-muted-foreground" aria-hidden="true">
                      ·
                    </span>{' '}
                    <span className={`text-[13px] text-primary font-semibold ${roleBadgeTypography}`}>
                      {activeCopy.role}
                    </span>
                  </p>
                  <p className="mt-2 max-w-[65ch] mx-auto text-[14px] leading-relaxed text-muted-foreground">
                    {activeCopy.description}
                  </p>
                </div>
              )
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                {activeMember && activeCopy && (
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0, scale: 0.97, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -2 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="viaara-card mx-auto mt-4 max-w-2xl px-5 py-4 text-center"
                  >
                    <p className="text-[14px] font-bold text-foreground">
                      {activeCopy.name}{' '}
                      <span className="text-muted-foreground" aria-hidden="true">
                        ·
                      </span>{' '}
                      <span
                        className={`text-[13px] text-primary font-semibold ${roleBadgeTypography}`}
                      >
                        {activeCopy.role}
                      </span>
                    </p>
                    <p className="mt-2 max-w-[65ch] mx-auto text-[14px] leading-relaxed text-muted-foreground">
                      {activeCopy.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </section>
      );
    }

    return (
      <section
        id="team"
        aria-labelledby="team-heading"
        className={`section-divider-glow section-cv scroll-mt-24 ${
          altSurface ? 'section-surface-alt' : ''
        }`}
      >
        <div className="viaara-container viaara-section">
          <Reveal className="max-w-2xl mx-auto text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="text-[12px] font-medium text-muted-foreground">
                {t.about.developedByLabel}
              </span>
              <span className="text-muted-foreground/50" aria-hidden="true">
                ·
              </span>
              <picture className="inline-flex items-center">
                <source
                  srcSet="/brand/viaara-logo-160.webp 1x, /brand/viaara-logo-320.webp 2x"
                  type="image/webp"
                />
                <img
                  src="/brand/viaara-logo-160.png"
                  alt="Viaara Tech"
                  width={160}
                  height={59}
                  loading="lazy"
                  decoding="async"
                  className="brand-logo-img h-7 w-auto object-contain"
                />
              </picture>
            </div>
            <p className={`text-[13px] font-semibold text-primary ${roleBadgeTypography}`}>
              {teamT.kicker}
            </p>
            <h2
              id="team-heading"
              className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {teamT.titlePrefix}{' '}
              <span className="text-gradient-brand">{teamT.titleHighlight}</span>
            </h2>
            <p className="mt-4 max-w-[65ch] mx-auto text-[16px] text-muted-foreground">
              {teamT.subtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch text-start">
            {VIAARA_TEAM.map((member, idx) => {
              const copy = getMemberCopy(member);

              return (
                <Reveal key={member.id} variant="card" delayMs={idx * 65} className="h-full">
                  <article className="viaara-card viaara-card-interactive group h-full flex flex-col p-6">
                    <TeamPhoto
                      src={member.photo}
                      alt={`${teamT.photoAltPrefix} ${copy.name}`}
                      isLiteMode={isLiteMode}
                      className="aspect-square w-full rounded-[var(--radius-lg)] border border-[var(--border)]"
                      imgClassName={isLiteMode ? '' : 'group-hover:scale-[1.03]'}
                    />
                    <div className="mt-5 flex flex-1 flex-col">
                      <h3 className="text-[18px] font-bold text-foreground leading-[1.3]">
                        {copy.name}
                      </h3>
                      <p className={`mt-1.5 text-[13px] font-semibold text-primary ${roleBadgeTypography}`}>
                        {copy.role}
                      </p>
                      <p className="mt-3 max-w-[65ch] text-[14px] sm:text-[15px] leading-relaxed text-muted-foreground">
                        {copy.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);

export default TeamSection;
