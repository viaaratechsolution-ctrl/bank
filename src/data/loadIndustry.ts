import { IndustryConfig, LocalizedText } from '../demo/demoTypes';
import { IndustryTranslationOverlay, Language } from '../i18n/types';

const industryCache = new Map<string, IndustryConfig>();

const INDUSTRY_LOADERS: Record<string, () => Promise<{ default: IndustryConfig }>> = {
  'real-estate': () => import('./industries/real-estate'),
  cafes: () => import('./industries/cafes'),
  clinics: () => import('./industries/clinics'),
  salons: () => import('./industries/salons'),
  restaurants: () => import('./industries/restaurants'),
  schools: () => import('./industries/schools'),
  hotels: () => import('./industries/hotels'),
  'facility-management': () => import('./industries/facility-management'),
  insurance: () => import('./industries/insurance'),
  banks: () => import('./industries/banks'),
};

type OverlayLang = 'fr' | 'es';

const OVERLAY_LOADERS: Record<
  OverlayLang,
  Record<string, () => Promise<{ default: IndustryTranslationOverlay }>>
> = {
  fr: {
    'real-estate': () => import('../locales/industries/fr/real-estate.json') as Promise<{ default: IndustryTranslationOverlay }>,
    cafes: () => import('../locales/industries/fr/cafes.json') as Promise<{ default: IndustryTranslationOverlay }>,
    clinics: () => import('../locales/industries/fr/clinics.json') as Promise<{ default: IndustryTranslationOverlay }>,
    salons: () => import('../locales/industries/fr/salons.json') as Promise<{ default: IndustryTranslationOverlay }>,
    restaurants: () => import('../locales/industries/fr/restaurants.json') as Promise<{ default: IndustryTranslationOverlay }>,
    schools: () => import('../locales/industries/fr/schools.json') as Promise<{ default: IndustryTranslationOverlay }>,
    hotels: () => import('../locales/industries/fr/hotels.json') as Promise<{ default: IndustryTranslationOverlay }>,
    'facility-management': () => import('../locales/industries/fr/facility-management.json') as Promise<{ default: IndustryTranslationOverlay }>,
    insurance: () => import('../locales/industries/fr/insurance.json') as Promise<{ default: IndustryTranslationOverlay }>,
    banks: () => import('../locales/industries/fr/banks.json') as Promise<{ default: IndustryTranslationOverlay }>,
  },
  es: {
    'real-estate': () => import('../locales/industries/es/real-estate.json') as Promise<{ default: IndustryTranslationOverlay }>,
    cafes: () => import('../locales/industries/es/cafes.json') as Promise<{ default: IndustryTranslationOverlay }>,
    clinics: () => import('../locales/industries/es/clinics.json') as Promise<{ default: IndustryTranslationOverlay }>,
    salons: () => import('../locales/industries/es/salons.json') as Promise<{ default: IndustryTranslationOverlay }>,
    restaurants: () => import('../locales/industries/es/restaurants.json') as Promise<{ default: IndustryTranslationOverlay }>,
    schools: () => import('../locales/industries/es/schools.json') as Promise<{ default: IndustryTranslationOverlay }>,
    hotels: () => import('../locales/industries/es/hotels.json') as Promise<{ default: IndustryTranslationOverlay }>,
    'facility-management': () => import('../locales/industries/es/facility-management.json') as Promise<{ default: IndustryTranslationOverlay }>,
    insurance: () => import('../locales/industries/es/insurance.json') as Promise<{ default: IndustryTranslationOverlay }>,
    banks: () => import('../locales/industries/es/banks.json') as Promise<{ default: IndustryTranslationOverlay }>,
  },
};

function withOverlayText(
  base: LocalizedText,
  lang: OverlayLang,
  translated: string | undefined
): LocalizedText {
  if (!translated) return base;
  return { ...base, [lang]: translated };
}

function applyIndustryOverlay(
  base: IndustryConfig,
  overlay: IndustryTranslationOverlay,
  lang: OverlayLang
): IndustryConfig {
  return {
    ...base,
    name: withOverlayText(base.name, lang, overlay.name),
    shortDesc: withOverlayText(base.shortDesc, lang, overlay.shortDesc),
    seo: {
      ...base.seo,
      title: withOverlayText(base.seo.title, lang, overlay.seo.title),
      description: withOverlayText(base.seo.description, lang, overlay.seo.description),
    },
    hero: {
      label: withOverlayText(base.hero.label, lang, overlay.hero.label),
      title: withOverlayText(base.hero.title, lang, overlay.hero.title),
      highlight: withOverlayText(base.hero.highlight, lang, overlay.hero.highlight),
      description: withOverlayText(base.hero.description, lang, overlay.hero.description),
    },
    trySteps: [
      withOverlayText(base.trySteps[0], lang, overlay.trySteps[0]),
      withOverlayText(base.trySteps[1], lang, overlay.trySteps[1]),
      withOverlayText(base.trySteps[2], lang, overlay.trySteps[2]),
    ],
    tabs: base.tabs.map((tab) => {
      const tr = overlay.tabs[tab.id];
      if (!tr) return tab;
      return {
        ...tab,
        title: withOverlayText(tab.title, lang, tr.title),
        description: withOverlayText(tab.description, lang, tr.description),
      };
    }),
    workspace: {
      ...base.workspace,
      name: withOverlayText(base.workspace.name, lang, overlay.workspace.name),
      subtitle: withOverlayText(base.workspace.subtitle, lang, overlay.workspace.subtitle),
      aiInsight: withOverlayText(base.workspace.aiInsight, lang, overlay.workspace.aiInsight),
      quickActionTemplates: base.workspace.quickActionTemplates.map((tpl, idx) => ({
        ...tpl,
        title: withOverlayText(tpl.title, lang, overlay.workspace.quickActionTemplates[idx]),
      })),
    },
    filters: {
      groups: base.filters.groups.map((grp) => ({
        ...grp,
        label: withOverlayText(grp.label, lang, overlay.groups[grp.id]),
      })),
      statuses: base.filters.statuses.map((st) => ({
        ...st,
        label: withOverlayText(st.label, lang, overlay.statuses[st.id]),
      })),
    },
    categories: base.categories.map((cat) => ({
      ...cat,
      label: withOverlayText(cat.label, lang, overlay.categories[cat.id]),
    })),
    team: base.team.map((member) => {
      const tr = overlay.team[member.id];
      if (!tr) return member;
      return {
        ...member,
        name: withOverlayText(member.name, lang, tr.name),
        role: withOverlayText(member.role, lang, tr.role),
      };
    }),
    tasks: base.tasks.map((task) => {
      const tr = overlay.tasks[task.id];
      if (!tr) return task;
      return {
        ...task,
        title: withOverlayText(task.title, lang, tr.title),
        description: withOverlayText(task.description, lang, tr.description),
        entityLabel: withOverlayText(task.entityLabel, lang, tr.entityLabel),
        locationLabel: withOverlayText(task.locationLabel, lang, tr.locationLabel),
        steps: task.steps.map((step) => ({
          ...step,
          label: withOverlayText(step.label, lang, tr.steps[step.id]),
        })),
        attachments: task.attachments?.map((att) => ({
          ...att,
          name: tr.attachments?.[att.id] ?? att.name,
        })),
        comments: task.comments?.map((c) => {
          const ctr = tr.comments?.[c.id];
          if (!ctr) return c;
          return {
            ...c,
            author: withOverlayText(c.author, lang, ctr.author),
            text: withOverlayText(c.text, lang, ctr.text),
            time: withOverlayText(c.time, lang, ctr.time),
          };
        }),
      };
    }),
    chat: base.chat.map((msg) => {
      const tr = overlay.chat[msg.id];
      if (!tr) return msg;
      return {
        ...msg,
        text: msg.text ? withOverlayText(msg.text, lang, tr.text) : undefined,
        time: withOverlayText(msg.time, lang, tr.time),
      };
    }),
    scriptedReplies: base.scriptedReplies.map((reply, idx) => ({
      ...reply,
      text: withOverlayText(reply.text, lang, overlay.scriptedReplies[idx]),
    })),
    kpis: base.kpis.map((kpi) => {
      const tr = overlay.kpis[kpi.id];
      if (!tr) return kpi;
      return {
        ...kpi,
        label: withOverlayText(kpi.label, lang, tr.label),
        trend: withOverlayText(kpi.trend, lang, tr.trend),
      };
    }),
    notifications: base.notifications.map((n) => {
      const tr = overlay.notifications[n.id];
      if (!tr) return n;
      return {
        ...n,
        title: withOverlayText(n.title, lang, tr.title),
        time: withOverlayText(n.time, lang, tr.time),
      };
    }),
  };
}

function cacheKey(slug: string, lang: Language): string {
  return `${slug}:${lang}`;
}

export function getCachedIndustryBySlug(
  slug: string,
  lang: Language = 'en'
): IndustryConfig | undefined {
  return industryCache.get(cacheKey(slug, lang));
}

export function prefetchIndustryForLang(slug: string, lang: Language): void {
  void loadIndustryBySlug(slug, lang).catch(() => {});
}

export async function loadIndustryBySlug(
  slug: string,
  lang: Language = 'en'
): Promise<IndustryConfig | undefined> {
  const key = cacheKey(slug, lang);
  const cached = industryCache.get(key);
  if (cached) return cached;

  const baseLoader = INDUSTRY_LOADERS[slug];
  if (!baseLoader) return undefined;

  if (lang === 'fr' || lang === 'es') {
    const overlayLoader = OVERLAY_LOADERS[lang]?.[slug];
    const [baseMod, overlayMod] = await Promise.all([
      baseLoader(),
      overlayLoader ? overlayLoader() : Promise.resolve(undefined),
    ]);
    const merged = overlayMod
      ? applyIndustryOverlay(baseMod.default, overlayMod.default, lang)
      : baseMod.default;
    industryCache.set(key, merged);
    return merged;
  }

  const baseMod = await baseLoader();
  industryCache.set(key, baseMod.default);
  return baseMod.default;
}
