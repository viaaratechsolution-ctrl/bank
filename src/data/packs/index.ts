import { ALL_PACK } from './all';
import { BANKS_PACK } from './banks';
import { BEAUTY_PACK } from './beauty';
import { CAFES_PACK } from './cafes';
import { FACILITY_PACK } from './facility';
import { HOSPITALS_PACK } from './hospitals';
import { HOTELS_PACK } from './hotels';
import { INSURANCE_PACK } from './insurance';
import { REAL_ESTATE_PACK } from './real-estate';
import { RESTAURANTS_PACK } from './restaurants';
import { SCHOOLS_PACK } from './schools';
import { ALL_PACK_AR } from './ar/all';
import { BANKS_PACK_AR } from './ar/banks';
import { BEAUTY_PACK_AR } from './ar/beauty';
import { CAFES_PACK_AR } from './ar/cafes';
import { FACILITY_PACK_AR } from './ar/facility';
import { HOSPITALS_PACK_AR } from './ar/hospitals';
import { HOTELS_PACK_AR } from './ar/hotels';
import { INSURANCE_PACK_AR } from './ar/insurance';
import { REAL_ESTATE_PACK_AR } from './ar/real-estate';
import { RESTAURANTS_PACK_AR } from './ar/restaurants';
import { SCHOOLS_PACK_AR } from './ar/schools';
import { ALL_PACK_FR } from './fr/all';
import { BANKS_PACK_FR } from './fr/banks';
import { BEAUTY_PACK_FR } from './fr/beauty';
import { CAFES_PACK_FR } from './fr/cafes';
import { FACILITY_PACK_FR } from './fr/facility';
import { HOSPITALS_PACK_FR } from './fr/hospitals';
import { HOTELS_PACK_FR } from './fr/hotels';
import { INSURANCE_PACK_FR } from './fr/insurance';
import { REAL_ESTATE_PACK_FR } from './fr/real-estate';
import { RESTAURANTS_PACK_FR } from './fr/restaurants';
import { SCHOOLS_PACK_FR } from './fr/schools';
import { ALL_PACK_ES } from './es/all';
import { BANKS_PACK_ES } from './es/banks';
import { BEAUTY_PACK_ES } from './es/beauty';
import { CAFES_PACK_ES } from './es/cafes';
import { FACILITY_PACK_ES } from './es/facility';
import { HOSPITALS_PACK_ES } from './es/hospitals';
import { HOTELS_PACK_ES } from './es/hotels';
import { INSURANCE_PACK_ES } from './es/insurance';
import { REAL_ESTATE_PACK_ES } from './es/real-estate';
import { RESTAURANTS_PACK_ES } from './es/restaurants';
import { SCHOOLS_PACK_ES } from './es/schools';
import { PackLocale } from './packBuilder';
import { ContentPack } from './types';

export const PACKS: Record<string, ContentPack> = {
  all: ALL_PACK,
  'real-estate': REAL_ESTATE_PACK,
  cafes: CAFES_PACK,
  hospitals: HOSPITALS_PACK,
  clinics: HOSPITALS_PACK, // route alias
  beauty: BEAUTY_PACK,
  salons: BEAUTY_PACK, // route alias
  restaurants: RESTAURANTS_PACK,
  schools: SCHOOLS_PACK,
  hotels: HOTELS_PACK,
  facility: FACILITY_PACK,
  'facility-management': FACILITY_PACK, // route alias
  insurance: INSURANCE_PACK,
  banks: BANKS_PACK,
};

export const PACKS_AR: Record<string, ContentPack> = {
  all: ALL_PACK_AR,
  'real-estate': REAL_ESTATE_PACK_AR,
  cafes: CAFES_PACK_AR,
  hospitals: HOSPITALS_PACK_AR,
  clinics: HOSPITALS_PACK_AR,
  beauty: BEAUTY_PACK_AR,
  salons: BEAUTY_PACK_AR,
  restaurants: RESTAURANTS_PACK_AR,
  schools: SCHOOLS_PACK_AR,
  hotels: HOTELS_PACK_AR,
  facility: FACILITY_PACK_AR,
  'facility-management': FACILITY_PACK_AR,
  insurance: INSURANCE_PACK_AR,
  banks: BANKS_PACK_AR,
};

export const PACKS_FR: Record<string, ContentPack> = {
  all: ALL_PACK_FR,
  'real-estate': REAL_ESTATE_PACK_FR,
  cafes: CAFES_PACK_FR,
  hospitals: HOSPITALS_PACK_FR,
  clinics: HOSPITALS_PACK_FR,
  beauty: BEAUTY_PACK_FR,
  salons: BEAUTY_PACK_FR,
  restaurants: RESTAURANTS_PACK_FR,
  schools: SCHOOLS_PACK_FR,
  hotels: HOTELS_PACK_FR,
  facility: FACILITY_PACK_FR,
  'facility-management': FACILITY_PACK_FR,
  insurance: INSURANCE_PACK_FR,
  banks: BANKS_PACK_FR,
};

export const PACKS_ES: Record<string, ContentPack> = {
  all: ALL_PACK_ES,
  'real-estate': REAL_ESTATE_PACK_ES,
  cafes: CAFES_PACK_ES,
  hospitals: HOSPITALS_PACK_ES,
  clinics: HOSPITALS_PACK_ES,
  beauty: BEAUTY_PACK_ES,
  salons: BEAUTY_PACK_ES,
  restaurants: RESTAURANTS_PACK_ES,
  schools: SCHOOLS_PACK_ES,
  hotels: HOTELS_PACK_ES,
  facility: FACILITY_PACK_ES,
  'facility-management': FACILITY_PACK_ES,
  insurance: INSURANCE_PACK_ES,
  banks: BANKS_PACK_ES,
};

export const CANONICAL_PACK_IDS = [
  'all',
  'real-estate',
  'cafes',
  'hospitals',
  'beauty',
  'restaurants',
  'schools',
  'hotels',
  'facility',
  'insurance',
  'banks',
] as const;

export function getPackById(idOrSlug?: string, locale: PackLocale = 'en'): ContentPack {
  const map =
    locale === 'ar'
      ? PACKS_AR
      : locale === 'fr'
        ? PACKS_FR
        : locale === 'es'
          ? PACKS_ES
          : PACKS;
  const fallback =
    locale === 'ar'
      ? ALL_PACK_AR
      : locale === 'fr'
        ? ALL_PACK_FR
        : locale === 'es'
          ? ALL_PACK_ES
          : ALL_PACK;
  if (!idOrSlug) return fallback;
  return map[idOrSlug] || fallback;
}

export type { ContentPack } from './types';
export type { PackLocale } from './packBuilder';
