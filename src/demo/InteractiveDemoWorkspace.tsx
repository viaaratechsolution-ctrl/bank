import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { TAB_ICONS } from '../utils/icons';
import { useMotionProfile } from '../utils/motion';
import { DemoToastData, DeviceFrame } from './DeviceFrame';
import { IndustryConfig } from './demoTypes';
import {
  ALL_ZEKY_STEPS,
  SCREEN_DURATION_MS,
  TOTAL_DURATION_MS,
  ZEKY_CHAPTERS,
  ZEKY_TRY_CHIPS,
  findStepByScreen,
  getChapterByCard,
} from './app/chapters';
import { ZekyStoreProvider, useZekyStore } from './app/store';
import { ZekyPhoneApp } from './app/ZekyPhoneApp';
import { ZekyScreenKey } from './app/types';
import { TourControlsBar } from './tour/TourControlsBar';
import { BanksCursorOverlay } from './tour/BanksCursorOverlay';
import { useBanksVirtualTour } from './tour/useBanksVirtualTour';
import { AfterJumpBehavior, TourSpeed, TourUrlOptions } from './tour/tourTypes';
import { formatTwoDigitsLocale, parseTourUrlOptions } from './tour/tourUrlParams';

const CARD_NAV_LABELS = {
  ar: {
    prevStep: 'الخطوة السابقة',
    nextStep: 'الخطوة التالية',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    replayStep: 'إعادة هذه الخطوة',
    demoData: 'بيانات تجريبية',
  },
  en: {
    prevStep: 'Previous step',
    nextStep: 'Next step',
    play: 'Play',
    pause: 'Pause',
    replayStep: 'Replay this step',
    demoData: 'Demo data',
  },
  fr: {
    prevStep: 'Étape précédente',
    nextStep: 'Étape suivante',
    play: 'Lire',
    pause: 'Pause',
    replayStep: 'Rejouer cette étape',
    demoData: 'Données de démo',
  },
  es: {
    prevStep: 'Paso anterior',
    nextStep: 'Paso siguiente',
    play: 'Reproducir',
    pause: 'Pausar',
    replayStep: 'Repetir este paso',
    demoData: 'Datos de prueba',
  },
} as const;

interface InteractiveDemoWorkspaceProps {
  industry: IndustryConfig;
  tourUrlOptions?: TourUrlOptions;
}

const WorkspaceInner: React.FC<{
  industry: IndustryConfig;
  urlOptions: TourUrlOptions;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  isMuted: boolean;
  volume: number;
  onToggleMute: () => void;
  onVolumeChange: (next: number) => void;
  pauseFromUserTap: () => void;
}> = ({
  industry,
  urlOptions,
  isPlaying,
  setIsPlaying,
  isMuted,
  volume,
  onToggleMute,
  onVolumeChange,
  pauseFromUserTap,
}) => {
  const { lang, isRtl, t, pickText } = useLanguage();
  const { isLiteMode, prefersReducedMotion } = useMotionProfile();
  const minimalMotion = isLiteMode || prefersReducedMotion;
  const cardCopy = CARD_NAV_LABELS[lang] || CARD_NAV_LABELS.en;
  const phoneContainerRef = useRef<HTMLDivElement | null>(null);

  const [speed, setSpeed] = useState<TourSpeed>(() => urlOptions.speed ?? 1);
  const [isLoopEnabled, setIsLoopEnabled] = useState<boolean>(() => urlOptions.loop);
  const [afterJumpBehavior, setAfterJumpBehavior] = useState<AfterJumpBehavior>('pause');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [toast, setToast] = useState<DemoToastData | null>(null);
  const [guidedProgress, setGuidedProgress] = useState<Record<string, boolean>>({});

  const toastTimerRef = useRef<number | null>(null);
  const lastStepIndexRef = useRef<number>(0);
  const elapsedMsRef = useRef<number>(0);
  elapsedMsRef.current = elapsedMs;

  const { currentScreenKey, nav, resetDemo } = useZekyStore();
  const { jumpToKey } = nav;
  const isBanks = industry.slug === 'banks';
  const audioLang: 'ar' | 'en' = lang === 'ar' ? 'ar' : 'en';

  const banksTour = useBanksVirtualTour({
    enabled: isBanks,
    audioLang,
    phoneContainerRef,
    isPlaying,
    setIsPlaying,
    speed,
    isMuted,
    volume,
    isLoopEnabled,
    jumpToKey,
    resetDemo,
    onElapsedChange: setElapsedMs,
  });

  const effectiveTotalDurationMs = isBanks ? banksTour.totalDurationMs : TOTAL_DURATION_MS;

  const handlePhoneUserInteract = useCallback(() => {
    if (isBanks) {
      banksTour.unlockAudio();
      banksTour.stopImmediately();
    }
    pauseFromUserTap();
  }, [banksTour, isBanks, pauseFromUserTap]);

  const handleToggleMute = useCallback(() => {
    if (isBanks) banksTour.unlockAudio();
    onToggleMute();
  }, [banksTour, isBanks, onToggleMute]);

  const handleVolumeChange = useCallback(
    (next: number) => {
      if (isBanks) banksTour.unlockAudio();
      onVolumeChange(next);
    },
    [banksTour, isBanks, onVolumeChange]
  );

  const activeStep = useMemo(
    () => findStepByScreen(currentScreenKey),
    [currentScreenKey]
  );
  const activeCard = activeStep.card;

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const goToGlobalIndex = useCallback(
    (idx: number, opts?: { keepPlaying?: boolean; fromAutoplay?: boolean }) => {
      const clamped =
        ((idx % ALL_ZEKY_STEPS.length) + ALL_ZEKY_STEPS.length) % ALL_ZEKY_STEPS.length;
      const target = ALL_ZEKY_STEPS[clamped];
      lastStepIndexRef.current = clamped;
      if (isBanks) {
        banksTour.unlockAudio();
        banksTour.setActiveChapterHint(target.card, { resetFraction: true });
        if (!opts?.fromAutoplay) {
          banksTour.stopImmediately({ resetFraction: true });
        }
      } else {
        setElapsedMs(clamped * SCREEN_DURATION_MS);
      }
      jumpToKey(target.screen);

      if (!opts?.fromAutoplay) {
        if (opts?.keepPlaying !== undefined) {
          setIsPlaying(opts.keepPlaying);
        } else {
          setIsPlaying(afterJumpBehavior === 'play');
        }
      }
    },
    [afterJumpBehavior, banksTour, isBanks, jumpToKey, setIsPlaying]
  );

  const jumpToChapter = useCallback(
    (cardNum: number) => {
      if (isBanks) {
        banksTour.selectChapter(cardNum, afterJumpBehavior === 'play');
        return;
      }
      const chapter = getChapterByCard(cardNum);
      const targetStep = findStepByScreen(chapter.startScreen);
      goToGlobalIndex(targetStep.globalIndex);
    },
    [afterJumpBehavior, banksTour, goToGlobalIndex, isBanks]
  );

  const jumpFromChip = useCallback(
    (chipId: string, target: ZekyScreenKey) => {
      const targetStep = findStepByScreen(target);
      lastStepIndexRef.current = targetStep.globalIndex;
      if (isBanks) {
        banksTour.unlockAudio();
        banksTour.stopImmediately({ resetFraction: true });
        banksTour.setActiveChapterHint(targetStep.card, { resetFraction: true });
      }
      setElapsedMs(targetStep.globalIndex * SCREEN_DURATION_MS);
      setIsPlaying(false);
      jumpToKey(target);
      setGuidedProgress((prev) => ({ ...prev, [chipId]: true }));
    },
    [banksTour, isBanks, jumpToKey, setIsPlaying]
  );

  const handlePrevStep = useCallback(() => {
    if (isBanks) {
      const prevCard = ((activeCard - 2 + ZEKY_CHAPTERS.length) % ZEKY_CHAPTERS.length) + 1;
      banksTour.selectChapter(prevCard, afterJumpBehavior === 'play');
      return;
    }
    goToGlobalIndex(activeStep.globalIndex - 1);
  }, [activeCard, activeStep.globalIndex, afterJumpBehavior, banksTour, goToGlobalIndex, isBanks]);

  const handleNextStep = useCallback(() => {
    if (isBanks) {
      const nextCard = (activeCard % ZEKY_CHAPTERS.length) + 1;
      banksTour.selectChapter(nextCard, afterJumpBehavior === 'play');
      return;
    }
    goToGlobalIndex(activeStep.globalIndex + 1);
  }, [activeCard, activeStep.globalIndex, afterJumpBehavior, banksTour, goToGlobalIndex, isBanks]);

  const handleReplayStep = useCallback(() => {
    if (isBanks) {
      banksTour.replayChapter(activeCard);
      return;
    }
    const idx = activeStep.globalIndex;
    setElapsedMs(idx * SCREEN_DURATION_MS);
    jumpToKey(activeStep.screen);
  }, [activeCard, activeStep.globalIndex, activeStep.screen, banksTour, isBanks, jumpToKey]);

  const handlePlayOrPause = useCallback(() => {
    if (!isPlaying) {
      if (isBanks) {
        banksTour.unlockAudio();
      }
      if (elapsedMs >= effectiveTotalDurationMs - 50) {
        lastStepIndexRef.current = 0;
        setElapsedMs(0);
        if (isBanks) {
          resetDemo();
          banksTour.setActiveChapterHint(1, { resetFraction: true });
        } else {
          jumpToKey(ALL_ZEKY_STEPS[0].screen);
        }
      } else if (isBanks) {
        banksTour.setActiveChapterHint(activeCard);
      }
      setIsPlaying(true);
    } else {
      if (isBanks) {
        banksTour.stopImmediately();
      }
      setIsPlaying(false);
    }
  }, [activeCard, banksTour, effectiveTotalDurationMs, elapsedMs, isBanks, isPlaying, jumpToKey, resetDemo, setIsPlaying]);

  const handleResetDemo = useCallback(() => {
    if (isBanks) {
      banksTour.stopImmediately({ resetFraction: true });
      banksTour.setActiveChapterHint(1, { resetFraction: true });
    }
    resetDemo();
    lastStepIndexRef.current = 0;
    setElapsedMs(0);
    setIsPlaying(false);
    setGuidedProgress({});
    showToast(t.demo.toasts.demoReset);
  }, [banksTour, isBanks, resetDemo, setIsPlaying, showToast, t.demo.toasts.demoReset]);

  // Keep timeline aligned when user navigates manually inside the phone
  useEffect(() => {
    if (isPlaying) return;
    if (lastStepIndexRef.current !== activeStep.globalIndex) {
      lastStepIndexRef.current = activeStep.globalIndex;
      if (isBanks) {
        banksTour.setActiveChapterHint(activeStep.card);
      } else {
        setElapsedMs(activeStep.globalIndex * SCREEN_DURATION_MS);
      }
    }
  }, [activeStep.card, activeStep.globalIndex, banksTour, isBanks, isPlaying]);

  // Initial URL param jump (?chapter= / ?step=)
  const hasAppliedUrlJumpRef = useRef(false);
  useEffect(() => {
    if (hasAppliedUrlJumpRef.current) return;
    hasAppliedUrlJumpRef.current = true;
    if (urlOptions.step) {
      const chapter = getChapterByCard(urlOptions.step.card);
      const clampedAction = Math.max(
        0,
        Math.min(chapter.sequence.length - 1, urlOptions.step.action - 1)
      );
      const target = findStepByScreen(chapter.sequence[clampedAction]);
      lastStepIndexRef.current = target.globalIndex;
      setElapsedMs(target.globalIndex * SCREEN_DURATION_MS);
      jumpToKey(target.screen);
    } else if (urlOptions.chapter) {
      const chapter = getChapterByCard(urlOptions.chapter);
      const target = findStepByScreen(chapter.startScreen);
      lastStepIndexRef.current = target.globalIndex;
      setElapsedMs(target.globalIndex * SCREEN_DURATION_MS);
      jumpToKey(target.screen);
    }
  }, [jumpToKey, urlOptions.chapter, urlOptions.step]);

  // Reset player state when industry changes (store auto-reloads pack & returns to today)
  const prevSlugRef = useRef(industry.slug);
  useEffect(() => {
    if (prevSlugRef.current === industry.slug) return;
    prevSlugRef.current = industry.slug;
    banksTour.stopImmediately({ resetFraction: true });
    banksTour.setActiveChapterHint(1, { resetFraction: true });
    lastStepIndexRef.current = 0;
    setElapsedMs(0);
    setIsPlaying(urlOptions.autoplay);
    setGuidedProgress({});
    setToast(null);
  }, [banksTour, industry.slug, setIsPlaying, urlOptions.autoplay]);

  // Timed autoplay engine for non-Banks demos (Banks uses useBanksVirtualTour)
  useEffect(() => {
    if (!isPlaying || isBanks) return;
    let lastTick = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = Math.min(250, now - lastTick) * speed;
      lastTick = now;

      const next = elapsedMsRef.current + delta;
      if (next >= TOTAL_DURATION_MS) {
        if (isLoopEnabled) {
          lastStepIndexRef.current = 0;
          elapsedMsRef.current = 0;
          setElapsedMs(0);
          jumpToKey(ALL_ZEKY_STEPS[0].screen);
          return;
        }
        elapsedMsRef.current = TOTAL_DURATION_MS;
        setElapsedMs(TOTAL_DURATION_MS);
        setIsPlaying(false);
        return;
      }

      const nextIdx = Math.min(
        ALL_ZEKY_STEPS.length - 1,
        Math.floor(next / SCREEN_DURATION_MS)
      );
      elapsedMsRef.current = next;
      setElapsedMs(next);
      if (nextIdx !== lastStepIndexRef.current) {
        lastStepIndexRef.current = nextIdx;
        jumpToKey(ALL_ZEKY_STEPS[nextIdx].screen);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [isBanks, isLoopEnabled, isPlaying, jumpToKey, setIsPlaying, speed]);

  // Keyboard shortcuts matching TourControlsBar popover
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
        if (tag === 'BUTTON' && (e.code === 'Space' || e.key === ' ')) return;
      }
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        handlePlayOrPause();
      } else if (e.code === 'KeyR' || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleReplayStep();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const isLeft = e.key === 'ArrowLeft';
        const goNext = isRtl ? isLeft : !isLeft;
        if (e.shiftKey) {
          const nextCard = goNext
            ? (activeCard % ZEKY_CHAPTERS.length) + 1
            : ((activeCard - 2 + ZEKY_CHAPTERS.length) % ZEKY_CHAPTERS.length) + 1;
          jumpToChapter(nextCard);
        } else {
          if (goNext) handleNextStep();
          else handlePrevStep();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCard, handleNextStep, handlePlayOrPause, handlePrevStep, handleReplayStep, isRtl, jumpToChapter]);

  const renderChapterCard = (
    chapter: (typeof ZEKY_CHAPTERS)[number],
    mobileSingleView: boolean
  ) => {
    const Icon = TAB_ICONS[chapter.icon];
    const cardNum = chapter.card;
    const isCardActive = activeCard === cardNum;
    const totalChapterSteps = chapter.sequence.length;
    const currentActionInCard = isCardActive ? activeStep.action : 1;

    return (
      <div
        key={`${mobileSingleView ? 'mobile' : 'desk'}-${chapter.id}`}
        role={mobileSingleView ? 'region' : 'tab'}
        tabIndex={0}
        aria-selected={mobileSingleView ? undefined : isCardActive}
        data-tour-card={cardNum}
        onClick={() => {
          if (!isCardActive) jumpToChapter(cardNum);
        }}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === 'Enter' && !isCardActive) {
            e.preventDefault();
            jumpToChapter(cardNum);
          }
        }}
        className={`relative w-full text-start rounded-[var(--radius-lg)] border p-4 transition-colors duration-200 ${
          isCardActive
            ? 'bg-card border-[var(--border-accent)] shadow-[var(--shadow-card)] cursor-default'
            : 'bg-card/45 border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] cursor-pointer'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`size-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 border ${
              isCardActive
                ? 'bg-primary text-primary-foreground border-transparent'
                : 'bg-[var(--surface-hover)] border-[var(--border)] text-primary'
            }`}
          >
            <Icon className="size-5 stroke-[1.75]" />
          </span>

          <div className="min-w-0 flex-1 flex items-center gap-2">
            <span className="shrink-0 text-[13px] font-bold tabular-nums text-primary">
              {formatTwoDigitsLocale(cardNum, lang)}
            </span>
            <span className="min-w-0 flex-1 text-[15px] font-bold text-foreground leading-snug truncate">
              {pickText(chapter.title)}
            </span>
          </div>

          {isCardActive && (
            <span className="ms-auto shrink-0 flex items-center justify-center ps-1">
              <span
                className={`size-2 rounded-full ${
                  isPlaying ? 'bg-primary tour-live-dot' : 'bg-amber-500'
                }`}
              />
            </span>
          )}
        </div>

        {!isCardActive ? (
          <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground line-clamp-2">
            {pickText(chapter.description)}
          </p>
        ) : (
          <div className="pt-3 space-y-3">
            <p className="text-[14px] leading-relaxed font-medium text-foreground min-h-[3.5rem]">
              {pickText(chapter.description)}
            </p>

            {!urlOptions.recording && (
              <div
                data-tour-card-controls="true"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-between gap-2 pt-0.5"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={cardCopy.replayStep}
                    onClick={handleReplayStep}
                    className="size-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <RotateCcw className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={cardCopy.prevStep}
                    onClick={handlePrevStep}
                    className="size-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label={isPlaying ? cardCopy.pause : cardCopy.play}
                    onClick={handlePlayOrPause}
                    className="h-10 min-w-[46px] px-3 rounded-[var(--radius-sm)] bg-primary text-primary-foreground flex items-center justify-center cursor-pointer"
                  >
                    {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 fill-current" />}
                  </button>
                  <button
                    type="button"
                    aria-label={cardCopy.nextStep}
                    onClick={handleNextStep}
                    className="size-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
                  </button>
                </div>
                <bdi
                  dir="ltr"
                  className="shrink-0 font-mono tabular-nums text-[13px] font-semibold text-muted-foreground"
                >
                  {currentActionInCard} / {totalChapterSteps}
                </bdi>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const activeChapter = getChapterByCard(activeCard);
  const otherChapters = ZEKY_CHAPTERS.filter((ch) => ch.card !== activeCard);

  return (
    <MotionConfig reducedMotion={isLiteMode ? 'always' : 'user'}>
      {/* Guided "Try it yourself" Bar */}
      {!urlOptions.recording && (
        <div
          className="hero-enter viaara-card mx-auto mt-8 max-w-4xl px-4 py-3.5 sm:px-5"
          style={{ animationDelay: isLiteMode ? '0ms' : '180ms' }}
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span
              className={`text-[13px] font-semibold text-primary shrink-0 ${
                lang === 'en' ? 'uppercase tracking-wider' : ''
              }`}
            >
              {t.industryPage.tryItYourself}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {ZEKY_TRY_CHIPS.map((chip, idx) => {
                const isDone = Boolean(guidedProgress[chip.id]);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => jumpFromChip(chip.id, chip.target)}
                    className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3.5 py-2 text-[13px] font-medium text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
                  >
                    <span
                      style={
                        !isDone && !minimalMotion
                          ? { animationDelay: `${550 + idx * 240}ms` }
                          : undefined
                      }
                      className={`size-5 rounded-full text-[13px] font-bold flex items-center justify-center shrink-0 tabular-nums transition-colors duration-150 ${
                        isDone
                          ? 'bg-primary text-primary-foreground'
                          : `${minimalMotion ? '' : 'badge-pulse-once '}bg-[var(--step-dot-bg)] text-[var(--step-dot-fg)]`
                      }`}
                    >
                      {isDone ? <Check className="size-3.5 stroke-[2.5] check-pop" /> : idx + 1}
                    </span>
                    <span>{pickText(chip.label)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Split Layout (identical for all 10 industries) */}
      <div className={urlOptions.recording ? 'mt-2 min-w-0' : 'mt-8 min-w-0'}>
        <div
          className={
            urlOptions.verticalLayout
              ? 'mx-auto w-full max-w-[1200px] flex flex-col items-center gap-6'
              : 'mx-auto w-full max-w-[1200px] flex flex-col items-center gap-6 md:grid md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] md:items-start md:gap-6 lg:gap-12 xl:gap-16'
          }
        >
          {/* Phone Column */}
          <div
            className={`hero-enter w-full min-w-0 flex flex-col items-center gap-3 ${
              urlOptions.verticalLayout
                ? 'order-1'
                : 'order-1 md:order-2 md:sticky md:top-6'
            }`}
            style={{ animationDelay: isLiteMode ? '0ms' : '460ms' }}
          >
            <DeviceFrame
              hideStatusBar
              hideHomeIndicator
              forceLtr
              onSwipeNext={handleNextStep}
              onSwipePrev={handlePrevStep}
              isFocusMode={isFullscreen}
              toast={toast}
              overlay={isBanks ? <BanksCursorOverlay state={banksTour.cursorState} /> : undefined}
              phoneContainerRef={phoneContainerRef}
              onUserInteract={handlePhoneUserInteract}
            >
              <ZekyPhoneApp />
            </DeviceFrame>

            {!urlOptions.recording && !urlOptions.clean && (
              <TourControlsBar
                speed={speed}
                isMuted={isBanks ? isMuted : true}
                volume={isBanks ? volume : 0}
                isLoopEnabled={isLoopEnabled}
                afterJumpBehavior={afterJumpBehavior}
                activeCard={activeCard}
                elapsedMs={elapsedMs}
                totalDurationMs={effectiveTotalDurationMs}
                isExpandedPhone={isFullscreen}
                isAudioMode={isBanks}
                onSpeedChange={setSpeed}
                onToggleMute={handleToggleMute}
                onVolumeChange={handleVolumeChange}
                onToggleLoop={() => setIsLoopEnabled((v) => !v)}
                onAfterJumpBehaviorChange={setAfterJumpBehavior}
              />
            )}

            {!urlOptions.recording && (
              <>
                <div className="grid grid-cols-2 gap-2.5 w-full max-w-[408px]">
                  <button
                    type="button"
                    onClick={() => setIsFullscreen((v) => !v)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
                  >
                    {isFullscreen ? (
                      <>
                        <Minimize2 className="size-4 shrink-0" />
                        <span className="truncate">{t.industryPage.compactPhone}</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="size-4 shrink-0" />
                        <span className="truncate">{t.industryPage.expandPhone}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:border-[var(--border-hover)] transition-colors duration-150 cursor-pointer"
                  >
                    <RotateCcw className="size-4 shrink-0" />
                    <span className="truncate">{t.industryPage.resetDemo}</span>
                  </button>
                </div>

                <p className="text-[11px] font-medium text-muted-foreground">
                  {cardCopy.demoData}
                </p>
              </>
            )}
          </div>

          {/* 7 Step Cards Column */}
          <div
            className={`w-full min-w-0 text-start ${
              urlOptions.verticalLayout ? 'order-2 max-w-[540px]' : 'order-2 md:order-1'
            }`}
          >
            <div
              role="tablist"
              aria-label={t.industryPage.sevenScreensAria}
              className="hidden md:flex md:flex-col gap-3"
            >
              {ZEKY_CHAPTERS.map((chapter) => renderChapterCard(chapter, false))}
            </div>

            <div className="w-full max-w-full min-w-0 flex flex-col gap-3 md:hidden">
              {renderChapterCard(activeChapter, true)}
              <div className="w-full flex items-center gap-2 overflow-x-auto touch-scroll-x no-scrollbar pb-1">
                {otherChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.card)}
                    className="shrink-0 min-h-[40px] inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3 py-2 text-[13px] font-semibold text-foreground cursor-pointer"
                  >
                    <span className="text-[12px] font-bold tabular-nums text-primary">
                      {formatTwoDigitsLocale(ch.card, lang)}
                    </span>
                    <span className="whitespace-nowrap">{pickText(ch.title)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export const InteractiveDemoWorkspace: React.FC<InteractiveDemoWorkspaceProps> = React.memo(
  ({ industry, tourUrlOptions }) => {
    const { lang } = useLanguage();
    const urlOptions = useMemo(
      () => tourUrlOptions ?? parseTourUrlOptions(),
      [tourUrlOptions]
    );
    const [isPlaying, setIsPlaying] = useState<boolean>(() => urlOptions.autoplay);
    const [isMuted, setIsMuted] = useState<boolean>(() => !urlOptions.voice);
    const [volume, setVolume] = useState<number>(1);

    useEffect(() => {
      try {
        window.sessionStorage.removeItem('banks_audio_muted');
        window.sessionStorage.removeItem('banks_audio_volume');
      } catch {
        // ignore storage limits
      }
    }, []);

    const handleToggleMute = useCallback(() => {
      setIsMuted((prev) => !prev);
    }, []);

    const handleVolumeChange = useCallback((next: number) => {
      const clamped = Math.max(0, Math.min(1, next));
      setVolume(clamped);
      setIsMuted(clamped <= 0.01);
    }, []);

    const pauseFromUserTap = useCallback(() => {
      setIsPlaying(false);
    }, []);

    const isBanks = industry.slug === 'banks';
    return (
      <ZekyStoreProvider
        packId={industry.slug}
        locale={lang === 'ar' ? 'ar' : 'en'}
        onUserInteract={isBanks ? undefined : pauseFromUserTap}
      >
        <WorkspaceInner
          industry={industry}
          urlOptions={urlOptions}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          isMuted={isMuted}
          volume={volume}
          onToggleMute={handleToggleMute}
          onVolumeChange={handleVolumeChange}
          pauseFromUserTap={pauseFromUserTap}
        />
      </ZekyStoreProvider>
    );
  }
);

export default InteractiveDemoWorkspace;
