import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { PageBackground } from './components/PageBackground';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import {
  INDUSTRY_SLUGS,
  getIndustrySummaryBySlug,
  isKnownIndustrySlug,
} from './data/industryIndex';
import { getCachedIndustryBySlug, loadIndustryBySlug } from './data/loadIndustry';
import { IndustryConfig } from './demo/demoTypes';
import { TourUrlOptions } from './demo/tour/tourTypes';
import { parseTourUrlOptions } from './demo/tour/tourUrlParams';
import { useLanguage } from './i18n/LanguageContext';
import { HomePage } from './pages/HomePage';
import { supportsViewTransitions, useMotionProfile } from './utils/motion';
import { applyRouteSeo } from './utils/seo';

const IndustryPage = lazy(() => import('./pages/IndustryPage'));
const CueEditorPage = lazy(() => import('./pages/CueEditorPage'));
const Footer = lazy(() => import('./components/Footer'));

function normalizePathname(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  if (cleaned === '/insurance-banking') return '/insurance';
  return cleaned === '' ? '/' : cleaned;
}

function getNavigationDirection(fromPath: string, toPath: string): 'forward' | 'backward' {
  if (fromPath === '/' && toPath !== '/') return 'forward';
  if (fromPath !== '/' && toPath === '/') return 'backward';
  const fromSlug = fromPath.slice(1);
  const toSlug = toPath.slice(1);
  const slugs = INDUSTRY_SLUGS as readonly string[];
  const fromIdx = slugs.indexOf(fromSlug);
  const toIdx = slugs.indexOf(toSlug);
  if (fromIdx !== -1 && toIdx !== -1) {
    return toIdx >= fromIdx ? 'forward' : 'backward';
  }
  return 'forward';
}

const IndustryPageFallback = () => (
  <div className="pt-16 min-h-screen" aria-busy="true">
    <div className="viaara-container py-16 flex flex-col items-center gap-6">
      <div className="h-7 w-48 rounded-lg bg-[var(--card)] border border-[var(--border)]" />
      <div className="h-12 w-full max-w-xl rounded-xl bg-[var(--card)] border border-[var(--border)]" />
      <div className="h-[640px] w-[340px] rounded-[3rem] bg-[var(--card)] border border-[var(--border)]" />
    </div>
  </div>
);

export default function App() {
  const { dir, isRtl, lang, t, summaries } = useLanguage();
  const { prefersReducedMotion, isLiteMode } = useMotionProfile();
  const minimalTransitions = prefersReducedMotion || isLiteMode;

  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [tourUrlOptions, setTourUrlOptions] = useState<TourUrlOptions>(() =>
    parseTourUrlOptions()
  );
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');
  const [transitionSlug, setTransitionSlug] = useState<string | null>(null);
  const [navigationTick, setNavigationTick] = useState(0);
  const [langCrossfading, setLangCrossfading] = useState(false);

  const activeSlug = pathname === '/' ? '' : pathname.slice(1);
  const validSlug = activeSlug && isKnownIndustrySlug(activeSlug) ? activeSlug : '';
  const activeSummary = validSlug ? getIndustrySummaryBySlug(validSlug, summaries) : undefined;

  const [loadedIndustry, setLoadedIndustry] = useState<IndustryConfig | undefined>(() =>
    validSlug ? getCachedIndustryBySlug(validSlug, lang) : undefined
  );

  const navKeyRef = useRef<string>('init');
  const scrollMemoryRef = useRef<Map<string, number>>(new Map());
  const prevLangRef = useRef(lang);
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  useEffect(() => {
    if (!validSlug) {
      setLoadedIndustry(undefined);
      return;
    }

    const cached = getCachedIndustryBySlug(validSlug, lang);
    if (cached) {
      setLoadedIndustry(cached);
      return;
    }

    let cancelled = false;
    setLoadedIndustry((prev) => (prev?.slug === validSlug ? prev : undefined));
    loadIndustryBySlug(validSlug, lang).then((data) => {
      if (!cancelled) {
        setLoadedIndustry(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [validSlug, lang]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const rawCleaned = window.location.pathname.replace(/\/+$/, '');
    const initialKey =
      (window.history.state && typeof window.history.state.navKey === 'string'
        ? window.history.state.navKey
        : null) || 'init';
    navKeyRef.current = initialKey;
    if (rawCleaned === '/insurance-banking') {
      window.history.replaceState(
        { ...(window.history.state || {}), navKey: initialKey },
        '',
        `/insurance${window.location.search}`
      );
    } else if (!window.history.state?.navKey) {
      window.history.replaceState({ ...(window.history.state || {}), navKey: initialKey }, '');
    }
  }, []);

  // Sync navigation direction attribute on <html> for View Transitions CSS
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.navDir = navDirection;
    }
  }, [navDirection]);

  // Smooth 200ms cross-fade when switching languages on desktop without unmounting interactive demo state
  useEffect(() => {
    if (prevLangRef.current === lang) return;
    prevLangRef.current = lang;
    if (minimalTransitions) return;
    setLangCrossfading(true);
    const timer = window.setTimeout(() => {
      setLangCrossfading(false);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [lang, minimalTransitions]);

  const navigate = useCallback(
    (nextPath: string) => {
      const targetPath = normalizePathname(nextPath);
      const currentPath = pathnameRef.current;
      if (targetPath === currentPath) {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: minimalTransitions ? 'auto' : 'smooth' });
        }
        return;
      }

      const direction = getNavigationDirection(currentPath, targetPath);
      const targetSlug = targetPath === '/' ? '' : targetPath.slice(1);
      if (targetSlug && isKnownIndustrySlug(targetSlug)) {
        void loadIndustryBySlug(targetSlug, lang);
      }
      const nextSlug = targetPath === '/' ? currentPath.slice(1) : targetSlug;
      const sharedSlug = nextSlug && isKnownIndustrySlug(nextSlug) ? nextSlug : null;

      if (typeof window !== 'undefined') {
        scrollMemoryRef.current.set(navKeyRef.current, window.scrollY);
        const nextNavKey = `nav-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const currentSearch = window.location.search;
        window.history.pushState({ navKey: nextNavKey }, '', `${targetPath}${currentSearch}`);
        navKeyRef.current = nextNavKey;
      }

      if (supportsViewTransitions() && !minimalTransitions) {
        document.documentElement.dataset.navDir = direction;
        flushSync(() => {
          setNavDirection(direction);
          setTransitionSlug(sharedSlug);
        });

        const doc = document as Document & {
          startViewTransition: (cb: () => void) => { finished: Promise<void> };
        };
        const vt = doc.startViewTransition(() => {
          flushSync(() => {
            setPathname(targetPath);
            setNavigationTick((tick) => tick + 1);
          });
          window.scrollTo({ top: 0, behavior: 'auto' });
        });
        vt.finished
          .catch(() => {})
          .finally(() => {
            setTransitionSlug(null);
          });
        return;
      }

      setNavDirection(direction);
      setTransitionSlug(null);
      setPathname(targetPath);
      setNavigationTick((tick) => tick + 1);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: minimalTransitions ? 'auto' : 'smooth' });
      }
    },
    [lang, minimalTransitions]
  );

  // Restore previous scroll position on browser back/forward navigation
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      setTourUrlOptions(parseTourUrlOptions());
      const targetPath = normalizePathname(window.location.pathname);
      const targetKey =
        event.state && typeof event.state.navKey === 'string' ? event.state.navKey : 'init';
      scrollMemoryRef.current.set(navKeyRef.current, window.scrollY);
      const savedY = scrollMemoryRef.current.get(targetKey) ?? 0;
      navKeyRef.current = targetKey;

      const currentPath = pathnameRef.current;
      const targetSlug = targetPath === '/' ? '' : targetPath.slice(1);
      if (targetSlug && isKnownIndustrySlug(targetSlug)) {
        void loadIndustryBySlug(targetSlug, lang);
      }
      const nextSlug = targetPath === '/' ? currentPath.slice(1) : targetSlug;
      const sharedSlug = nextSlug && isKnownIndustrySlug(nextSlug) ? nextSlug : null;

      if (supportsViewTransitions() && !minimalTransitions) {
        document.documentElement.dataset.navDir = 'backward';
        flushSync(() => {
          setNavDirection('backward');
          setTransitionSlug(sharedSlug);
        });

        const doc = document as Document & {
          startViewTransition: (cb: () => void) => { finished: Promise<void> };
        };
        const vt = doc.startViewTransition(() => {
          flushSync(() => {
            setPathname(targetPath);
            setNavigationTick((tick) => tick + 1);
          });
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
        vt.finished
          .catch(() => {})
          .finally(() => {
            setTransitionSlug(null);
          });
        return;
      }

      setNavDirection('backward');
      setTransitionSlug(null);
      setPathname(targetPath);
      setNavigationTick((tick) => tick + 1);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [lang, minimalTransitions]);

  // Pause background/looping CSS animations when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncVisibility = () => {
      if (document.hidden) {
        document.documentElement.dataset.tabHidden = 'true';
      } else {
        delete document.documentElement.dataset.tabHidden;
      }
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const routeKey = validSlug || 'home';
  const useNativeVT = supportsViewTransitions() && !minimalTransitions;

  // Apply dynamic per-route SEO meta tags & JSON-LD immediately from active locale bundle
  // When ?page=cue-editor is open, enforce noindex and skip public SEO overwrites.
  useEffect(() => {
    if (tourUrlOptions.isCueEditor) {
      if (typeof document !== 'undefined') {
        document.title = 'Cue Editor — Internal Tool';
        let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
        if (!robotsMeta) {
          robotsMeta = document.createElement('meta');
          robotsMeta.setAttribute('name', 'robots');
          document.head.appendChild(robotsMeta);
        }
        robotsMeta.setAttribute('content', 'noindex, nofollow');
      }
      return;
    }

    if (typeof document !== 'undefined') {
      const robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (robotsMeta && robotsMeta.getAttribute('content') === 'noindex, nofollow') {
        robotsMeta.remove();
      }
    }

    if (activeSummary) {
      applyRouteSeo({
        title: activeSummary.seo.title,
        description: activeSummary.seo.description,
        path: `/${activeSummary.slug}`,
        ogImage: activeSummary.seo.ogImage,
        lang,
        industryName: activeSummary.name,
      });
    } else if (!validSlug) {
      applyRouteSeo({
        title: t.seo.homeTitle,
        description: t.seo.homeDescription,
        path: '/',
        ogImage: '/og/home.svg',
        lang,
      });
    }
  }, [
    activeSummary,
    lang,
    t.seo.homeDescription,
    t.seo.homeTitle,
    tourUrlOptions.isCueEditor,
    validSlug,
  ]);

  if (tourUrlOptions.isCueEditor) {
    return (
      <Suspense fallback={<IndustryPageFallback />}>
        <CueEditorPage />
      </Suspense>
    );
  }

  const dirSign = (isRtl ? -1 : 1) * (navDirection === 'forward' ? 1 : -1);
  const resolvedIndustry =
    validSlug && loadedIndustry?.slug === validSlug ? loadedIndustry : undefined;

  const isRecordingTour = validSlug === 'banks' && tourUrlOptions.recording;

  const pageContent = validSlug ? (
    resolvedIndustry ? (
      <Suspense fallback={<IndustryPageFallback />}>
        <IndustryPage
          industry={resolvedIndustry}
          onNavigate={navigate}
          transitionSlug={transitionSlug}
          tourUrlOptions={tourUrlOptions}
        />
      </Suspense>
    ) : (
      <IndustryPageFallback />
    )
  ) : (
    <HomePage onNavigate={navigate} transitionSlug={transitionSlug} />
  );

  return (
    <MotionConfig reducedMotion={isLiteMode ? 'always' : 'user'}>
      <div
        dir={dir}
        className="relative min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground overflow-x-clip"
      >
        <PageBackground industrySlug={validSlug || undefined} />

        {!isRecordingTour && <ScrollProgressBar navigationTick={navigationTick} />}
        {!isRecordingTour && (
          <Navbar
            currentPath={validSlug ? `/${validSlug}` : '/'}
            onNavigate={navigate}
          />
        )}

        <main className={`relative z-10 flex-1 ${langCrossfading ? 'lang-crossfade' : ''}`}>
          {useNativeVT ? (
            <div key={routeKey} className="vt-page-content">
              {pageContent}
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={routeKey}
                initial={
                  minimalTransitions
                    ? { opacity: 0 }
                    : { opacity: 0, y: 16, x: dirSign * 16 }
                }
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={
                  minimalTransitions
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, x: -dirSign * 14 }
                }
                transition={{
                  duration: minimalTransitions ? 0.15 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {pageContent}
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        {!isRecordingTour && (
          <div className="relative z-10">
            <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
              <Footer onNavigate={navigate} />
            </Suspense>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
