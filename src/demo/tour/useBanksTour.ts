import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Language } from '../../i18n/types';
import { DemoScreenId, LocalizedText } from '../demoTypes';
import { buildCoverageReport } from './tourCoverage';
import {
  TOUR_SCRIPT,
  chapterCues,
  estimateStepDurationMs,
  findNarrationForTourId,
  findStepIndexByCardAction,
  findStepIndexByChapter,
  getAudioChaptersMeta,
  getAudioNarrationLang,
  getStepCue,
  getTotalAudioDurationMs,
  getTotalTourDurationMs,
  getTourChaptersMeta,
} from './tourScript';
import {
  AfterJumpBehavior,
  AudioNarrationLang,
  TourPlaybackStatus,
  TourSpeed,
  TourStepConfig,
  TourUrlOptions,
} from './tourTypes';

interface UseBanksTourParams {
  enabled: boolean;
  urlOptions: TourUrlOptions;
  phoneRef: React.RefObject<HTMLDivElement | null>;
  lang: Language;
  currentScreen: DemoScreenId;
  onRestoreStepCheckpoint: (stepIndex: number) => void;
  onResetDemoSilent: () => void;
}

export interface TourCursorState {
  visible: boolean;
  x: number;
  y: number;
  isPressed: boolean;
  isHolding: boolean;
  rippleTick: number;
}

function setNativeInputValue(
  el: HTMLInputElement | HTMLTextAreaElement,
  value: string
) {
  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
  if (descriptor?.set) {
    descriptor.set.call(el, value);
  } else {
    el.value = value;
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function setNativeSelectValue(el: HTMLSelectElement, rawValue: string) {
  let targetValue = rawValue;
  if (rawValue.startsWith('__index:')) {
    const idx = parseInt(rawValue.slice('__index:'.length), 10);
    if (!Number.isNaN(idx) && el.options[idx]) {
      targetValue = el.options[idx].value;
    } else if (el.options[0]) {
      targetValue = el.options[0].value;
    }
  }
  const descriptor = Object.getOwnPropertyDescriptor(
    HTMLSelectElement.prototype,
    'value'
  );
  if (descriptor?.set) {
    descriptor.set.call(el, targetValue);
  } else {
    el.value = targetValue;
  }
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

function findTourElement(
  phoneEl: HTMLElement | null,
  tourId: string
): HTMLElement | null {
  if (!phoneEl || !tourId) return null;
  const escaped =
    typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
      ? CSS.escape(tourId)
      : tourId.replace(/"/g, '\\"');

  const direct = phoneEl.querySelector<HTMLElement>(`[data-tour-id="${escaped}"]`);
  if (direct) return direct;
  return phoneEl.querySelector<HTMLElement>(`[data-tour-alias="${escaped}"]`);
}

function findScrollableAncestor(
  el: HTMLElement,
  phoneEl: HTMLElement,
  preferredId?: string
): HTMLElement | null {
  if (preferredId) {
    const explicit = findTourElement(phoneEl, preferredId);
    if (explicit) return explicit;
  }
  let cur: HTMLElement | null = el.parentElement;
  while (cur && cur !== phoneEl) {
    const style = window.getComputedStyle(cur);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      cur.scrollHeight > cur.clientHeight + 4
    ) {
      return cur;
    }
    cur = cur.parentElement;
  }
  return null;
}

function pickLocalizedString(
  val: LocalizedText | string | undefined,
  lang: Language
): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.en || val.ar || '';
}

export function useBanksTour({
  enabled,
  urlOptions,
  phoneRef,
  lang,
  onRestoreStepCheckpoint,
  onResetDemoSilent,
}: UseBanksTourParams) {
  const initialSpeed: TourSpeed = urlOptions.speed ?? 1;
  const initialIndex = useMemo(() => {
    if (urlOptions.step) {
      return findStepIndexByCardAction(urlOptions.step.card, urlOptions.step.action);
    }
    if (urlOptions.chapter) {
      return findStepIndexByChapter(urlOptions.chapter);
    }
    return 0;
  }, [urlOptions.chapter, urlOptions.step]);

  const narrationAudioLang: AudioNarrationLang | null =
    enabled && !urlOptions.coverage ? getAudioNarrationLang(lang) : null;
  const isAudioMode = narrationAudioLang !== null;

  const [status, setStatus] = useState<TourPlaybackStatus>(
    enabled && urlOptions.autoplay ? 'playing' : 'idle'
  );
  const [speed, setSpeedState] = useState<TourSpeed>(initialSpeed);
  const [isMuted, setIsMutedState] = useState<boolean>(!urlOptions.voice);
  const [volume, setVolumeState] = useState<number>(1);
  const [afterJumpBehavior, setAfterJumpBehaviorState] =
    useState<AfterJumpBehavior>('play');
  const [isLoopEnabled, setIsLoopEnabledState] = useState<boolean>(urlOptions.loop);
  const [stepIndex, setStepIndex] = useState<number>(initialIndex);
  const [narrationVisible, setNarrationVisible] = useState<boolean>(true);
  const [audioClockSec, setAudioClockSec] = useState<number>(() => {
    const initStep = TOUR_SCRIPT[initialIndex] || TOUR_SCRIPT[0];
    const initAudioLang = getAudioNarrationLang(lang) ?? 'ar';
    return getStepCue(initStep.card, initStep.action, initAudioLang)?.startSec ?? 0;
  });
  const [userNarration, setUserNarration] = useState<{
    card: 1 | 2 | 3 | 4 | 5 | 6 | 7;
    text: TourStepConfig['text'];
  } | null>(null);

  const [cursor, setCursor] = useState<TourCursorState>({
    visible: false,
    x: 184,
    y: 360,
    isPressed: false,
    isHolding: false,
    rippleTick: 0,
  });

  const [exercisedSnapshot, setExercisedSnapshot] = useState<Map<string, string[]>>(
    () => new Map()
  );

  const exercisedRef = useRef<Map<string, string[]>>(new Map());
  const runIdRef = useRef<number>(0);
  const pendingTimerRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const speedRef = useRef<TourSpeed>(initialSpeed);
  const isMutedRef = useRef<boolean>(!urlOptions.voice);
  const volumeRef = useRef<number>(1);
  const afterJumpBehaviorRef = useRef<AfterJumpBehavior>('play');
  const langRef = useRef<Language>(lang);
  const narrationAudioLangRef = useRef<AudioNarrationLang | null>(narrationAudioLang);
  const stepIndexRef = useRef<number>(initialIndex);
  const statusRef = useRef<TourPlaybackStatus>(status);
  const isAudioModeRef = useRef<boolean>(isAudioMode);
  const loopEnabledRef = useRef<boolean>(isLoopEnabled);

  // Audio playback synchronization refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedAudioKeyRef = useRef<string | null>(null);
  const failedAudioKeysRef = useRef<Set<string>>(new Set());
  const seekTokenRef = useRef<number>(0);
  const executedStepIdxRef = useRef<number>(-1);
  const chapterAudioSecRef = useRef<number>(0);
  const audioEndedRef = useRef<boolean>(false);
  const virtualClockRef = useRef<{
    active: boolean;
    baseAudioSec: number;
    basePerfMs: number;
  }>({ active: false, baseAudioSec: 0, basePerfMs: 0 });
  const unlockCleanupRef = useRef<(() => void) | null>(null);

  speedRef.current = speed;
  isMutedRef.current = isMuted;
  volumeRef.current = volume;
  afterJumpBehaviorRef.current = afterJumpBehavior;
  langRef.current = lang;
  narrationAudioLangRef.current = narrationAudioLang;
  stepIndexRef.current = stepIndex;
  statusRef.current = status;
  isAudioModeRef.current = isAudioMode;
  loopEnabledRef.current = isLoopEnabled;

  const timedChaptersMeta = useMemo(() => getTourChaptersMeta(), []);
  const timedTotalDurationMs = useMemo(() => getTotalTourDurationMs(), []);
  const activeCueLang: AudioNarrationLang = narrationAudioLang ?? 'ar';
  const audioChaptersMeta = useMemo(
    () => getAudioChaptersMeta(activeCueLang),
    [activeCueLang]
  );
  const audioTotalDurationMs = useMemo(
    () => getTotalAudioDurationMs(activeCueLang),
    [activeCueLang]
  );

  const chaptersMeta = isAudioMode ? audioChaptersMeta : timedChaptersMeta;
  const totalDurationMs = isAudioMode ? audioTotalDurationMs : timedTotalDurationMs;

  const cancelPendingSchedule = useCallback(() => {
    if (pendingTimerRef.current !== null) {
      window.clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = null;
    }
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  const getCurrentAudioSec = useCallback((): number => {
    if (virtualClockRef.current.active) {
      const dtSec =
        ((performance.now() - virtualClockRef.current.basePerfMs) / 1000) *
        speedRef.current;
      return Math.max(0, virtualClockRef.current.baseAudioSec + dtSec);
    }
    const audio = audioRef.current;
    if (audio && loadedAudioKeyRef.current !== null) {
      return audio.currentTime || 0;
    }
    return chapterAudioSecRef.current;
  }, []);

  const syncAudioSettings = useCallback((audio: HTMLAudioElement) => {
    audio.playbackRate = speedRef.current;
    audio.preservesPitch = true;
    audio.muted = isMutedRef.current;
    audio.volume = volumeRef.current;
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement | null => {
    if (typeof Audio === 'undefined') return null;
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.addEventListener('ended', () => {
        audioEndedRef.current = true;
      });
      audioRef.current = audio;
    }
    syncAudioSettings(audioRef.current);
    return audioRef.current;
  }, [syncAudioSettings]);

  const clearUnlockListener = useCallback(() => {
    if (unlockCleanupRef.current) {
      unlockCleanupRef.current();
      unlockCleanupRef.current = null;
    }
  }, []);

  const pauseAudioPlayback = useCallback(() => {
    clearUnlockListener();
    if (virtualClockRef.current.active) {
      chapterAudioSecRef.current = getCurrentAudioSec();
      virtualClockRef.current.active = false;
    } else if (audioRef.current) {
      chapterAudioSecRef.current = audioRef.current.currentTime || 0;
      audioRef.current.pause();
    }
  }, [clearUnlockListener, getCurrentAudioSec]);

  const registerUnlockListener = useCallback(
    (card: 1 | 2 | 3 | 4 | 5 | 6 | 7, aLang: AudioNarrationLang) => {
      clearUnlockListener();
      const handleUnlock = () => {
        clearUnlockListener();
        const audio = ensureAudioElement();
        if (!audio || !isAudioModeRef.current) return;
        if (narrationAudioLangRef.current !== aLang) return;
        if (statusRef.current !== 'playing') return;

        const trackKey = `${aLang}:${card}`;
        if (failedAudioKeysRef.current.has(trackKey)) return;

        const sheet = chapterCues[aLang][card];
        if (loadedAudioKeyRef.current !== trackKey) {
          audio.src = sheet.audioSrc;
          loadedAudioKeyRef.current = trackKey;
        }
        const liveSec = getCurrentAudioSec();
        virtualClockRef.current.active = false;
        audioEndedRef.current = liveSec >= sheet.durationSec - 0.05;
        syncAudioSettings(audio);
        try {
          audio.currentTime = Math.min(liveSec, Math.max(0, sheet.durationSec - 0.1));
        } catch {
          // Will seek on metadata if not loaded yet
        }
        if (!audioEndedRef.current) {
          void audio.play().catch(() => {
            virtualClockRef.current = {
              active: true,
              baseAudioSec: liveSec,
              basePerfMs: performance.now(),
            };
          });
        }
      };

      window.addEventListener('pointerdown', handleUnlock, { passive: true, capture: true });
      window.addEventListener('keydown', handleUnlock, { passive: true, capture: true });
      unlockCleanupRef.current = () => {
        window.removeEventListener('pointerdown', handleUnlock, { capture: true });
        window.removeEventListener('keydown', handleUnlock, { capture: true });
      };
    },
    [clearUnlockListener, ensureAudioElement, getCurrentAudioSec, syncAudioSettings]
  );

  const seekChapterAudio = useCallback(
    async (
      card: 1 | 2 | 3 | 4 | 5 | 6 | 7,
      seekSec: number,
      forceReload: boolean,
      autoPlay: boolean,
      explicitAudioLang?: AudioNarrationLang
    ): Promise<void> => {
      const aLang = explicitAudioLang ?? narrationAudioLangRef.current;
      if (!aLang) {
        pauseAudioPlayback();
        return;
      }

      const audio = ensureAudioElement();
      const sheet = chapterCues[aLang][card];
      const trackKey = `${aLang}:${card}`;
      const seekToken = ++seekTokenRef.current;
      const targetSec = Math.max(0, Math.min(seekSec, Math.max(0, sheet.durationSec - 0.05)));

      chapterAudioSecRef.current = targetSec;
      setAudioClockSec(targetSec);
      audioEndedRef.current = false;

      if (!audio || failedAudioKeysRef.current.has(trackKey)) {
        if (audio) {
          audio.pause();
        }
        loadedAudioKeyRef.current = null;
        virtualClockRef.current = autoPlay
          ? { active: true, baseAudioSec: targetSec, basePerfMs: performance.now() }
          : { active: false, baseAudioSec: targetSec, basePerfMs: 0 };
        return;
      }

      syncAudioSettings(audio);

      const tryPlayFromCurrent = async () => {
        if (seekTokenRef.current !== seekToken || failedAudioKeysRef.current.has(trackKey)) {
          return;
        }
        virtualClockRef.current.active = false;
        if (!autoPlay) {
          audio.pause();
          return;
        }
        try {
          await audio.play();
          if (seekTokenRef.current === seekToken) {
            clearUnlockListener();
          }
        } catch {
          if (seekTokenRef.current !== seekToken) return;
          virtualClockRef.current = {
            active: true,
            baseAudioSec: audio.currentTime || targetSec,
            basePerfMs: performance.now(),
          };
          registerUnlockListener(card, aLang);
        }
      };

      if (!forceReload && loadedAudioKeyRef.current === trackKey) {
        if (Math.abs((audio.currentTime || 0) - targetSec) > 0.15 && audio.readyState >= 1) {
          try {
            audio.currentTime = targetSec;
          } catch {
            // ignore seek exception
          }
        }
        await tryPlayFromCurrent();
        return;
      }

      audio.pause();
      loadedAudioKeyRef.current = trackKey;
      let triedArabicAlt = false;

      audio.onerror = () => {
        if (seekTokenRef.current !== seekToken) return;
        // For Arabic, allow a single fallback from /assets/aistudio/... to /audio/ar/...
        if (aLang === 'ar' && !triedArabicAlt) {
          const arFallback = `/audio/ar/chapter-${card}.mp3`;
          if (!audio.src.endsWith(arFallback)) {
            triedArabicAlt = true;
            audio.src = arFallback;
            audio.load();
            return;
          }
        }
        // Never cross-fallback to Arabic when in English; fall back gracefully to silent text tour
        failedAudioKeysRef.current.add(trackKey);
        loadedAudioKeyRef.current = null;
        audio.onerror = null;
        audio.pause();
        audio.removeAttribute('src');
        if (autoPlay && statusRef.current === 'playing') {
          virtualClockRef.current = {
            active: true,
            baseAudioSec: targetSec,
            basePerfMs: performance.now(),
          };
        }
      };

      audio.src = sheet.audioSrc;
      audio.load();

      if (targetSec > 0.08) {
        await new Promise<void>((resolve) => {
          if (audio.readyState >= 1 || failedAudioKeysRef.current.has(trackKey)) {
            resolve();
            return;
          }
          let done = false;
          const finish = () => {
            if (done) return;
            done = true;
            audio.removeEventListener('loadedmetadata', finish);
            audio.removeEventListener('error', finish);
            window.clearTimeout(timer);
            resolve();
          };
          const timer = window.setTimeout(finish, 1200);
          audio.addEventListener('loadedmetadata', finish);
          audio.addEventListener('error', finish);
        });
        if (seekTokenRef.current !== seekToken || failedAudioKeysRef.current.has(trackKey)) {
          return;
        }
        try {
          if (audio.readyState >= 1) {
            audio.currentTime = targetSec;
          } else {
            const applyDelayedSeek = () => {
              if (seekTokenRef.current !== seekToken || failedAudioKeysRef.current.has(trackKey)) {
                return;
              }
              try {
                audio.currentTime = targetSec;
              } catch {
                // ignore seek error
              }
            };
            audio.addEventListener('loadedmetadata', applyDelayedSeek, { once: true });
          }
        } catch {
          // Ignore seek error
        }
      }

      if (seekTokenRef.current !== seekToken || failedAudioKeysRef.current.has(trackKey)) {
        return;
      }

      syncAudioSettings(audio);
      await tryPlayFromCurrent();
    },
    [clearUnlockListener, ensureAudioElement, pauseAudioPlayback, registerUnlockListener, syncAudioSettings]
  );

  // Clean up audio & listeners on unmount
  useEffect(() => {
    return () => {
      seekTokenRef.current += 1;
      cancelPendingSchedule();
      clearUnlockListener();
      if (audioRef.current) {
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
        audioRef.current = null;
      }
      loadedAudioKeyRef.current = null;
      virtualClockRef.current.active = false;
    };
  }, [cancelPendingSchedule, clearUnlockListener]);

  // Keep TourControlsBar elapsed clock ticking smoothly in audio mode
  useEffect(() => {
    if (!isAudioMode || status !== 'playing') return;
    const timer = window.setInterval(() => {
      setAudioClockSec(getCurrentAudioSec());
    }, 250);
    return () => window.clearInterval(timer);
  }, [getCurrentAudioSec, isAudioMode, status]);

  const setSpeed = useCallback((nextSpeed: TourSpeed) => {
    if (virtualClockRef.current.active) {
      const cur =
        virtualClockRef.current.baseAudioSec +
        ((performance.now() - virtualClockRef.current.basePerfMs) / 1000) *
          speedRef.current;
      virtualClockRef.current = {
        active: true,
        baseAudioSec: cur,
        basePerfMs: performance.now(),
      };
    }
    speedRef.current = nextSpeed;
    setSpeedState(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
      audioRef.current.preservesPitch = true;
    }
  }, []);

  const setIsMuted = useCallback((muted: boolean) => {
    isMutedRef.current = muted;
    setIsMutedState(muted);
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(!isMutedRef.current);
  }, [setIsMuted]);

  const setVolume = useCallback((nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (clamped > 0 && isMutedRef.current) {
      isMutedRef.current = false;
      setIsMutedState(false);
      if (audioRef.current) audioRef.current.muted = false;
    }
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  const setAfterJumpBehavior = useCallback((behavior: AfterJumpBehavior) => {
    afterJumpBehaviorRef.current = behavior;
    setAfterJumpBehaviorState(behavior);
  }, []);

  const toggleLoop = useCallback(() => {
    setIsLoopEnabledState((prev) => {
      const next = !prev;
      loopEnabledRef.current = next;
      return next;
    });
  }, []);

  const sleep = useCallback((ms: number, runId: number): Promise<boolean> => {
    if (ms <= 0) return Promise.resolve(runIdRef.current === runId);
    return new Promise((resolve) => {
      window.setTimeout(() => {
        resolve(runIdRef.current === runId);
      }, ms);
    });
  }, []);

  const waitUntilAudioSec = useCallback(
    (
      targetSec: number,
      chapterDurationSec: number,
      runId: number
    ): Promise<boolean> => {
      return new Promise((resolve) => {
        const check = () => {
          if (runIdRef.current !== runId) {
            resolve(false);
            return;
          }
          const cur = getCurrentAudioSec();
          if (
            audioEndedRef.current ||
            cur >= targetSec ||
            (targetSec >= chapterDurationSec - 0.1 && cur >= chapterDurationSec - 0.08)
          ) {
            setAudioClockSec(cur);
            resolve(true);
            return;
          }
          window.setTimeout(check, 35);
        };
        check();
      });
    },
    [getCurrentAudioSec]
  );

  const waitForTarget = useCallback(
    async (
      targetId: string,
      runId: number,
      timeoutMs = 1800
    ): Promise<HTMLElement | null> => {
      const start = performance.now();
      while (runIdRef.current === runId) {
        const el = findTourElement(phoneRef.current, targetId);
        if (el) return el;
        if (performance.now() - start >= timeoutMs) return null;
        await new Promise((r) => window.setTimeout(r, 35));
      }
      return null;
    },
    [phoneRef]
  );

  const animateScroll = useCallback(
    (
      container: HTMLElement,
      targetTop: number,
      durationMs: number,
      runId: number
    ): Promise<boolean> => {
      const startTop = container.scrollTop;
      const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
      const clampedTarget = Math.max(0, Math.min(maxTop, targetTop));
      const delta = clampedTarget - startTop;
      if (Math.abs(delta) < 2 || durationMs <= 16) {
        container.scrollTop = clampedTarget;
        return Promise.resolve(runIdRef.current === runId);
      }

      return new Promise((resolve) => {
        const startTime = performance.now();
        const tick = (now: number) => {
          if (runIdRef.current !== runId) {
            scrollRafRef.current = null;
            resolve(false);
            return;
          }
          const tNorm = Math.min(1, (now - startTime) / durationMs);
          const eased =
            tNorm < 0.5
              ? 4 * tNorm * tNorm * tNorm
              : 1 - Math.pow(-2 * tNorm + 2, 3) / 2;
          container.scrollTop = startTop + delta * eased;
          if (tNorm >= 1) {
            scrollRafRef.current = null;
            resolve(true);
            return;
          }
          scrollRafRef.current = window.requestAnimationFrame(tick);
        };
        scrollRafRef.current = window.requestAnimationFrame(tick);
      });
    },
    []
  );

  const computePhoneCoords = useCallback(
    (el: HTMLElement): { x: number; y: number } | null => {
      const phoneEl = phoneRef.current;
      if (!phoneEl) return null;
      const phoneRect = phoneEl.getBoundingClientRect();
      const targetRect = el.getBoundingClientRect();
      if (phoneRect.width <= 0) return null;
      const scale = phoneEl.offsetWidth > 0 ? phoneRect.width / phoneEl.offsetWidth : 1;
      const x = (targetRect.left + targetRect.width / 2 - phoneRect.left) / scale;
      const y = (targetRect.top + targetRect.height / 2 - phoneRect.top) / scale;
      return {
        x: Math.max(8, Math.min((phoneEl.offsetWidth || 368) - 12, x)),
        y: Math.max(8, Math.min((phoneEl.offsetHeight || 720) - 12, y)),
      };
    },
    [phoneRef]
  );

  const ensureElementVisible = useCallback(
    async (
      el: HTMLElement,
      preferredScrollId: string | undefined,
      runId: number
    ): Promise<boolean> => {
      const phoneEl = phoneRef.current;
      if (!phoneEl) return false;
      const scroller = findScrollableAncestor(el, phoneEl, preferredScrollId);
      if (!scroller) return true;

      const sRect = scroller.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const margin = 16;
      if (eRect.top >= sRect.top + margin && eRect.bottom <= sRect.bottom - margin) {
        return true;
      }
      const offsetWithinScroller = eRect.top - sRect.top + scroller.scrollTop;
      const targetTop =
        offsetWithinScroller - scroller.clientHeight / 2 + eRect.height / 2;
      const duration = Math.round(420 / speedRef.current);
      return animateScroll(scroller, targetTop, duration, runId);
    },
    [animateScroll, phoneRef]
  );

  const recordCoverage = useCallback((step: TourStepConfig) => {
    let changed = false;
    const map = exercisedRef.current;
    for (const invId of step.covers) {
      const existing = map.get(invId) || [];
      if (!existing.includes(step.id)) {
        map.set(invId, [...existing, step.id]);
        changed = true;
      }
    }
    if (changed) {
      setExercisedSnapshot(new Map(map));
    }
  }, []);

  const performStepDomAction = useCallback(
    async (step: TourStepConfig, runId: number): Promise<boolean> => {
      const targetEl = await waitForTarget(step.target, runId);
      if (runIdRef.current !== runId) return false;

      if (!targetEl) {
        const okSkip = await sleep(200 / speedRef.current, runId);
        return okSkip;
      }

      if (step.kind !== 'scroll') {
        const okScroll = await ensureElementVisible(targetEl, step.scrollContainer, runId);
        if (!okScroll) return false;
      }

      const coords = computePhoneCoords(targetEl);
      if (coords) {
        setCursor((prev) => ({
          ...prev,
          visible: true,
          x: coords.x,
          y: coords.y,
          isPressed: false,
          isHolding: false,
        }));
      }

      const moveBase = isAudioModeRef.current ? 300 : 400;
      const moveMs = Math.max(80, Math.round(moveBase / speedRef.current));
      const okMove = await sleep(moveMs, runId);
      if (!okMove) return false;

      const freshCoords = computePhoneCoords(targetEl);
      if (freshCoords) {
        setCursor((prev) => ({
          ...prev,
          visible: true,
          x: freshCoords.x,
          y: freshCoords.y,
        }));
      }

      if (step.kind === 'tap') {
        setCursor((prev) => ({
          ...prev,
          isPressed: true,
          rippleTick: prev.rippleTick + 1,
        }));
        targetEl.click();
        const okPress = await sleep(Math.max(40, Math.round(140 / speedRef.current)), runId);
        if (!okPress) return false;
        setCursor((prev) => ({ ...prev, isPressed: false }));
      } else if (step.kind === 'type') {
        const inputEl = targetEl as HTMLInputElement | HTMLTextAreaElement;
        setCursor((prev) => ({
          ...prev,
          isPressed: true,
          rippleTick: prev.rippleTick + 1,
        }));
        inputEl.focus();
        await sleep(Math.max(40, Math.round(120 / speedRef.current)), runId);
        if (runIdRef.current !== runId) return false;
        setCursor((prev) => ({ ...prev, isPressed: false }));

        const textToType = pickLocalizedString(step.value, langRef.current);
        const chars = Array.from(textToType);
        const perCharMs = Math.max(
          10,
          Math.min(48, Math.round(1800 / Math.max(1, chars.length))) / speedRef.current
        );
        const typoAt =
          step.typoChars && step.typoChars > 0 && speedRef.current <= 2 && chars.length > 6
            ? Math.floor(chars.length * 0.55)
            : -1;

        let currentStr = '';
        for (let ci = 0; ci < chars.length; ci++) {
          if (runIdRef.current !== runId) return false;
          if (ci === typoAt && step.typoChars) {
            const decoy = langRef.current === 'ar' ? 'سص' : 'zx';
            for (let ti = 0; ti < step.typoChars; ti++) {
              currentStr += decoy[ti % decoy.length];
              setNativeInputValue(inputEl, currentStr);
              const okT = await sleep(perCharMs * 1.2, runId);
              if (!okT) return false;
            }
            const okPause = await sleep(130 / speedRef.current, runId);
            if (!okPause) return false;
            for (let ti = 0; ti < step.typoChars; ti++) {
              currentStr = currentStr.slice(0, -1);
              setNativeInputValue(inputEl, currentStr);
              const okBs = await sleep(perCharMs * 1.1, runId);
              if (!okBs) return false;
            }
          }
          currentStr += chars[ci];
          setNativeInputValue(inputEl, currentStr);
          const okChar = await sleep(perCharMs, runId);
          if (!okChar) return false;
        }
      } else if (step.kind === 'select') {
        const selectEl = targetEl as HTMLSelectElement;
        setCursor((prev) => ({
          ...prev,
          isPressed: true,
          rippleTick: prev.rippleTick + 1,
        }));
        selectEl.focus();
        await sleep(Math.max(40, Math.round(150 / speedRef.current)), runId);
        if (runIdRef.current !== runId) return false;
        const val = typeof step.value === 'string' ? step.value : '';
        setNativeSelectValue(selectEl, val);
        await sleep(Math.max(40, Math.round(160 / speedRef.current)), runId);
        if (runIdRef.current !== runId) return false;
        setCursor((prev) => ({ ...prev, isPressed: false }));
      } else if (step.kind === 'scroll') {
        const phoneEl = phoneRef.current;
        const scroller =
          (step.scrollContainer && phoneEl
            ? findTourElement(phoneEl, step.scrollContainer)
            : null) || targetEl;
        const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        const targetTop =
          step.scrollTo === 'top'
            ? 0
            : step.scrollTo === 'middle'
              ? Math.round(maxTop * 0.45)
              : maxTop;
        const dur = Math.max(180, Math.round((step.scrollDurationMs ?? 1100) / speedRef.current));
        const okScr = await animateScroll(scroller, targetTop, dur, runId);
        if (!okScr) return false;
      } else if (step.kind === 'hold') {
        setCursor((prev) => ({
          ...prev,
          isPressed: true,
          isHolding: true,
          rippleTick: prev.rippleTick + 1,
        }));
        targetEl.dispatchEvent(
          new PointerEvent('pointerdown', {
            bubbles: true,
            cancelable: true,
            pointerType: 'mouse',
            isPrimary: true,
          })
        );
        const holdMs = Math.max(320, Math.round((step.holdMs ?? 2500) / speedRef.current));
        const okHold = await sleep(holdMs, runId);
        if (!okHold) return false;
        targetEl.dispatchEvent(
          new PointerEvent('pointerup', {
            bubbles: true,
            cancelable: true,
            pointerType: 'mouse',
            isPrimary: true,
          })
        );
        setCursor((prev) => ({ ...prev, isPressed: false, isHolding: false }));
      }

      recordCoverage(step);
      return true;
    },
    [
      animateScroll,
      computePhoneCoords,
      ensureElementVisible,
      phoneRef,
      recordCoverage,
      sleep,
      waitForTarget,
    ]
  );

  const executeSequenceFrom = useCallback(
    async (startIdx: number, options?: { isResumeFromPause?: boolean }) => {
      if (!enabled) return;
      const runId = ++runIdRef.current;
      setStatus('playing');
      setUserNarration(null);

      let idx = startIdx;
      let resumePending = Boolean(options?.isResumeFromPause);

      while (runIdRef.current === runId) {
        // =====================================================================
        // AUDIO-SYNCED PLAYBACK MODE (Arabic & English chapter MP3s + chapterCues)
        // =====================================================================
        const activeAudioLang = narrationAudioLangRef.current;
        if (isAudioModeRef.current && activeAudioLang) {
          if (idx >= TOUR_SCRIPT.length) {
            setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
            pauseAudioPlayback();
            loadedAudioKeyRef.current = null;
            executedStepIdxRef.current = -1;
            chapterAudioSecRef.current = 0;
            setAudioClockSec(0);
            if (!loopEnabledRef.current) {
              setStatus('completed');
              return;
            }
            const okEnd = await sleep(900 / speedRef.current, runId);
            if (!okEnd) return;
            onResetDemoSilent();
            const okReset = await sleep(380, runId);
            if (!okReset) return;
            idx = 0;
            setStepIndex(0);
            continue;
          }

          const step = TOUR_SCRIPT[idx];
          const trackKey = `${activeAudioLang}:${step.card}`;
          const sheet = chapterCues[activeAudioLang][step.card];
          const cue = getStepCue(step.card, step.action, activeAudioLang);
          const cueStartSec = cue?.startSec ?? 0;

          if (loadedAudioKeyRef.current !== trackKey) {
            const seekSec = resumePending
              ? chapterAudioSecRef.current
              : step.action === 1
                ? 0
                : cueStartSec;
            await seekChapterAudio(step.card, seekSec, true, true, activeAudioLang);
            if (runIdRef.current !== runId) return;
          } else if (resumePending) {
            await seekChapterAudio(
              step.card,
              chapterAudioSecRef.current,
              false,
              true,
              activeAudioLang
            );
            if (runIdRef.current !== runId) return;
          }

          const alreadyExecutedBeforePause =
            resumePending && executedStepIdxRef.current === idx;
          resumePending = false;

          if (!alreadyExecutedBeforePause) {
            const okCue = await waitUntilAudioSec(cueStartSec, sheet.durationSec, runId);
            if (!okCue) return;

            setStepIndex(idx);
            setNarrationVisible(true);

            const okAction = await performStepDomAction(step, runId);
            if (!okAction) return;
            executedStepIdxRef.current = idx;
          } else {
            setStepIndex(idx);
            setNarrationVisible(true);
          }

          const nextStep = TOUR_SCRIPT[idx + 1];
          if (!nextStep || nextStep.card !== step.card) {
            const okFinish = await waitUntilAudioSec(
              Math.max(0, sheet.durationSec - 0.06),
              sheet.durationSec,
              runId
            );
            if (!okFinish) return;
            loadedAudioKeyRef.current = null;
            executedStepIdxRef.current = -1;
            chapterAudioSecRef.current = 0;
          }

          idx += 1;
          continue;
        }

        // =====================================================================
        // TIMED FALLBACK MODE (?coverage=1 or non-voiced UI languages fr/es)
        // =====================================================================
        if (idx >= TOUR_SCRIPT.length) {
          if (urlOptions.coverage || !loopEnabledRef.current) {
            setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
            setStatus('completed');
            return;
          }
          setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
          const okEnd = await sleep(1100 / speedRef.current, runId);
          if (!okEnd) return;
          onResetDemoSilent();
          const okReset = await sleep(380, runId);
          if (!okReset) return;
          idx = 0;
          setStepIndex(0);
          continue;
        }

        const step = TOUR_SCRIPT[idx];
        setStepIndex(idx);

        setNarrationVisible(true);
        const leadMs = Math.max(80, Math.round((step.leadMs ?? 300) / speedRef.current));
        const okLead = await sleep(leadMs, runId);
        if (!okLead) return;

        const okAction = await performStepDomAction(step, runId);
        if (!okAction) return;
        executedStepIdxRef.current = idx;

        const postDelay = Math.max(120, Math.round(step.delay / speedRef.current));
        const okPost = await sleep(postDelay, runId);
        if (!okPost) return;

        idx += 1;
      }
    },
    [
      enabled,
      onResetDemoSilent,
      pauseAudioPlayback,
      performStepDomAction,
      seekChapterAudio,
      sleep,
      urlOptions.coverage,
      waitUntilAudioSec,
    ]
  );

  // Start / restart automatically when mounted or URL options dictate autoplay
  useEffect(() => {
    if (!enabled) {
      runIdRef.current += 1;
      seekTokenRef.current += 1;
      cancelPendingSchedule();
      pauseAudioPlayback();
      loadedAudioKeyRef.current = null;
      executedStepIdxRef.current = -1;
      setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
      return;
    }

    const startStep = TOUR_SCRIPT[initialIndex] || TOUR_SCRIPT[0];
    const startAudioLang = narrationAudioLangRef.current;
    loadedAudioKeyRef.current = null;
    executedStepIdxRef.current = -1;
    chapterAudioSecRef.current =
      startStep.action === 1 || !startAudioLang
        ? 0
        : getStepCue(startStep.card, startStep.action, startAudioLang)?.startSec ?? 0;
    setAudioClockSec(chapterAudioSecRef.current);

    onRestoreStepCheckpoint(initialIndex);

    if (!urlOptions.autoplay) {
      setStatus('paused');
      return;
    }

    pendingTimerRef.current = window.setTimeout(
      () => {
        pendingTimerRef.current = null;
        void executeSequenceFrom(initialIndex);
      },
      urlOptions.coverage ? 220 : 550
    );

    return () => {
      cancelPendingSchedule();
      runIdRef.current += 1;
      seekTokenRef.current += 1;
      pauseAudioPlayback();
    };
    // Only run on initial enable / URL target changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, initialIndex, urlOptions.autoplay, urlOptions.coverage]);

  // Handle switching language mid-tour: stop active audio, load target language cues/audio, restart current step
  const prevSessionLangRef = useRef<Language>(lang);
  useEffect(() => {
    if (prevSessionLangRef.current === lang) return;
    prevSessionLangRef.current = lang;
    if (!enabled) return;

    runIdRef.current += 1;
    seekTokenRef.current += 1;
    cancelPendingSchedule();
    clearUnlockListener();
    virtualClockRef.current.active = false;
    audioEndedRef.current = false;
    if (audioRef.current) {
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
    }
    loadedAudioKeyRef.current = null;
    executedStepIdxRef.current = -1;
    setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));

    const curIdx = stepIndexRef.current;
    const curStep = TOUR_SCRIPT[curIdx] || TOUR_SCRIPT[0];
    const nextAudioLang: AudioNarrationLang | null =
      !urlOptions.coverage ? getAudioNarrationLang(lang) : null;
    const cueStartSec = nextAudioLang
      ? curStep.action === 1
        ? 0
        : getStepCue(curStep.card, curStep.action, nextAudioLang)?.startSec ?? 0
      : 0;

    chapterAudioSecRef.current = cueStartSec;
    setAudioClockSec(cueStartSec);

    if (statusRef.current === 'paused-by-user') {
      return;
    }

    onRestoreStepCheckpoint(curIdx);

    if (statusRef.current === 'playing') {
      if (nextAudioLang) {
        void seekChapterAudio(curStep.card, cueStartSec, true, true, nextAudioLang);
      }
      pendingTimerRef.current = window.setTimeout(() => {
        pendingTimerRef.current = null;
        void executeSequenceFrom(curIdx);
      }, 90);
    } else if (nextAudioLang && statusRef.current === 'paused') {
      void seekChapterAudio(curStep.card, cueStartSec, true, false, nextAudioLang);
    }
  }, [
    cancelPendingSchedule,
    clearUnlockListener,
    enabled,
    executeSequenceFrom,
    lang,
    onRestoreStepCheckpoint,
    seekChapterAudio,
    urlOptions.coverage,
  ]);

  const pauseTour = useCallback(() => {
    runIdRef.current += 1;
    seekTokenRef.current += 1;
    cancelPendingSchedule();
    pauseAudioPlayback();
    setStatus('paused');
    setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
  }, [cancelPendingSchedule, pauseAudioPlayback]);

  /**
   * Core deterministic navigation helper: restores the exact demo state BEFORE targetIdx,
   * seeks audio to that step's cue startSec, updates card narration & progress,
   * and either resumes playback from there or holds cleanly paused.
   */
  const jumpToStep = useCallback(
    (
      targetIdx: number,
      options?: { isReplay?: boolean; forcePlay?: boolean }
    ) => {
      if (!enabled) return;
      const clamped = Math.max(0, Math.min(TOUR_SCRIPT.length - 1, targetIdx));
      const targetStep = TOUR_SCRIPT[clamped];
      const activeAudioLang = narrationAudioLangRef.current;
      const cueStartSec = activeAudioLang
        ? getStepCue(targetStep.card, targetStep.action, activeAudioLang)?.startSec ?? 0
        : 0;

      const wasPausedBefore =
        statusRef.current === 'paused' || statusRef.current === 'paused-by-user';
      const shouldPlay =
        options?.isReplay || options?.forcePlay
          ? true
          : wasPausedBefore
            ? false
            : afterJumpBehaviorRef.current === 'play';

      // Stop any running step, RAF scroll, pending timer, or audio immediately
      runIdRef.current += 1;
      seekTokenRef.current += 1;
      cancelPendingSchedule();
      pauseAudioPlayback();
      setCursor({
        visible: false,
        x: 184,
        y: 360,
        isPressed: false,
        isHolding: false,
        rippleTick: 0,
      });
      setUserNarration(null);

      // Synchronously build & restore the deterministic checkpoint right BEFORE targetIdx
      onRestoreStepCheckpoint(clamped);

      // Reset playback pointers & sync cue clock
      loadedAudioKeyRef.current = null;
      executedStepIdxRef.current = -1;
      chapterAudioSecRef.current = cueStartSec;
      setAudioClockSec(cueStartSec);
      setStepIndex(clamped);
      setNarrationVisible(true);

      if (!shouldPlay) {
        setStatus('paused');
        if (isAudioModeRef.current && activeAudioLang) {
          void seekChapterAudio(targetStep.card, cueStartSec, true, false, activeAudioLang);
        }
        return;
      }

      setStatus('playing');
      if (isAudioModeRef.current && activeAudioLang) {
        void seekChapterAudio(targetStep.card, cueStartSec, true, true, activeAudioLang);
      }

      pendingTimerRef.current = window.setTimeout(() => {
        pendingTimerRef.current = null;
        void executeSequenceFrom(clamped);
      }, 90);
    },
    [
      cancelPendingSchedule,
      enabled,
      executeSequenceFrom,
      onRestoreStepCheckpoint,
      pauseAudioPlayback,
      seekChapterAudio,
    ]
  );

  const playOrPause = useCallback(() => {
    if (statusRef.current === 'playing') {
      pauseTour();
      return;
    }
    const wasPaused = statusRef.current === 'paused';
    if (statusRef.current === 'completed') {
      jumpToStep(0, { forcePlay: true });
      return;
    }
    if (statusRef.current === 'paused-by-user') {
      jumpToStep(stepIndexRef.current, { forcePlay: true });
      return;
    }
    const resumeIdx = stepIndexRef.current;
    const activeAudioLang = narrationAudioLangRef.current;
    if (isAudioModeRef.current && activeAudioLang) {
      const step = TOUR_SCRIPT[resumeIdx] || TOUR_SCRIPT[0];
      const trackKey = `${activeAudioLang}:${step.card}`;
      const seekSec = wasPaused
        ? chapterAudioSecRef.current
        : step.action === 1
          ? 0
          : getStepCue(step.card, step.action, activeAudioLang)?.startSec ?? 0;
      void seekChapterAudio(
        step.card,
        seekSec,
        loadedAudioKeyRef.current !== trackKey,
        true,
        activeAudioLang
      );
    }
    void executeSequenceFrom(resumeIdx, { isResumeFromPause: wasPaused });
  }, [executeSequenceFrom, jumpToStep, pauseTour, seekChapterAudio]);

  const resumeTour = useCallback(() => {
    jumpToStep(stepIndexRef.current, { forcePlay: true });
  }, [jumpToStep]);

  const restartTour = useCallback(() => {
    exercisedRef.current = new Map();
    setExercisedSnapshot(new Map());
    jumpToStep(0, { forcePlay: true });
  }, [jumpToStep]);

  const replayStep = useCallback(() => {
    jumpToStep(stepIndexRef.current, { isReplay: true });
  }, [jumpToStep]);

  const prevStep = useCallback(() => {
    const curIdx = stepIndexRef.current;
    const targetIdx = curIdx <= 0 ? TOUR_SCRIPT.length - 1 : curIdx - 1;
    jumpToStep(targetIdx);
  }, [jumpToStep]);

  const nextStep = useCallback(() => {
    const curIdx = stepIndexRef.current;
    const targetIdx = curIdx >= TOUR_SCRIPT.length - 1 ? 0 : curIdx + 1;
    jumpToStep(targetIdx);
  }, [jumpToStep]);

  const jumpToChapter = useCallback(
    (cardNumber: number) => {
      const clamped = Math.max(1, Math.min(7, cardNumber));
      const targetIdx = findStepIndexByChapter(clamped);
      jumpToStep(targetIdx);
    },
    [jumpToStep]
  );

  const prevChapter = useCallback(() => {
    const curCard = TOUR_SCRIPT[stepIndexRef.current]?.card ?? 1;
    const prev = curCard <= 1 ? 7 : curCard - 1;
    jumpToChapter(prev);
  }, [jumpToChapter]);

  const nextChapter = useCallback(() => {
    const curCard = TOUR_SCRIPT[stepIndexRef.current]?.card ?? 1;
    const next = curCard >= 7 ? 1 : curCard + 1;
    jumpToChapter(next);
  }, [jumpToChapter]);

  const handleUserPhoneInteraction = useCallback(
    (target: EventTarget | null) => {
      if (!enabled) return;
      if (statusRef.current === 'playing') {
        runIdRef.current += 1;
        cancelPendingSchedule();
        pauseAudioPlayback();
        setStatus('paused-by-user');
        setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
      }

      if (target instanceof HTMLElement) {
        const tourEl = target.closest<HTMLElement>('[data-tour-id], [data-tour-alias]');
        const tourId =
          tourEl?.getAttribute('data-tour-id') ||
          tourEl?.getAttribute('data-tour-alias') ||
          '';
        if (tourId) {
          const matched = findNarrationForTourId(tourId);
          if (matched) {
            setUserNarration(matched);
          }
        }
      }
    },
    [cancelPendingSchedule, enabled, pauseAudioPlayback]
  );

  const currentStep = TOUR_SCRIPT[stepIndex] || TOUR_SCRIPT[0];
  const activeCard = userNarration ? userNarration.card : currentStep.card;
  const activeNarrationText = userNarration ? userNarration.text : currentStep.text;
  const activeChapterMeta =
    chaptersMeta.find((c) => c.card === currentStep.card) || chaptersMeta[0];

  const elapsedMs = useMemo(() => {
    if (isAudioMode) {
      const chStartMs = activeChapterMeta?.startTimeMs || 0;
      return Math.min(
        totalDurationMs,
        Math.max(0, chStartMs + Math.round(audioClockSec * 1000))
      );
    }
    let sum = 0;
    for (let i = 0; i < stepIndex; i++) {
      sum += estimateStepDurationMs(TOUR_SCRIPT[i]);
    }
    return sum;
  }, [activeChapterMeta?.startTimeMs, audioClockSec, isAudioMode, stepIndex, totalDurationMs]);

  const coverageReport = useMemo(() => {
    if (!urlOptions.coverage) return null;
    return buildCoverageReport(exercisedSnapshot, TOUR_SCRIPT);
  }, [exercisedSnapshot, urlOptions.coverage]);

  return {
    enabled,
    isAudioMode,
    status,
    speed,
    setSpeed,
    isMuted,
    toggleMute,
    volume,
    setVolume,
    afterJumpBehavior,
    setAfterJumpBehavior,
    isLoopEnabled,
    toggleLoop,
    stepIndex,
    currentStep,
    activeCard,
    activeNarrationText,
    narrationVisible,
    activeChapterMeta,
    chaptersMeta,
    totalDurationMs,
    elapsedMs,
    cursor,
    coverageReport,
    playOrPause,
    resumeTour,
    restartTour,
    replayStep,
    jumpToStep,
    prevStep,
    nextStep,
    jumpToChapter,
    prevChapter,
    nextChapter,
    handleUserPhoneInteraction,
  };
}
