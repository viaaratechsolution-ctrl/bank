import { Language, getIntlLocale } from '../i18n/types';

export function addDays(base: Date, offsetDays: number): Date {
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + offsetDays);
}

function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatNumberLocale(value: number, lang: Language): string {
  return new Intl.NumberFormat(getIntlLocale(lang)).format(value);
}

export function formatRelativeDue(
  offsetDays: number,
  lang: Language,
  baseDate: Date = new Date()
): { short: string; full: string; dayNumber: number; isToday: boolean; isOverdue: boolean } {
  const target = addDays(baseDate, offsetDays);
  const locale = getIntlLocale(lang);
  const day = target.getDate();

  const weekdayShort = capitalize(
    new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(target)
  );
  const weekdayLong = capitalize(
    new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(target)
  );
  const dateLong = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(target);
  const dateShort = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
  }).format(target);

  if (lang === 'ar') {
    const abs = Math.abs(offsetDays);
    if (offsetDays === 0) {
      return {
        short: `اليوم · ${weekdayLong}`,
        full: `اليوم · ${weekdayLong} ${dateLong}`,
        dayNumber: day,
        isToday: true,
        isOverdue: false,
      };
    }
    if (offsetDays === 1) {
      return {
        short: `غداً · ${weekdayLong}`,
        full: `غداً · ${weekdayLong} ${dateLong}`,
        dayNumber: day,
        isToday: false,
        isOverdue: false,
      };
    }
    if (offsetDays === -1) {
      return {
        short: 'أمس · متأخر يوم',
        full: `أمس · ${weekdayLong} ${dateShort} (متأخر يوم)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    if (offsetDays < -1) {
      return {
        short: `متأخر ${abs} أيام`,
        full: `${weekdayLong} ${dateShort} (متأخر ${abs} أيام)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    return {
      short: `بعد ${offsetDays} أيام · ${weekdayLong}`,
      full: `بعد ${offsetDays} أيام · ${weekdayLong} ${dateLong}`,
      dayNumber: day,
      isToday: false,
      isOverdue: false,
    };
  }

  if (lang === 'fr') {
    const abs = Math.abs(offsetDays);
    if (offsetDays === 0) {
      return {
        short: `Auj. · ${weekdayShort}`,
        full: `Aujourd'hui · ${weekdayLong} ${dateLong}`,
        dayNumber: day,
        isToday: true,
        isOverdue: false,
      };
    }
    if (offsetDays === 1) {
      return {
        short: `Demain · ${weekdayShort}`,
        full: `Demain · ${weekdayLong} ${dateLong}`,
        dayNumber: day,
        isToday: false,
        isOverdue: false,
      };
    }
    if (offsetDays === -1) {
      return {
        short: 'Hier · 1 j retard',
        full: `Hier · ${weekdayShort} ${dateShort} (1 jour de retard)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    if (offsetDays < -1) {
      return {
        short: `${abs} j retard`,
        full: `${weekdayShort} ${dateShort} (${abs} jours de retard)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    return {
      short: `Dans ${offsetDays} j · ${weekdayShort}`,
      full: `Dans ${offsetDays} jours · ${weekdayLong} ${dateLong}`,
      dayNumber: day,
      isToday: false,
      isOverdue: false,
    };
  }

  if (lang === 'es') {
    const abs = Math.abs(offsetDays);
    if (offsetDays === 0) {
      return {
        short: `Hoy · ${weekdayShort}`,
        full: `Hoy · ${weekdayLong}, ${dateLong}`,
        dayNumber: day,
        isToday: true,
        isOverdue: false,
      };
    }
    if (offsetDays === 1) {
      return {
        short: `Mañana · ${weekdayShort}`,
        full: `Mañana · ${weekdayLong}, ${dateLong}`,
        dayNumber: day,
        isToday: false,
        isOverdue: false,
      };
    }
    if (offsetDays === -1) {
      return {
        short: 'Ayer · 1 d atraso',
        full: `Ayer · ${weekdayShort}, ${dateShort} (1 día de atraso)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    if (offsetDays < -1) {
      return {
        short: `${abs} d atraso`,
        full: `${weekdayShort}, ${dateShort} (${abs} días de atraso)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    return {
      short: `En ${offsetDays} d · ${weekdayShort}`,
      full: `En ${offsetDays} días · ${weekdayLong}, ${dateLong}`,
      dayNumber: day,
      isToday: false,
      isOverdue: false,
    };
  }

  // English default
  if (offsetDays === 0) {
    return {
      short: `Today · ${weekdayShort}`,
      full: `Today · ${weekdayLong}, ${dateLong}`,
      dayNumber: day,
      isToday: true,
      isOverdue: false,
    };
  }
  if (offsetDays === 1) {
    return {
      short: `Tomorrow · ${weekdayShort}`,
      full: `Tomorrow · ${weekdayLong}, ${dateLong}`,
      dayNumber: day,
      isToday: false,
      isOverdue: false,
    };
  }
  if (offsetDays === -1) {
    return {
      short: 'Yesterday · 1d overdue',
      full: `Yesterday · ${weekdayShort}, ${dateShort} (1 day overdue)`,
      dayNumber: day,
      isToday: false,
      isOverdue: true,
    };
  }
  if (offsetDays < -1) {
    const abs = Math.abs(offsetDays);
    return {
      short: `${abs}d overdue`,
      full: `${weekdayShort}, ${dateShort} (${abs} days overdue)`,
      dayNumber: day,
      isToday: false,
      isOverdue: true,
    };
  }
  return {
    short: `In ${offsetDays} days · ${weekdayShort}`,
    full: `In ${offsetDays} days · ${weekdayLong}, ${dateLong}`,
    dayNumber: day,
    isToday: false,
    isOverdue: false,
  };
}

export function formatAbsoluteCalendarDate(
  offsetDays: number,
  lang: Language,
  baseDate: Date = new Date()
): string {
  const target = addDays(baseDate, offsetDays);
  return new Intl.DateTimeFormat(getIntlLocale(lang), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(target);
}

export function getCalendarMonthGrid(
  lang: Language,
  baseDate: Date = new Date()
): {
  monthTitle: string;
  weekdayHeaders: string[];
  cells: Array<{ day: number | null; isToday: boolean; offsetFromToday: number | null }>;
} {
  const locale = getIntlLocale(lang);
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const todayDate = baseDate.getDate();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthTitle = capitalize(
    new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
      new Date(year, month, 1)
    )
  );

  // Build Sun..Sat headers matching grid cell offsets via Intl.DateTimeFormat
  // Reference Sunday: 2024-01-07
  const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const weekdayHeaders = Array.from({ length: 7 }, (_, i) =>
    capitalize(weekdayFmt.format(new Date(2024, 0, 7 + i)).replace(/\.$/, ''))
  );

  const cells: Array<{ day: number | null; isToday: boolean; offsetFromToday: number | null }> = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: null, isToday: false, offsetFromToday: null });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isToday: d === todayDate,
      offsetFromToday: d - todayDate,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, isToday: false, offsetFromToday: null });
  }

  return { monthTitle, weekdayHeaders, cells };
}

export function formatCurrentClockTime(lang: Language): string {
  const locale = getIntlLocale(lang);
  const use12h = lang === 'ar' || lang === 'en';
  return new Intl.DateTimeFormat(locale, {
    hour: use12h ? 'numeric' : '2-digit',
    minute: '2-digit',
    hour12: use12h,
  }).format(new Date());
}
