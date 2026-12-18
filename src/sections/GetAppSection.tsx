import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  CheckSquare,
  Globe,
  MessageSquare,
  Mic,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

const LazyQrCodeCard = lazy(() => import('../components/QrCodeCard'));

interface GetAppSectionProps {
  altSurface?: boolean;
}

const AndroidIcon: React.FC<{ className?: string }> = ({ className = 'size-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M17.523 15.341a.977.977 0 0 1-.977-.977.977.977 0 0 1 .977-.977.977.977 0 0 1 .977.977.977.977 0 0 1-.977.977m-11.046 0a.977.977 0 0 1-.977-.977.977.977 0 0 1 .977-.977.977.977 0 0 1 .977.977.977.977 0 0 1-.977.977m11.404-5.884 1.958-3.39a.408.408 0 0 0-.149-.556.408.408 0 0 0-.556.149l-1.983 3.435a12.1 12.1 0 0 0-5.151-1.147c-1.855 0-3.609.419-5.151 1.147L4.866 5.66a.408.408 0 0 0-.556-.149.408.408 0 0 0-.149.556l1.958 3.39C2.688 11.31.343 14.696 0 18.705h24c-.343-4.009-2.688-7.395-6.119-9.248" />
  </svg>
);

const AppleIcon: React.FC<{ className?: string }> = ({ className = 'size-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M16.37 12.63c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.46-1.59-2.99-1.61-1.27-.13-2.49.75-3.13.75-.65 0-1.64-.73-2.7-.71-1.39.02-2.67.81-3.38 2.05-1.45 2.5-.37 6.2 1.03 8.22.69.99 1.51 2.11 2.58 2.07 1.04-.04 1.43-.67 2.69-.67 1.25 0 1.61.67 2.7.65 1.12-.02 1.83-1.01 2.51-2.01.79-1.15 1.11-2.27 1.13-2.33-.03-.01-2.18-.84-2.2-3.31zM14.32 6.58c.57-.69.96-1.65.85-2.61-.82.03-1.82.55-2.41 1.24-.52.61-.98 1.59-.86 2.53.92.07 1.85-.46 2.42-1.16z" />
  </svg>
);

export const ZEKY_APP_LINKS = [
  {
    key: 'android' as const,
    href: 'https://play.google.com/store/apps/details?id=com.abdalluh.zeky',
    eyebrowKey: 'androidEyebrow' as const,
    labelKey: 'androidLabel' as const,
    footerKey: 'androidFooter' as const,
    isLtrLabel: true,
    icon: AndroidIcon,
  },
  {
    key: 'ios' as const,
    href: 'https://apps.apple.com/app/id6759226041',
    eyebrowKey: 'iosEyebrow' as const,
    labelKey: 'iosLabel' as const,
    footerKey: 'iosFooter' as const,
    isLtrLabel: true,
    icon: AppleIcon,
  },
  {
    key: 'web' as const,
    href: 'https://zeky.viaara-tech.com/',
    eyebrowKey: 'webEyebrow' as const,
    labelKey: 'webLabel' as const,
    footerKey: 'webFooter' as const,
    isLtrLabel: false,
    icon: Globe,
  },
];

export const GetAppSection: React.FC<GetAppSectionProps> = React.memo(() => {
  const { lang, t } = useLanguage();
  const { isLiteMode } = useMotionProfile();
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

  const ga = t.getApp;

  const highlights = useMemo(
    () => [
      { icon: CheckSquare, label: ga.chips.tasks },
      { icon: MessageSquare, label: ga.chips.chat },
      { icon: Mic, label: ga.chips.voice },
      { icon: BarChart3, label: ga.chips.performance },
    ],
    [ga.chips]
  );

  const androidUrl = ZEKY_APP_LINKS[0].href;
  const iosUrl = ZEKY_APP_LINKS[1].href;

  return (
    <section
      ref={sectionRef}
      data-ambient-paused={inView && !isLiteMode ? 'false' : 'true'}
      id="get-app"
      aria-labelledby="get-app-heading"
      className="section-divider-glow section-divider-glow-both section-surface-zeky section-cv scroll-mt-24 relative z-10 overflow-hidden"
    >
      {/* Background: Mobile Lite Mode uses ONE static plain radial gradient; Desktop keeps orbs + dotted grid */}
      {isLiteMode ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 22%, var(--zeky-orb-blue) 0%, transparent 72%)',
          }}
        />
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="ambient-grid absolute inset-0 opacity-60" />

          {/* Large Centered Soft Blue Radial Glow Behind Logo & Heading */}
          <div
            className="orb-drift-a absolute top-6 left-1/2 -translate-x-1/2 h-[28rem] w-[42rem] max-w-[120vw] rounded-full blur-3xl opacity-75"
            style={{
              background: 'radial-gradient(circle, var(--zeky-orb-blue) 0%, transparent 70%)',
            }}
          />

          {/* Faint Teal Orb at Lower Corner */}
          <div
            className="orb-drift-b absolute -bottom-24 end-[4%] size-[22rem] rounded-full blur-3xl opacity-50"
            style={{
              background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
            }}
          />
        </div>
      )}

      <div className="mx-auto w-full max-w-[1000px] px-4 sm:px-6 viaara-section relative z-10 text-center">
        {/* Centered Single-Column Stack (max-w 760px) */}
        <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
          {/* 1. Centered Theme-Aware Logo (Dark vs Light) */}
          <Reveal delayMs={0}>
            <div className={isLiteMode ? '' : 'logo-float'}>
              <img
                src="/assets/aistudio/Group_5_2f7433d4.png"
                alt="Zeky"
                width={962}
                height={254}
                loading="lazy"
                decoding="async"
                className="zeky-logo-dark mx-auto w-[204px] sm:w-[244px] h-auto max-w-full object-contain"
              />
              <img
                src="/assets/aistudio/Group_6_c3e1d147.png"
                alt="Zeky"
                width={962}
                height={254}
                loading="lazy"
                decoding="async"
                className="zeky-logo-light mx-auto w-[204px] sm:w-[244px] h-auto max-w-full object-contain"
              />
            </div>
          </Reveal>

          {/* 2. Small Label (24px below logo) */}
          <Reveal delayMs={65} className="mt-6">
            <p className={`text-zeky-label text-[13px] font-semibold ${labelStyle}`}>
              {ga.label}
            </p>
          </Reveal>

          {/* 3. Heading with Zeky Highlighted in Logo Blue Gradient (24px below label) */}
          <Reveal delayMs={130} className="mt-6">
            <h2
              id="get-app-heading"
              className="text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {ga.headingPrefix}{' '}
              <bdi dir="ltr" className="text-gradient-zeky">
                Zeky
              </bdi>{' '}
              {ga.headingSuffix}
            </h2>
          </Reveal>

          {/* 4. Supporting Text (24px below heading, max-w 560px) */}
          <Reveal delayMs={195} className="mt-6">
            <p className="mx-auto max-w-[560px] text-[16px] sm:text-[17px] text-muted-foreground">
              {ga.subtitleBeforeIos}
              <bdi dir="ltr">{ga.subtitleIos}</bdi>
              {ga.subtitleAfterIos}
            </p>
          </Reveal>

          {/* 5. Three Store/Web Buttons Centered in One Row */}
          <Reveal delayMs={260} className="mt-8 w-full">
            <div className="mx-auto flex w-full flex-col items-center justify-center gap-4 md:flex-row">
              {ZEKY_APP_LINKS.map((item) => {
                const Icon = item.icon;
                const eyebrow = ga[item.eyebrowKey];
                const label = ga[item.labelKey];
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="store-btn w-full max-w-[360px] md:w-[220px] md:shrink-0 text-start"
                  >
                    <Icon className="size-6 text-primary shrink-0" />
                    <span className="min-w-0 flex flex-col">
                      <span className="text-[11px] font-medium leading-tight text-slate-300 truncate">
                        {eyebrow}
                      </span>
                      <span className="mt-0.5 text-[14px] font-bold leading-tight text-white whitespace-nowrap">
                        {item.isLtrLabel ? <bdi dir="ltr">{label}</bdi> : label}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* 6. Desktop-only Lazy QR Card (Never rendered & qrcode chunk never loaded on mobile/lite mode) */}
          {!isLiteMode && (
            <Reveal delayMs={325} className="mt-6 hidden lg:block">
              <Suspense fallback={null}>
                <LazyQrCodeCard androidUrl={androidUrl} iosUrl={iosUrl} />
              </Suspense>
            </Reveal>
          )}
        </div>

        {/* 7. Centered Feature Chips Row */}
        <Reveal delayMs={390} className="mt-10">
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3 lg:max-w-none lg:flex lg:flex-wrap lg:justify-center">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="viaara-card viaara-card-interactive inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-2.5 min-h-[48px] text-start"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--accent-soft)] text-primary">
                    <Icon className="size-4 stroke-[1.75]" />
                  </span>
                  <span className="text-[12px] sm:text-[13px] font-semibold text-foreground leading-snug lg:whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
});

export default GetAppSection;
