import React from 'react';
import { Brain, Cloud, Code2, Palette, Smartphone, Workflow } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';

const SERVICE_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  cloud: Cloud,
  workflow: Workflow,
  brain: Brain,
};

interface AboutSectionProps {
  altSurface?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = React.memo(({ altSurface = false }) => {
  const { lang, t } = useLanguage();
  const about = t.about;
  const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={`section-divider-glow section-cv scroll-mt-24 ${
        altSurface ? 'section-surface-alt' : ''
      }`}
    >
      <div className="viaara-container viaara-section text-start">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1.35fr] lg:items-start">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-medium text-muted-foreground">
                {about.developedByLabel}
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
            <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
              {about.kicker}
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {about.titlePrefix}{' '}
              <span className="text-gradient-brand">{about.titleHighlight}</span>
            </h2>
            <p className="mt-6 max-w-[65ch] text-[16px] sm:text-[17px] text-muted-foreground">
              <strong className="font-bold text-foreground">{about.p1Bold}</strong>
              {about.p1Rest}
            </p>
            <p className="mt-4 max-w-[65ch] text-[16px] text-muted-foreground">{about.p2}</p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 items-stretch">
            {about.services.map((srv, idx) => {
              const Icon = SERVICE_ICONS[srv.icon];
              return (
                <Reveal key={srv.title} variant="card" delayMs={idx * 65} className="h-full">
                  <div className="viaara-card viaara-card-interactive h-full p-6 flex flex-col">
                    <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent-soft)] text-primary border border-[var(--border-accent)] shrink-0">
                      <Icon className="size-5 stroke-[1.75]" />
                    </span>
                    <h3 className="mt-4 text-[17px] font-bold text-foreground leading-[1.3]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-[14px] leading-relaxed text-muted-foreground">
                      {srv.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

export default AboutSection;
