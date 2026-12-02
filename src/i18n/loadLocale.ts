import { IndustrySummaryItem, Language, SiteDictionary, isValidLanguage } from './types';

export const LANG_STORAGE_KEY = 'viaara-lang';

const dictCache = new Map<Language, SiteDictionary>();
const dictPending = new Map<Language, Promise<SiteDictionary>>();

const summaryCache = new Map<Language, IndustrySummaryItem[]>();
const summaryPending = new Map<Language, Promise<IndustrySummaryItem[]>>();

function importDictionary(lang: Language): Promise<SiteDictionary> {
  switch (lang) {
    case 'ar':
      return import('../locales/ar.json').then((m) => m.default as SiteDictionary);
    case 'fr':
      return import('../locales/fr.json').then((m) => m.default as SiteDictionary);
    case 'es':
      return import('../locales/es.json').then((m) => m.default as SiteDictionary);
    case 'en':
    default:
      return import('../locales/en.json').then((m) => m.default as SiteDictionary);
  }
}

function importSummaries(lang: Language): Promise<IndustrySummaryItem[]> {
  switch (lang) {
    case 'ar':
      return import('../locales/industries-index/ar.json').then(
        (m) => m.default as IndustrySummaryItem[]
      );
    case 'fr':
      return import('../locales/industries-index/fr.json').then(
        (m) => m.default as IndustrySummaryItem[]
      );
    case 'es':
      return import('../locales/industries-index/es.json').then(
        (m) => m.default as IndustrySummaryItem[]
      );
    case 'en':
    default:
      return import('../locales/industries-index/en.json').then(
        (m) => m.default as IndustrySummaryItem[]
      );
  }
}

export function getCachedDictionary(lang: Language): SiteDictionary | undefined {
  return dictCache.get(lang);
}

export function getCachedSummaries(lang: Language): IndustrySummaryItem[] | undefined {
  return summaryCache.get(lang);
}

export async function loadDictionary(lang: Language): Promise<SiteDictionary> {
  const cached = dictCache.get(lang);
  if (cached) return cached;

  const inflight = dictPending.get(lang);
  if (inflight) return inflight;

  const promise = importDictionary(lang).then((dict) => {
    dictCache.set(lang, dict);
    dictPending.delete(lang);
    return dict;
  });
  dictPending.set(lang, promise);
  return promise;
}

export async function loadIndustrySummaries(lang: Language): Promise<IndustrySummaryItem[]> {
  const cached = summaryCache.get(lang);
  if (cached) return cached;

  const inflight = summaryPending.get(lang);
  if (inflight) return inflight;

  const promise = importSummaries(lang).then((items) => {
    summaryCache.set(lang, items);
    summaryPending.delete(lang);
    return items;
  });
  summaryPending.set(lang, promise);
  return promise;
}

export async function loadLocaleBundle(
  lang: Language
): Promise<{ dict: SiteDictionary; summaries: IndustrySummaryItem[] }> {
  const [dict, summaries] = await Promise.all([
    loadDictionary(lang),
    loadIndustrySummaries(lang),
  ]);
  return { dict, summaries };
}

export function prefetchLocaleBundle(lang: Language): void {
  void loadDictionary(lang).catch(() => {});
  void loadIndustrySummaries(lang).catch(() => {});
}

export function persistLanguage(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function resolveInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang')?.toLowerCase();
    if (isValidLanguage(paramLang)) {
      return paramLang;
    }

    const path = window.location.pathname.toLowerCase();
    if (path === '/en' || path.startsWith('/en/')) {
      return 'en';
    }

    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)?.toLowerCase();
    if (isValidLanguage(stored)) {
      return stored;
    }

    const navLangs: string[] = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];

    for (const candidate of navLangs) {
      const base = candidate.toLowerCase().split('-')[0];
      if (isValidLanguage(base)) {
        return base;
      }
    }
  } catch {
    return 'en';
  }

  return 'en';
}

export function formatTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`
  );
}
