import { IndustryIconKey } from '../demo/demoTypes';
import { IndustrySummaryItem, Language } from '../i18n/types';
import { getCachedSummaries, loadIndustrySummaries } from '../i18n/loadLocale';

export type IndustrySummary = IndustrySummaryItem;

export const INDUSTRY_SLUGS = [
  'real-estate',
  'cafes',
  'clinics',
  'salons',
  'restaurants',
  'schools',
  'hotels',
  'facility-management',
  'insurance',
  'banks',
] as const;

export const INDUSTRY_ICONS: Record<string, IndustryIconKey> = {
  'real-estate': 'building2',
  cafes: 'coffee',
  clinics: 'stethoscope',
  salons: 'sparkles',
  restaurants: 'utensils',
  schools: 'graduationCap',
  hotels: 'hotel',
  'facility-management': 'wrench',
  insurance: 'shieldCheck',
  banks: 'landmark',
};

export function isKnownIndustrySlug(slug: string): boolean {
  return (INDUSTRY_SLUGS as readonly string[]).includes(slug);
}

export async function getIndustrySummaries(lang: Language): Promise<IndustrySummary[]> {
  return loadIndustrySummaries(lang);
}

export function getIndustrySummaryBySlug(
  slug: string,
  summaries: IndustrySummary[]
): IndustrySummary | undefined {
  return summaries.find((item) => item.slug === slug);
}

export function getCachedIndustrySummaryBySlug(
  slug: string,
  lang: Language
): IndustrySummary | undefined {
  const list = getCachedSummaries(lang);
  return list?.find((item) => item.slug === slug);
}
