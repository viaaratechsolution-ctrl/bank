import type { PackLocale } from '../../../data/packs/packBuilder';
import { ZekyTimeFormat, ZekyWeekStart } from '../types';
import { DAY_PRESETS, STRIP_DAYS } from '../constants';

const AR_WEEKDAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const EN_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const AR_WEEKDAYS_SHORT = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const EN_MONTHS = { 1: 'January', 11: 'November', 12: 'December' } as const;
const AR_MONTHS = { 1: 'يناير', 11: 'نوفمبر', 12: 'ديسمبر' } as const;

/** Convert "HH:MM" (24h) or null to formatted string respecting 12h / 24h setting */
export function formatTime(
  time24: string | null | undefined,
  format: ZekyTimeFormat,
  locale: PackLocale = 'en'
): string {
  if (!time24) return locale === 'ar' ? 'أي وقت' : 'Any';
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
  const dayNames = locale === 'ar' ? AR_WEEKDAYS : EN_WEEKDAYS;
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return locale === 'ar' ? 'الأربعاء 2 ديسمبر' : 'Wednesday 2 December';
  const dt = new Date(Date.UTC(y, m - 1, d));
  const weekday = dayNames[dt.getUTCDay()];
  const monthMap = locale === 'ar' ? AR_MONTHS : EN_MONTHS;
  const monthName = m === 11 ? monthMap[11] : m === 1 ? monthMap[1] : monthMap[12];
  return `${weekday} ${d} ${monthName}`;
}

export function formatShortDayLabel(dateKey: string, locale: PackLocale = 'en'): string {
  if (locale === 'ar') {
    if (dateKey === '2026-12-01') return 'أمس';
    if (dateKey === '2026-12-02') return 'اليوم';
    if (dateKey === '2026-12-03') return 'غداً';
    const [y, m, d] = dateKey.split('-').map(Number);
    if (!y || !m || !d) return dateKey;
    const dt = new Date(Date.UTC(y, m - 1, d));
    const monthName = m === 11 ? 'نوفمبر' : m === 1 ? 'يناير' : 'ديسمبر';
    return `${AR_WEEKDAYS_SHORT[dt.getUTCDay()]} ${d} ${monthName}`;
  }
  const preset = DAY_PRESETS.find((p) => p.key === dateKey);
  if (preset) return preset.short;
  const [, m, d] = dateKey.split('-').map(Number);
  const monthShort = m === 11 ? 'Nov' : m === 1 ? 'Jan' : 'Dec';
  return `${d} ${monthShort}`;
}

export function formatDayMonthTitle(dateKey: string, locale: PackLocale = 'en'): string {
  const dayNames = locale === 'ar' ? AR_WEEKDAYS : EN_WEEKDAYS;
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return locale === 'ar' ? 'الأربعاء 2' : 'Wednesday 2';
  const dt = new Date(Date.UTC(y, m - 1, d));
  return `${dayNames[dt.getUTCDay()]} ${d}`;
}

/** Convert JS weekday (0=Sun..6=Sat) to offset for chosen week start */
export function getWeekHeaders(weekStart: ZekyWeekStart, locale: PackLocale = 'en'): string[] {
  if (locale === 'ar') {
    if (weekStart === 'Sunday') return ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    if (weekStart === 'Saturday') return ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
    return ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح'];
  }
  if (weekStart === 'Sunday') return ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  if (weekStart === 'Saturday') return ['S', 'S', 'M', 'T', 'W', 'T', 'F'];
  return ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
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

  if (locale !== 'ar') return base;
  const map: Record<string, string> = {
    Sat: 'س',
    Sun: 'ح',
    Mon: 'ن',
    Tue: 'ث',
    Wed: 'ر',
    Thu: 'خ',
    Fri: 'ج',
  };
  return base.map((d) => ({ ...d, letter: map[d.weekday] ?? d.letter }));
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
