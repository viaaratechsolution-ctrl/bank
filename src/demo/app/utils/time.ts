import type { PackLocale } from '../../../data/packs/packBuilder';
import { ZekyTimeFormat, ZekyWeekStart } from '../types';
import { DAY_PRESETS, STRIP_DAYS } from '../constants';

const WEEKDAYS_BY_LOCALE: Record<PackLocale, string[]> = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
};

const WEEKDAYS_SHORT_BY_LOCALE: Record<PackLocale, Record<string, string>> = {
  en: { Sat: 'Sat', Sun: 'Sun', Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri' },
  ar: { Sat: 'السبت', Sun: 'الأحد', Mon: 'الإثنين', Tue: 'الثلاثاء', Wed: 'الأربعاء', Thu: 'الخميس', Fri: 'الجمعة' },
  fr: { Sat: 'Sam', Sun: 'Dim', Mon: 'Lun', Tue: 'Mar', Wed: 'Mer', Thu: 'Jeu', Fri: 'Ven' },
  es: { Sat: 'Sáb', Sun: 'Dom', Mon: 'Lun', Tue: 'Mar', Wed: 'Mié', Thu: 'Jue', Fri: 'Vie' },
};

const LETTERS_BY_LOCALE: Record<PackLocale, Record<string, string>> = {
  en: { Sat: 'S', Sun: 'S', Mon: 'M', Tue: 'T', Wed: 'W', Thu: 'T', Fri: 'F' },
  ar: { Sat: 'س', Sun: 'ح', Mon: 'ن', Tue: 'ث', Wed: 'ر', Thu: 'خ', Fri: 'ج' },
  fr: { Sat: 'S', Sun: 'D', Mon: 'L', Tue: 'M', Wed: 'M', Thu: 'J', Fri: 'V' },
  es: { Sat: 'S', Sun: 'D', Mon: 'L', Tue: 'M', Wed: 'X', Thu: 'J', Fri: 'V' },
};

const MONTHS_BY_LOCALE: Record<PackLocale, { 1: string; 11: string; 12: string }> = {
  en: { 1: 'January', 11: 'November', 12: 'December' },
  ar: { 1: 'يناير', 11: 'نوفمبر', 12: 'ديسمبر' },
  fr: { 1: 'janvier', 11: 'novembre', 12: 'décembre' },
  es: { 1: 'enero', 11: 'noviembre', 12: 'diciembre' },
};

const MONTHS_SHORT_BY_LOCALE: Record<PackLocale, { 1: string; 11: string; 12: string }> = {
  en: { 1: 'Jan', 11: 'Nov', 12: 'Dec' },
  ar: { 1: 'يناير', 11: 'نوفمبر', 12: 'ديسمبر' },
  fr: { 1: 'janv.', 11: 'nov.', 12: 'déc.' },
  es: { 1: 'ene', 11: 'nov', 12: 'dic' },
};

const ANY_TIME_BY_LOCALE: Record<PackLocale, string> = {
  en: 'Any',
  ar: 'أي وقت',
  fr: 'Libre',
  es: 'Libre',
};

/** Convert "HH:MM" (24h) or null to formatted string respecting 12h / 24h setting */
export function formatTime(
  time24: string | null | undefined,
  format: ZekyTimeFormat,
  locale: PackLocale = 'en'
): string {
  if (!time24) return ANY_TIME_BY_LOCALE[locale] ?? ANY_TIME_BY_LOCALE.en;
  const parts = time24.split(':');
  if (parts.length !== 2) return time24;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const mm = String(m).padStart(2, '0');
  if (format === '24 hour') {
    return `${String(h).padStart(2, '0')}:${mm}`;
  }
  const suffix = locale === 'ar' ? (h >= 12 ? 'م' : 'ص') : h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mm} ${suffix}`;
}

/** Compact label for timeline axis (e.g. "9 AM" / "1:30" / "09:00") */
export function formatAxisTime(
  time24: string,
  format: ZekyTimeFormat,
  locale: PackLocale = 'en'
): string {
  const parts = time24.split(':');
  if (parts.length !== 2) return time24;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  if (format === '24 hour') {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = locale === 'ar' ? (h >= 12 ? 'م' : 'ص') : h >= 12 ? 'PM' : 'AM';
  if (m === 0) return `${h12} ${suffix}`;
  return `${h12}:${String(m).padStart(2, '0')}`;
}

export function timeToMinutes(time24: string | null | undefined): number {
  if (!time24) return 24 * 60 + 1;
  const [h, m] = time24.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 12 * 60;
  return h * 60 + m;
}

export function formatMmSs(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateHeading(dateKey: string, locale: PackLocale = 'en'): string {
  const dayNames = WEEKDAYS_BY_LOCALE[locale] ?? WEEKDAYS_BY_LOCALE.en;
  const monthMap = MONTHS_BY_LOCALE[locale] ?? MONTHS_BY_LOCALE.en;
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return `${dayNames[3]} 2 ${monthMap[12]}`;
  const dt = new Date(Date.UTC(y, m - 1, d));
  const weekday = dayNames[dt.getUTCDay()];
  const monthName = m === 11 ? monthMap[11] : m === 1 ? monthMap[1] : monthMap[12];
  return `${weekday} ${d} ${monthName}`;
}

const PRESET_LABELS_BY_LOCALE: Record<PackLocale, Record<string, string>> = {
  en: { '2026-12-01': 'Yesterday', '2026-12-02': 'Today', '2026-12-03': 'Tomorrow' },
  ar: { '2026-12-01': 'أمس', '2026-12-02': 'اليوم', '2026-12-03': 'غداً' },
  fr: { '2026-12-01': 'Hier', '2026-12-02': 'Aujourd’hui', '2026-12-03': 'Demain' },
  es: { '2026-12-01': 'Ayer', '2026-12-02': 'Hoy', '2026-12-03': 'Mañana' },
};

export function formatShortDayLabel(dateKey: string, locale: PackLocale = 'en'): string {
  const presetSpecial = PRESET_LABELS_BY_LOCALE[locale]?.[dateKey];
  if (presetSpecial) return presetSpecial;

  if (locale !== 'en') {
    const [y, m, d] = dateKey.split('-').map(Number);
    if (!y || !m || !d) return dateKey;
    const dt = new Date(Date.UTC(y, m - 1, d));
    const months = locale === 'ar' ? MONTHS_BY_LOCALE.ar : MONTHS_SHORT_BY_LOCALE[locale];
    const monthName = m === 11 ? months[11] : m === 1 ? months[1] : months[12];
    const wdKey = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getUTCDay()];
    const wd = WEEKDAYS_SHORT_BY_LOCALE[locale][wdKey] ?? wdKey;
    return `${wd} ${d} ${monthName}`;
  }

  const preset = DAY_PRESETS.find((p) => p.key === dateKey);
  if (preset) return preset.short;
  const [, m, d] = dateKey.split('-').map(Number);
  const monthShort = m === 11 ? 'Nov' : m === 1 ? 'Jan' : 'Dec';
  return `${d} ${monthShort}`;
}

export function formatDayMonthTitle(dateKey: string, locale: PackLocale = 'en'): string {
  const dayNames = WEEKDAYS_BY_LOCALE[locale] ?? WEEKDAYS_BY_LOCALE.en;
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return `${dayNames[3]} 2`;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return `${dayNames[dt.getUTCDay()]} ${d}`;
}

/** Convert JS weekday (0=Sun..6=Sat) to offset for chosen week start */
export function getWeekHeaders(weekStart: ZekyWeekStart, locale: PackLocale = 'en'): string[] {
  const l = LETTERS_BY_LOCALE[locale] ?? LETTERS_BY_LOCALE.en;
  const order =
    weekStart === 'Sunday'
      ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      : weekStart === 'Saturday'
        ? ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']
        : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return order.map((k) => l[k]);
}

/** Ordered 7-day strip respecting Settings.weekStartsOn */
export function getOrderedStripDays(weekStart: ZekyWeekStart, locale: PackLocale = 'en') {
  const base =
    weekStart === 'Monday'
      ? STRIP_DAYS
      : weekStart === 'Sunday'
        ? [
            { dateKey: '2026-11-29', dayNum: 29, weekday: 'Sun', letter: 'S' },
            ...STRIP_DAYS.slice(0, 6),
          ]
        : [
            { dateKey: '2026-11-28', dayNum: 28, weekday: 'Sat', letter: 'S' },
            { dateKey: '2026-11-29', dayNum: 29, weekday: 'Sun', letter: 'S' },
            ...STRIP_DAYS.slice(0, 5),
          ];

  if (locale === 'en') return base;
  const letterMap = LETTERS_BY_LOCALE[locale];
  const wdMap = WEEKDAYS_SHORT_BY_LOCALE[locale];
  return base.map((d) => ({
    ...d,
    weekday: wdMap[d.weekday] ?? d.weekday,
    letter: letterMap[d.weekday] ?? d.letter,
  }));
}

export interface MonthCell {
  dateKey: string;
  dayNum: number;
  muted: boolean;
}

/** 35- or 42-cell grid for December 2026 respecting Settings.weekStartsOn */
export function getDecemberGrid(weekStart: ZekyWeekStart): MonthCell[] {
  // Dec 1, 2026 is a Tuesday (JS getDay() === 2)
  const startDow = weekStart === 'Sunday' ? 0 : weekStart === 'Saturday' ? 6 : 1;
  const leading = (2 - startDow + 7) % 7; // how many days before Dec 1
  const cells: MonthCell[] = [];

  for (let i = leading; i > 0; i--) {
    const d = 31 - i; // Nov has 30 days
    cells.push({
      dateKey: `2026-11-${String(d).padStart(2, '0')}`,
      dayNum: d,
      muted: true,
    });
  }
  for (let d = 1; d <= 31; d++) {
    cells.push({
      dateKey: `2026-12-${String(d).padStart(2, '0')}`,
      dayNum: d,
      muted: false,
    });
  }
  const targetLen = cells.length <= 35 ? 35 : 42;
  let nextDay = 1;
  while (cells.length < targetLen) {
    cells.push({
      dateKey: `2027-01-${String(nextDay).padStart(2, '0')}`,
      dayNum: nextDay,
      muted: true,
    });
    nextDay++;
  }
  return cells;
}

export function cycleValue<T>(list: readonly T[], current: T): T {
  const idx = list.indexOf(current);
  if (idx === -1) return list[0];
  return list[(idx + 1) % list.length];
}
