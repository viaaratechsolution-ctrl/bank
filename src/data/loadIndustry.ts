import { DemoScreenId, IndustryConfig, IndustryIconKey, LocalizedText } from '../demo/demoTypes';
import { ZEKY_CHAPTERS, ZEKY_TRY_CHIPS } from '../demo/app/chapters';
import { Language } from '../i18n/types';
import industryMarketingData from './industryMarketing.json';

interface IndustryMarketingEntry {
  slug: string;
  icon: IndustryIconKey;
  name: LocalizedText;
  shortDesc: LocalizedText;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
    ogImage: string;
  };
  hero: {
    label: LocalizedText;
    title: LocalizedText;
    highlight: LocalizedText;
    description: LocalizedText;
  };
}

const MARKETING_MAP = industryMarketingData as Record<string, IndustryMarketingEntry>;

const TAB_DEMO_IDS: DemoScreenId[] = [
  'home',
  'tasks',
  'task-details',
  'create-task',
  'my-task',
  'team-chat',
  'performance',
];

const industryCache = new Map<string, IndustryConfig>();

function buildIndustryConfig(entry: IndustryMarketingEntry): IndustryConfig {
  const emptyText: LocalizedText = { ar: '', en: '', fr: '', es: '' };

  return {
    slug: entry.slug,
    name: entry.name,
    shortDesc: entry.shortDesc,
    icon: entry.icon,
    seo: entry.seo,
    hero: entry.hero,
    trySteps: [
      ZEKY_TRY_CHIPS[0].label,
      ZEKY_TRY_CHIPS[1].label,
      ZEKY_TRY_CHIPS[2].label,
    ],
    tabs: ZEKY_CHAPTERS.map((ch, idx) => ({
      id: TAB_DEMO_IDS[idx] || 'home',
      num: ch.num,
      icon: ch.icon,
      title: ch.title,
      description: ch.description,
    })),
    workspace: {
      name: { ar: 'Zeky', en: 'Zeky', fr: 'Zeky', es: 'Zeky' },
      subtitle: emptyText,
      streakDays: 0,
      aiInsight: emptyText,
      quickActionTemplates: [],
    },
    filters: {
      groups: [],
      statuses: [],
    },
    categories: [],
    team: [],
    tasks: [],
    chat: [],
    scriptedReplies: [],
    kpis: [],
    notifications: [],
  };
}

function cacheKey(slug: string, lang: Language): string {
  return `${slug}:${lang}`;
}

export function getCachedIndustryBySlug(
  slug: string,
  lang: Language = 'en'
): IndustryConfig | undefined {
  const key = cacheKey(slug, lang);
  const existing = industryCache.get(key);
  if (existing) return existing;

  const entry = MARKETING_MAP[slug];
  if (!entry) return undefined;

  const built = buildIndustryConfig(entry);
  industryCache.set(key, built);
  return built;
}

export function prefetchIndustryForLang(slug: string, lang: Language): void {
  void loadIndustryBySlug(slug, lang).catch(() => {});
}

export async function loadIndustryBySlug(
  slug: string,
  lang: Language = 'en'
): Promise<IndustryConfig | undefined> {
  return getCachedIndustryBySlug(slug, lang);
}
