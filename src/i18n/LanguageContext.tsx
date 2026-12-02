import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { LocalizedText } from '../demo/demoTypes';
import {
  getCachedDictionary,
  getCachedSummaries,
  loadLocaleBundle,
  persistLanguage,
  prefetchLocaleBundle,
  resolveInitialLanguage,
} from './loadLocale';
import {
  IndustrySummaryItem,
  Language,
  SiteDictionary,
  getLanguageMeta,
} from './types';

interface LanguageContextValue {
  lang: Language;
  dir: 'rtl' | 'ltr';
  isRtl: boolean;
  setLang: (next: Language) => void;
  prefetchLang: (target: Language) => void;
  t: SiteDictionary;
  summaries: IndustrySummaryItem[];
  isSwitching: boolean;
  pickText: (value: LocalizedText | undefined, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const warnedKeys = new Set<string>();

function wrapWithFallback<T extends object>(
  active: T,
  fallback: T | undefined,
  lang: Language,
  pathPrefix: string = ''
): T {
  return new Proxy(active, {
    get(target, prop, receiver) {
      if (typeof prop === 'symbol') {
        return Reflect.get(target, prop, receiver);
      }
      const value = Reflect.get(target, prop, receiver);
      const fbValue =
        fallback && typeof fallback === 'object'
          ? Reflect.get(fallback, prop)
          : undefined;
      const keyPath = pathPrefix ? `${pathPrefix}.${prop}` : prop;

      if (value === undefined) {
        if (import.meta.env.DEV && !warnedKeys.has(`${lang}:${keyPath}`)) {
          warnedKeys.add(`${lang}:${keyPath}`);
          console.warn(`[i18n] Missing translation key "${keyPath}" for locale "${lang}"`);
        }
        return fbValue;
      }

      if (
        value !== null &&
        typeof value === 'object' &&
        !Array.isArray(value)
      ) {
        return wrapWithFallback(
          value as object,
          fbValue && typeof fbValue === 'object' ? (fbValue as object) : undefined,
          lang,
          keyPath
        );
      }

      return value;
    },
  });
}

interface LanguageProviderProps {
  children: React.ReactNode;
  initialLang?: Language;
  initialDict?: SiteDictionary;
  initialSummaries?: IndustrySummaryItem[];
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
  initialLang,
  initialDict,
  initialSummaries,
}) => {
  const [lang, setLangState] = useState<Language>(() => initialLang ?? resolveInitialLanguage());
  const [dict, setDict] = useState<SiteDictionary | undefined>(
    () => initialDict ?? getCachedDictionary(initialLang ?? resolveInitialLanguage())
  );
  const [summaries, setSummaries] = useState<IndustrySummaryItem[]>(
    () => initialSummaries ?? getCachedSummaries(initialLang ?? resolveInitialLanguage()) ?? []
  );
  const [fallbackEnDict, setFallbackEnDict] = useState<SiteDictionary | undefined>(() =>
    getCachedDictionary('en')
  );
  const [isSwitching, setIsSwitching] = useState(false);

  const requestIdRef = useRef(0);

  const meta = getLanguageMeta(lang);
  const dir = meta.dir;
  const isRtl = dir === 'rtl';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
    }
  }, [lang, dir]);

  useEffect(() => {
    if (getCachedDictionary(lang) && getCachedSummaries(lang)) {
      return;
    }
    const id = ++requestIdRef.current;
    let cancelled = false;
    loadLocaleBundle(lang).then((bundle) => {
      if (!cancelled && requestIdRef.current === id) {
        setDict(bundle.dict);
        setSummaries(bundle.summaries);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const setLang = useCallback(
    async (next: Language) => {
      if (next === lang) return;

      persistLanguage(next);
      if (typeof window !== 'undefined') {
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('lang', next);
          window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
        } catch {
          // Ignore restricted URL errors
        }
      }

      const cachedDict = getCachedDictionary(next);
      const cachedSums = getCachedSummaries(next);
      if (cachedDict && cachedSums) {
        setDict(cachedDict);
        setSummaries(cachedSums);
        setLangState(next);
        return;
      }

      const id = ++requestIdRef.current;
      setIsSwitching(true);
      try {
        const bundle = await loadLocaleBundle(next);
        if (requestIdRef.current === id) {
          setDict(bundle.dict);
          setSummaries(bundle.summaries);
          setLangState(next);
        }
      } finally {
        if (requestIdRef.current === id) {
          setIsSwitching(false);
        }
      }
    },
    [lang]
  );

  const prefetchLang = useCallback((target: Language) => {
    prefetchLocaleBundle(target);
  }, []);

  // Load English fallback lazily ONLY in dev when missing key needs fallback or if somehow not cached
  useEffect(() => {
    if (!dict && !fallbackEnDict) {
      loadLocaleBundle('en').then((bundle) => {
        setFallbackEnDict(bundle.dict);
      });
    }
  }, [dict, fallbackEnDict]);

  const safeT = useMemo(() => {
    const active = dict || fallbackEnDict || ({} as SiteDictionary);
    return wrapWithFallback(active, fallbackEnDict, lang);
  }, [dict, fallbackEnDict, lang]);

  const pickText = useCallback(
    (value: LocalizedText | undefined, fallback: string = ''): string => {
      if (!value) return fallback;
      const localized = value[lang];
      if (typeof localized === 'string' && localized.length > 0) {
        return localized;
      }
      if (import.meta.env.DEV && lang !== 'ar' && lang !== 'en') {
        console.warn(`[i18n] Missing LocalizedText for locale "${lang}" (fallback "${value.en}")`);
      }
      return value.en || value.ar || fallback;
    },
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      isRtl,
      setLang,
      prefetchLang,
      t: safeT,
      summaries,
      isSwitching,
      pickText,
    }),
    [lang, dir, isRtl, setLang, prefetchLang, safeT, summaries, isSwitching, pickText]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
