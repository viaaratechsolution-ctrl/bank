import { TourSpeed, TourUrlOptions } from './tourTypes';

const ALLOWED_SPEEDS: TourSpeed[] = [0.75, 1, 1.5, 2, 4];

export function parseTourUrlOptions(search?: string): TourUrlOptions {
  const rawSearch =
    typeof search === 'string'
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  const params = new URLSearchParams(rawSearch);

  let chapter: number | null = null;
  const chapterRaw = params.get('chapter');
  if (chapterRaw) {
    const parsed = parseInt(chapterRaw, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 7) {
      chapter = parsed;
    }
  }

  let step: { card: number; action: number } | null = null;
  const stepRaw = params.get('step');
  if (stepRaw) {
    const match = stepRaw.trim().match(/^0?([1-7])\.(\d+)$/);
    if (match) {
      step = {
        card: parseInt(match[1], 10),
        action: parseInt(match[2], 10),
      };
    }
  }

  let speed: TourSpeed | null = null;
  const speedRaw = params.get('speed');
  if (speedRaw) {
    const num = parseFloat(speedRaw) as TourSpeed;
    if (ALLOWED_SPEEDS.includes(num)) {
      speed = num;
    }
  }

  const recording = params.get('recording') === '1' || params.get('recording') === 'true';
  const verticalLayout = params.get('layout') === 'vertical';
  const coverage = params.get('coverage') === '1' || params.get('coverage') === 'true';
  const autoplayParam = params.get('autoplay');
  const autoplay = autoplayParam !== '0' && autoplayParam !== 'false';

  if (coverage && speed === null) {
    speed = 4;
  }

  return {
    chapter,
    step,
    speed,
    recording,
    verticalLayout,
    coverage,
    autoplay,
  };
}

export function formatDurationClock(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
