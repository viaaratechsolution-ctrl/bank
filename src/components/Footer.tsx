import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ZEKY_APP_LINKS } from '../sections/GetAppSection';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Reveal } from './Reveal';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = React.memo(({ onNavigate }) => {
  const { t, summaries } = useLanguage();

  return (
    <footer className="section-divider-glow section-cv bg-background">
      <Reveal>
        <div className="viaara-container py-12 space-y-8 text-start">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.15fr_1.45fr_1fr_0.85fr] md:items-start">
            {/* Company Logo (Developer & Owner of Zeky) + Short Tagline */}
            <div className="space-y-3">
              <p className="text-[12px] font-semibold text-primary">
                {t.footer.developedByLabel}
              </p>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                aria-label={t.footer.homeAria}
                className="inline-flex items-center rounded-[var(--radius-sm)]"
              >
                <picture>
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
                    className="brand-logo-img h-9 w-auto object-contain"
                  />
                </picture>
              </a>
              <p className="max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground">
                {t.footer.tagline}
              </p>
            </div>

            {/* Industry Links */}
            <div>
              <p className="text-[13px] font-semibold text-foreground mb-3">
                {t.footer.industriesHeading}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
                {summaries.map((ind) => (
                  <a
                    key={ind.slug}
                    href={`/${ind.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${ind.slug}`);
                    }}
                    className="link-underline w-fit min-h-[36px] hover:text-primary transition-colors duration-150"
                  >
                    {ind.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Contact */}
            <div className="space-y-2.5 text-[13px]">
              <p className="text-[13px] font-semibold text-foreground mb-3">
                {t.footer.contactHeading}
              </p>
              <a
                href="mailto:info@viaara-tech.com"
                className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                <Mail className="size-4 text-primary shrink-0" />
                <span dir="ltr">info@viaara-tech.com</span>
              </a>
              <a
                href="tel:+201000843003"
                className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                <Phone className="size-4 text-primary shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  +20 1000 843 003
                </span>
              </a>
              <a
                href="tel:+201000615819"
                className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                <Phone className="size-4 text-primary shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  +20 1000 615 819
                </span>
              </a>
            </div>

            {/* Zeky App Links */}
            <div className="text-[13px]">
              <p className="text-[13px] font-semibold text-foreground mb-3">
                {t.footer.appHeadingPrefix ? `${t.footer.appHeadingPrefix} ` : ''}
                <bdi dir="ltr">Zeky</bdi>
                {t.footer.appHeadingSuffix}
              </p>
              <ul className="flex flex-col items-start gap-1.5">
                {ZEKY_APP_LINKS.map((item) => {
                  const Icon = item.icon;
                  const label = t.getApp[item.footerKey];
                  return (
                    <li key={item.key}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
                      >
                        <Icon className="size-4 text-primary shrink-0" />
                        <span>
                          {item.isLtrLabel ? <bdi dir="ltr">{label}</bdi> : label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-muted-foreground">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-4">
              <LanguageSwitcher openDirection="up" />
              <a href="#contact" className="link-underline text-primary font-semibold py-1">
                {t.footer.requestDemo}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
});

export default Footer;
