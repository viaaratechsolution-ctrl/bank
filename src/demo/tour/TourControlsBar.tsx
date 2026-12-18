import React, { useEffect, useRef, useState } from 'react';
import {
  Repeat,
  Settings2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  formatDurationClock,
  formatSpeedLocale,
  formatTwoDigitsLocale,
} from './tourUrlParams';
import { AfterJumpBehavior, TourSpeed } from './tourTypes';

interface TourControlsBarProps {
  speed: TourSpeed;
  isMuted: boolean;
  volume: number;
  isLoopEnabled: boolean;
  afterJumpBehavior: AfterJumpBehavior;
  activeCard: number;
  elapsedMs: number;
  totalDurationMs: number;
  isExpandedPhone?: boolean;
  isAudioMode?: boolean;
  onSpeedChange: (speed: TourSpeed) => void;
  onToggleMute: () => void;
  onVolumeChange: (volume: number) => void;
  onToggleLoop: () => void;
  onAfterJumpBehaviorChange: (behavior: AfterJumpBehavior) => void;
}

const LABELS = {
  ar: {
    chapter: 'القسم',
    speedAria: 'سرعة التشغيل',
    mute: 'كتم الصوت',
    unmute: 'تشغيل الصوت',
    volume: 'مستوى الصوت',
    loopOn: 'إيقاف التكرار',
    loopOff: 'تفعيل التكرار',
    loopLabel: 'التكرار',
    settingsAria: 'إعدادات الجولة',
    afterJumpTitle: 'بعد الانتقال إلى خطوة',
    afterJumpPlay: 'متابعة التشغيل',
    afterJumpPause: 'إيقاف مؤقت',
    kbdTitle: 'اختصارات لوحة المفاتيح',
    kbdStep: 'الخطوة السابقة / التالية',
    kbdChapter: 'القسم السابق / التالي',
    kbdPlayPause: 'تشغيل / إيقاف مؤقت',
    kbdReplay: 'إعادة هذه الخطوة',
  },
  en: {
    chapter: 'Ch',
    speedAria: 'Playback speed',
    mute: 'Mute',
    unmute: 'Unmute',
    volume: 'Volume',
    loopOn: 'Disable loop',
    loopOff: 'Enable loop',
    loopLabel: 'Loop',
    settingsAria: 'Tour settings',
    afterJumpTitle: 'After jumping to a step',
    afterJumpPlay: 'Keep playing',
    afterJumpPause: 'Pause',
    kbdTitle: 'Keyboard shortcuts',
    kbdStep: 'Previous / next step',
    kbdChapter: 'Previous / next chapter',
    kbdPlayPause: 'Play / pause',
    kbdReplay: 'Replay step',
  },
  fr: {
    chapter: 'Ch.',
    speedAria: 'Vitesse de lecture',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    volume: 'Volume',
    loopOn: 'Désactiver la boucle',
    loopOff: 'Activer la boucle',
    loopLabel: 'Boucle',
    settingsAria: 'Paramètres de la visite',
    afterJumpTitle: 'Après un saut d’étape',
    afterJumpPlay: 'Continuer',
    afterJumpPause: 'Pause',
    kbdTitle: 'Raccourcis clavier',
    kbdStep: 'Étape préc. / suiv.',
    kbdChapter: 'Chapitre préc. / suiv.',
    kbdPlayPause: 'Lire / pause',
    kbdReplay: 'Rejouer l’étape',
  },
  es: {
    chapter: 'Cap.',
    speedAria: 'Velocidad de reproducción',
    mute: 'Silenciar',
    unmute: 'Activar sonido',
    volume: 'Volumen',
    loopOn: 'Desactivar bucle',
    loopOff: 'Activar bucle',
    loopLabel: 'Bucle',
    settingsAria: 'Ajustes del recorrido',
    afterJumpTitle: 'Al saltar a un paso',
    afterJumpPlay: 'Seguir reproduciendo',
    afterJumpPause: 'Pausar',
    kbdTitle: 'Atajos de teclado',
    kbdStep: 'Paso ant. / sig.',
    kbdChapter: 'Capítulo ant. / sig.',
    kbdPlayPause: 'Reproducir / pausar',
    kbdReplay: 'Repetir paso',
  },
} as const;

const SPEED_OPTIONS: TourSpeed[] = [0.5, 0.75, 1, 1.5, 2];

export const TourControlsBar: React.FC<TourControlsBarProps> = React.memo(
  ({
    speed,
    isMuted,
    volume,
    isLoopEnabled,
    afterJumpBehavior,
    activeCard,
    elapsedMs,
    totalDurationMs,
    isExpandedPhone = false,
    isAudioMode = true,
    onSpeedChange,
    onToggleMute,
    onVolumeChange,
    onToggleLoop,
    onAfterJumpBehaviorChange,
  }) => {
    const { lang, isRtl } = useLanguage();
    const copy = LABELS[lang] || LABELS.en;
    const effectivelyMuted = isMuted || volume <= 0.01;
    const barRef = useRef<HTMLDivElement | null>(null);
    const [openMenu, setOpenMenu] = useState<'speed' | 'settings' | null>(null);

    useEffect(() => {
      if (!openMenu) return;
      const handlePointerDown = (e: PointerEvent) => {
        if (barRef.current && !barRef.current.contains(e.target as Node)) {
          setOpenMenu(null);
        }
      };
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setOpenMenu(null);
        }
      };
      document.addEventListener('pointerdown', handlePointerDown);
      window.addEventListener('keydown', handleEscape);
      return () => {
        document.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('keydown', handleEscape);
      };
    }, [openMenu]);

    const arrowPair = isRtl ? '→ / ←' : '← / →';

    return (
      <div
        ref={barRef}
        className={`viaara-card relative w-full ${
          isExpandedPhone ? 'max-w-[408px]' : 'max-w-[380px]'
        } px-2.5 sm:px-3 py-2 flex items-center justify-between gap-1.5`}
      >
        {/* Start Cluster: Chapter Badge + Simplified Time Clock */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="shrink-0 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--accent-soft)] border border-[var(--border-accent)] px-2 py-0.5 text-[11px] font-bold text-primary tabular-nums">
            {copy.chapter} {formatTwoDigitsLocale(activeCard, lang)}
          </span>

          <bdi
            dir="ltr"
            className="shrink-0 whitespace-nowrap font-mono tabular-nums text-[11px] sm:text-[12px] font-medium text-muted-foreground"
          >
            {formatDurationClock(elapsedMs, lang)} / {formatDurationClock(totalDurationMs, lang)}
          </bdi>
        </div>

        {/* End Cluster: Speed Popover + Mute & Volume + Loop + Settings Popover */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Speed Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'speed' ? null : 'speed'))}
              aria-label={copy.speedAria}
              aria-expanded={openMenu === 'speed'}
              aria-haspopup="menu"
              title={copy.speedAria}
              className={`h-8 sm:h-9 px-2 rounded-[var(--radius-sm)] border text-[11px] font-bold tabular-nums transition cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[var(--ring)] ${
                openMenu === 'speed'
                  ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                  : 'bg-[var(--background)] border-[var(--border)] text-foreground hover:border-[var(--border-hover)]'
              }`}
            >
              <bdi dir="ltr">{formatSpeedLocale(speed, lang)}</bdi>
            </button>

            {openMenu === 'speed' && (
              <div
                role="menu"
                aria-label={copy.speedAria}
                className="viaara-card absolute bottom-full end-0 z-50 mb-2 min-w-[84px] p-1 space-y-0.5 shadow-[var(--shadow-card-hover)]"
              >
                {SPEED_OPTIONS.map((sp) => {
                  const active = speed === sp;
                  return (
                    <button
                      key={sp}
                      type="button"
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => {
                        onSpeedChange(sp);
                        setOpenMenu(null);
                      }}
                      className={`w-full min-h-[34px] rounded-[var(--radius-sm)] px-2.5 py-1 text-[12px] font-bold tabular-nums text-center transition cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-soft)] text-primary'
                          : 'text-foreground hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      <bdi dir="ltr">{formatSpeedLocale(sp, lang)}</bdi>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mute Toggle + Volume Slider (hidden in timed-only mode) */}
          {isAudioMode && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={effectivelyMuted ? copy.unmute : copy.mute}
                title={effectivelyMuted ? copy.unmute : copy.mute}
                className={`size-8 sm:size-9 rounded-[var(--radius-sm)] border flex items-center justify-center transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)] ${
                  effectivelyMuted
                    ? 'bg-[var(--background)] border-[var(--border)] text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)]'
                    : 'bg-[var(--background)] border-[var(--border)] text-foreground hover:border-[var(--border-hover)]'
                }`}
              >
                {effectivelyMuted ? (
                  <VolumeX className="size-3.5" />
                ) : (
                  <Volume2 className="size-3.5" />
                )}
              </button>

              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={effectivelyMuted ? 0 : Math.round(volume * 100)}
                onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                aria-label={copy.volume}
                className="w-10 sm:w-14 h-1.5 accent-[var(--primary)] cursor-pointer"
              />
            </div>
          )}

          {/* Loop Toggle */}
          <button
            type="button"
            onClick={onToggleLoop}
            aria-pressed={isLoopEnabled}
            aria-label={isLoopEnabled ? copy.loopOn : copy.loopOff}
            title={isLoopEnabled ? copy.loopOn : copy.loopOff}
            className={`size-8 sm:size-9 rounded-[var(--radius-sm)] border flex items-center justify-center transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)] ${
              isLoopEnabled
                ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                : 'bg-[var(--background)] border-[var(--border)] text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)]'
            }`}
          >
            <Repeat className="size-3.5" />
          </button>

          {/* Settings Popover (After-Jump Behavior + Keyboard Shortcuts) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'settings' ? null : 'settings'))}
              aria-label={copy.settingsAria}
              aria-expanded={openMenu === 'settings'}
              title={copy.settingsAria}
              className={`size-8 sm:size-9 rounded-[var(--radius-sm)] border flex items-center justify-center transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ring)] ${
                openMenu === 'settings'
                  ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                  : 'bg-[var(--background)] border-[var(--border)] text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)]'
              }`}
            >
              <Settings2 className="size-3.5" />
            </button>

            {openMenu === 'settings' && (
              <div
                role="dialog"
                aria-label={copy.settingsAria}
                className="viaara-card absolute bottom-full end-0 z-50 mb-2 w-[264px] max-w-[calc(100vw-2rem)] p-3 space-y-3 text-start shadow-[var(--shadow-card-hover)]"
              >
                <div className="space-y-1.5">
                  <p className="text-[12px] font-bold text-foreground">{copy.afterJumpTitle}</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAfterJumpBehaviorChange('play')}
                      aria-pressed={afterJumpBehavior === 'play'}
                      className={`min-h-[34px] rounded-[var(--radius-sm)] border px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                        afterJumpBehavior === 'play'
                          ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                          : 'bg-[var(--background)] border-[var(--border)] text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {copy.afterJumpPlay}
                    </button>
                    <button
                      type="button"
                      onClick={() => onAfterJumpBehaviorChange('pause')}
                      aria-pressed={afterJumpBehavior === 'pause'}
                      className={`min-h-[34px] rounded-[var(--radius-sm)] border px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                        afterJumpBehavior === 'pause'
                          ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                          : 'bg-[var(--background)] border-[var(--border)] text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {copy.afterJumpPause}
                    </button>
                  </div>
                </div>

                <div className="hidden md:block pt-2.5 border-t border-[var(--border)] space-y-1.5">
                  <p className="text-[12px] font-bold text-foreground">{copy.kbdTitle}</p>
                  <div className="space-y-1 text-[11px] text-muted-foreground">
                    <div className="flex items-center justify-between gap-2">
                      <span>{copy.kbdStep}</span>
                      <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                        {arrowPair}
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>{copy.kbdChapter}</span>
                      <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                        Shift + {arrowPair}
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>{copy.kbdPlayPause}</span>
                      <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                        Space
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>{copy.kbdReplay}</span>
                      <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                        R
                      </kbd>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

export default TourControlsBar;


