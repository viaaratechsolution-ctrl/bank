import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import { formatTemplate } from '../i18n/loadLocale';
import { useMotionProfile } from '../utils/motion';

interface CtaSectionProps {
  industryName?: string;
  altSurface?: boolean;
}

export const CtaSection: React.FC<CtaSectionProps> = React.memo(
  ({ industryName, altSurface = false }) => {
    const { lang, isRtl, t } = useLanguage();
    const { isLiteMode } = useMotionProfile();
    const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
    const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';
    const sectionRef = useRef<HTMLElement | null>(null);
    const [inView, setInView] = useState(true);

    useEffect(() => {
      if (isLiteMode) return;
      const el = sectionRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [isLiteMode]);

    const cta = t.cta;

    const whatsappText = useMemo(
      () =>
        encodeURIComponent(
          industryName
            ? formatTemplate(cta.whatsappIndustryMsgTemplate, { industry: industryName })
            : cta.whatsappDefaultMsg
        ),
      [industryName, cta.whatsappIndustryMsgTemplate, cta.whatsappDefaultMsg]
    );

    const highlightText = industryName
      ? formatTemplate(cta.titleWithIndustryTemplate, { industry: industryName })
      : cta.titleAllBranches;

    return (
      <section
        ref={sectionRef}
        data-ambient-paused={inView && !isLiteMode ? 'false' : 'true'}
        id="contact"
        aria-labelledby="contact-heading"
        className={`section-divider-glow section-cv scroll-mt-24 ${
          altSurface ? 'section-surface-alt' : ''
        }`}
      >
        <div className="viaara-container viaara-section text-start">
          <Reveal>
            <div className="viaara-card relative overflow-hidden p-8 md:p-14">
              {isLiteMode ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 70% 60% at 15% 15%, var(--accent-soft) 0%, transparent 70%)',
                  }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -start-32 -top-32 size-96 rounded-full blur-3xl"
                  style={{
                    opacity: 'var(--glow-opacity-hero)',
                    background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
                  }}
                />
              )}

              <div className="relative grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-end">
                <div>
                  <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
                    {cta.kicker}
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
                  >
                    {cta.titlePrefix}{' '}
                    <span className="text-gradient-industry">{highlightText}</span>
                  </h2>
                  <p className="mt-4 max-w-[65ch] text-[16px] sm:text-[17px] text-muted-foreground">
                    {cta.subtitle}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <div className="relative inline-flex">
                      {!isLiteMode && (
                        <span
                          aria-hidden="true"
                          className="cta-btn-glow pointer-events-none absolute -inset-1.5 rounded-[var(--radius-lg)] bg-[var(--primary-solid)] blur-md"
                        />
                      )}
                      <a
                        href={`https://wa.me/201000843003?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary relative z-10"
                      >
                        <MessageCircle className="size-4.5" />
                        <span>{cta.whatsappBtn}</span>
                      </a>
                    </div>

                    <a href="mailto:info@viaara-tech.com" className="btn-secondary">
                      <span>{cta.bookBtn}</span>
                      <DirectionalArrow className="size-4" />
                    </a>
                  </div>
                </div>

                <ul className="flex flex-col gap-2 text-[14px]">
                  <li>
                    <a
                      href="mailto:info@viaara-tech.com"
                      className="link-underline w-fit min-h-[44px] gap-3 text-foreground hover:text-primary transition-colors duration-150"
                    >
                      <Mail className="size-4 shrink-0 text-primary" />
                      <span dir="ltr">info@viaara-tech.com</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+201000843003"
                      className="link-underline w-fit min-h-[44px] gap-3 text-foreground hover:text-primary transition-colors duration-150"
                    >
                      <Phone className="size-4 shrink-0 text-primary" />
                      <span dir="ltr" className="tabular-nums">
                        +20 1000 843 003
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+201000615819"
                      className="link-underline w-fit min-h-[44px] gap-3 text-foreground hover:text-primary transition-colors duration-150"
                    >
                      <Phone className="size-4 shrink-0 text-primary" />
                      <span dir="ltr" className="tabular-nums">
                        +20 1000 615 819
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }
);

export default CtaSection;
