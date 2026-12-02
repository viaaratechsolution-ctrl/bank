import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatNumberLocale } from '../../utils/dates';
import { formatDurationClock } from './tourUrlParams';
import { TourPlaybackStatus, TourSpeed } from './tourTypes';

interface TourControlsBarProps {
  status: TourPlaybackStatus;
  speed: TourSpeed;
  activeCard: number;
  cardActionIndex: number;
  cardStepCount: number;
  elapsedMs: number;
  totalDurationMs: number;
  onPlayPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onPrevChapter: () => void;
  onNextChapter: () => void;
  onSpeedChange: (speed: TourSpeed) => void;
}

const LABELS = {
  ar: {
    tourLabel: 'جولة تفاعلية حية',
    pausedByUser: 'توقفت الجولة لتصفحك الحر',
    resumeTour: 'متابعة الجولة',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    restart: 'إعادة الجولة',
    prevChapter: 'القسم السابق',
    nextChapter: 'القسم التالي',
    chapter: 'قسم',
  },
  en: {
    tourLabel: 'Live Guided Tour',
    pausedByUser: 'Paused while you explore',
    resumeTour: 'Resume tour',
    play: 'Play',
    pause: 'Pause',
    restart: 'Restart',
    prevChapter: 'Previous chapter',
    nextChapter: 'Next chapter',
    chapter: 'Ch',
  },
  fr: {
    tourLabel: 'Visite guidée en direct',
    pausedByUser: 'En pause pendant votre exploration',
    resumeTour: 'Reprendre la visite',
    play: 'Lire',
    pause: 'Pause',
    restart: 'Recommencer',
    prevChapter: 'Chapitre précédent',
    nextChapter: 'Chapitre suivant',
    chapter: 'Ch.',
  },
  es: {
    tourLabel: 'Recorrido guiado en vivo',
    pausedByUser: 'En pausa mientras exploras',
    resumeTour: 'Reanudar tour',
    play: 'Reproducir',
    pause: 'Pausar',
    restart: 'Reiniciar',
    prevChapter: 'Capítulo anterior',
    nextChapter: 'Siguiente capítulo',
    chapter: 'Cap.',
  },
} as const;

const SPEED_OPTIONS: TourSpeed[] = [0.75, 1, 1.5, 2];

export const TourControlsBar: React.FC<TourControlsBarProps> = React.memo(
  ({
    status,
    speed,
    activeCard,
    cardActionIndex,
    cardStepCount,
    elapsedMs,
    totalDurationMs,
    onPlayPause,
    onResume,
    onRestart,
    onPrevChapter,
    onNextChapter,
    onSpeedChange,
  }) => {
    const { lang, isRtl } = useLanguage();
    const copy = LABELS[lang] || LABELS.en;
    const isPlaying = status === 'playing';
    const isPausedByUser = status === 'paused-by-user';

    return (
      <div className="viaara-card w-full max-w-[368px] px-3.5 py-2.5 space-y-2">
        {/* Top Row: Live Status + Chapter & Clock */}
        <div className="flex items-center justify-between gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-foreground min-w-0 truncate">
            <span
              className={`size-2 rounded-full shrink-0 ${
                isPlaying
                  ? 'bg-primary tour-live-dot'
                  : isPausedByUser
                    ? 'bg-amber-500'
                    : 'bg-muted-foreground/60'
              }`}
              aria-hidden="true"
            />
            <span className="truncate">
              {isPausedByUser ? copy.pausedByUser : copy.tourLabel}
            </span>
          </span>

          <span className="shrink-0 font-mono tabular-nums text-[12px] text-muted-foreground">
            {copy.chapter} {formatNumberLocale(activeCard, lang).padStart(2, '0')} ·{' '}
            {formatNumberLocale(cardActionIndex, lang)}/{formatNumberLocale(cardStepCount, lang)} ·{' '}
            {formatDurationClock(elapsedMs)}/{formatDurationClock(totalDurationMs)}
          </span>
        </div>

        {/* Bottom Row: Transport + Speed Controls */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            {isPausedByUser ? (
              <button
                type="button"
                onClick={onResume}
                className="min-h-[36px] inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-primary text-primary-foreground px-3 py-1.5 text-[12px] font-bold cursor-pointer hover:opacity-95 transition"
              >
                <Play className="size-3.5 fill-current" />
                <span>{copy.resumeTour}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onPlayPause}
                aria-label={isPlaying ? copy.pause : copy.play}
                className="min-h-[36px] inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-primary text-primary-foreground px-2.5 py-1.5 text-[12px] font-bold cursor-pointer hover:opacity-95 transition"
              >
                {isPlaying ? (
                  <>
                    <Pause className="size-3.5" />
                    <span>{copy.pause}</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3.5 fill-current" />
                    <span>{copy.play}</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onPrevChapter}
              aria-label={copy.prevChapter}
              title={copy.prevChapter}
              className="size-9 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] cursor-pointer transition"
            >
              {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
            </button>

            <button
              type="button"
              onClick={onNextChapter}
              aria-label={copy.nextChapter}
              title={copy.nextChapter}
              className="size-9 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] cursor-pointer transition"
            >
              {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
            </button>

            <button
              type="button"
              onClick={onRestart}
              aria-label={copy.restart}
              title={copy.restart}
              className="size-9 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] cursor-pointer transition"
            >
              <RotateCcw className="size-3.5" />
            </button>
          </div>

          {/* Speed Pills */}
          <div className="flex items-center gap-1" role="group" aria-label="Tour Speed">
            {SPEED_OPTIONS.map((sp) => {
              const active = speed === sp;
              return (
                <button
                  key={sp}
                  type="button"
                  onClick={() => onSpeedChange(sp)}
                  className={`min-h-[32px] rounded-[var(--radius-sm)] px-2 py-1 text-[11px] font-bold tabular-nums border cursor-pointer transition ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                      : 'bg-transparent border-[var(--border)] text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {sp}x
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);

export default TourControlsBar;
