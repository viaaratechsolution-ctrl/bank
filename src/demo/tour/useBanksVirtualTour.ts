import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PackLocale } from '../../data/packs/packBuilder';
import { ZekyScreenKey } from '../app/types';
import { BanksCursorState } from './BanksCursorOverlay';
import {
  BANKS_AUDIO_FALLBACK_SEC,
  BanksAudioLang,
  BanksChapterDurationsMap,
  ScheduledBanksAction,
  buildScaledChapterTimeline,
  createInitialBanksDurationsMs,
  getBanksAudioUrl,
  getBanksChapterStartMsFromMap,
  getBanksTotalMsFromMap,
  setAudioPreservesPitch,
} from './banksAudioConfig';
import {
  BANKS_TOUR_CHAPTERS,
  CursorTargetSelector,
} from './banksTourScript';
import { TourSpeed } from './tourTypes';

interface UseBanksVirtualTourParams {
  enabled: boolean;
  audioLang: BanksAudioLang;
  phoneLocale: PackLocale;
  phoneContainerRef: React.RefObject<HTMLDivElement | null>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  speed: TourSpeed;
  isMuted: boolean;
  volume: number;
  isLoopEnabled: boolean;
  jumpToKey: (key: ZekyScreenKey) => void;
  resetDemo: () => void;
  onElapsedChange: (ms: number) => void;
}

const INITIAL_CURSOR: BanksCursorState = {
  visible: false,
  x: 196,
  y: 426,
  moveDurationMs: 0,
  isPressed: false,
  isHolding: false,
  rippleKey: 0,
};

const INTER_CHAPTER_GAP_MS = 400;

function findTargetElement(
  root: HTMLElement,
  sel: CursorTargetSelector
): HTMLElement | null {
  const tagQuery =
    sel.tag && sel.tag !== '*'
      ? sel.tag
      : 'button, input, textarea, a, [role="button"], [data-demo-id]';
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(tagQuery));
  const matches: HTMLElement[] = [];

  for (const el of candidates) {
    if (el.closest('[data-tour-cursor="true"]')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) continue;

    if (sel.dataDemoId && el.getAttribute('data-demo-id') !== sel.dataDemoId) continue;
    if (sel.ariaLabel && el.getAttribute('aria-label') !== sel.ariaLabel) continue;
    if (
      sel.ariaLabelStartsWith &&
      !(el.getAttribute('aria-label') || '').startsWith(sel.ariaLabelStartsWith)
    ) {
      continue;
    }
    if (sel.placeholder && el.getAttribute('placeholder') !== sel.placeholder) continue;

    if (sel.text !== undefined || sel.textStartsWith !== undefined) {
      const normalized = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (sel.text !== undefined && normalized !== sel.text) continue;
      if (sel.textStartsWith !== undefined && !normalized.startsWith(sel.textStartsWith)) {
        continue;
      }
    }

    matches.push(el);
  }

  if (matches.length === 0) return null;
  if (sel.index === undefined) return matches[matches.length - 1];
  return sel.index >= 0
    ? matches[Math.min(sel.index, matches.length - 1)]
    : matches[matches.length - 1];
}

function getPreferredScrollContainer(root: HTMLElement): HTMLElement | null {
  const scrollables = Array.from(
    root.querySelectorAll<HTMLElement>('.overflow-y-auto, [style*="overflow-y"]')
  ).filter((el) => el.scrollHeight > el.clientHeight + 8);
  return scrollables.length > 0 ? scrollables[scrollables.length - 1] : null;
}

function setNativeInputValue(
  el: HTMLInputElement | HTMLTextAreaElement,
  value: string
) {
  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (setter) {
    setter.call(el, value);
  } else {
    el.value = value;
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function getUnscaledCenter(
  container: HTMLElement,
  el: HTMLElement
): { x: number; y: number } {
  const cr = container.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  const baseW = container.offsetWidth || 393;
  const baseH = container.offsetHeight || 852;
  const scaleX = cr.width > 0 ? cr.width / baseW : 1;
  const scaleY = cr.height > 0 ? cr.height / baseH : 1;
  return {
    x: (er.left - cr.left + er.width / 2) / scaleX,
    y: (er.top - cr.top + er.height / 2) / scaleY,
  };
}

function applyAudioSettings(
  audio: HTMLAudioElement,
  speed: TourSpeed,
  muted: boolean,
  volume: number
) {
  const clampedVol = Math.max(0, Math.min(1, volume));
  audio.muted = muted || clampedVol <= 0.005;
  audio.volume = clampedVol;
  audio.playbackRate = speed;
  setAudioPreservesPitch(audio, true);
}

function releaseAudioElement(audio: HTMLAudioElement | null) {
  if (!audio) return;
  try {
    audio.onended = null;
    audio.onerror = null;
    audio.onloadedmetadata = null;
    audio.oncanplay = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  } catch {
    // ignore teardown issues
  }
}

export function useBanksVirtualTour({
  enabled,
  audioLang,
  phoneLocale,
  phoneContainerRef,
  isPlaying,
  setIsPlaying,
  speed,
  isMuted,
  volume,
  isLoopEnabled,
  jumpToKey,
  resetDemo,
  onElapsedChange,
}: UseBanksVirtualTourParams) {
  const [cursorState, setCursorState] = useState<BanksCursorState>(INITIAL_CURSOR);
  const [durationsMap, setDurationsMap] = useState<BanksChapterDurationsMap>(() =>
    createInitialBanksDurationsMs()
  );

  // Refs synced to latest props so running async loops never go stale
  const durationsRef = useRef<BanksChapterDurationsMap>(durationsMap);
  const enabledRef = useRef(enabled);
  const langRef = useRef<BanksAudioLang>(audioLang);
  const phoneLocaleRef = useRef<PackLocale>(phoneLocale);
  const speedRef = useRef<TourSpeed>(speed);
  const mutedRef = useRef(isMuted);
  const volumeRef = useRef(volume);
  const loopRef = useRef(isLoopEnabled);
  const isPlayingRef = useRef(isPlaying);
  const jumpRef = useRef(jumpToKey);
  const resetRef = useRef(resetDemo);
  const elapsedCbRef = useRef(onElapsedChange);

  // Single primary + single next-chapter preload element (guarantees zero overlap)
  const primaryAudioRef = useRef<HTMLAudioElement | null>(null);
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioUnlockedRef = useRef(true);
  const pendingAudioResumeRef = useRef<(() => void) | null>(null);
  const warnedUrlsRef = useRef<Set<string>>(new Set());
  const failedUrlsRef = useRef<Set<string>>(new Set());
  const probedLangsRef = useRef<Set<BanksAudioLang>>(new Set());

  // Playback tracking refs
  const runIdRef = useRef(0);
  const activeChapterRef = useRef<number>(1);
  const chapterFractionRef = useRef<number>(0);
  const prevAudioLangRef = useRef<BanksAudioLang>(audioLang);
  const rippleCounterRef = useRef(0);
  const timersRef = useRef<Set<number>>(new Set());
  const rafsRef = useRef<Set<number>>(new Set());
  const clockIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    durationsRef.current = durationsMap;
  }, [durationsMap]);
  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);
  useEffect(() => {
    langRef.current = audioLang;
  }, [audioLang]);
  useEffect(() => {
    phoneLocaleRef.current = phoneLocale;
  }, [phoneLocale]);
  useEffect(() => {
    speedRef.current = speed;
    if (primaryAudioRef.current) {
      primaryAudioRef.current.playbackRate = speed;
      setAudioPreservesPitch(primaryAudioRef.current, true);
    }
  }, [speed]);
  useEffect(() => {
    mutedRef.current = isMuted;
    volumeRef.current = volume;
    if (primaryAudioRef.current) {
      applyAudioSettings(primaryAudioRef.current, speedRef.current, isMuted, volume);
    }
  }, [isMuted, volume]);
  useEffect(() => {
    loopRef.current = isLoopEnabled;
  }, [isLoopEnabled]);
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  useEffect(() => {
    jumpRef.current = jumpToKey;
  }, [jumpToKey]);
  useEffect(() => {
    resetRef.current = resetDemo;
  }, [resetDemo]);
  useEffect(() => {
    elapsedCbRef.current = onElapsedChange;
  }, [onElapsedChange]);

  const activeDurationsMs = durationsMap[audioLang];
  const totalDurationMs = useMemo(
    () => getBanksTotalMsFromMap(activeDurationsMs),
    [activeDurationsMs]
  );

  const ensureAudioElements = useCallback(() => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!primaryAudioRef.current) {
      const a = new Audio();
      a.preload = 'auto';
      a.setAttribute('playsinline', 'true');
      setAudioPreservesPitch(a, true);
      primaryAudioRef.current = a;
    }
    if (!preloadAudioRef.current) {
      const p = new Audio();
      p.preload = 'auto';
      p.setAttribute('playsinline', 'true');
      preloadAudioRef.current = p;
    }
    return {
      primary: primaryAudioRef.current,
      preload: preloadAudioRef.current,
    };
  }, []);

  // Probe real MP3 metadata durations for the active language (Banks only)
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof Audio === 'undefined') return;
    if (probedLangsRef.current.has(audioLang)) return;
    probedLangsRef.current.add(audioLang);

    const probes: HTMLAudioElement[] = [];
    let cancelled = false;

    for (let card = 1; card <= 7; card++) {
      const url = getBanksAudioUrl(audioLang, card);
      const probe = new Audio();
      probe.preload = 'metadata';
      const idx = card - 1;

      probe.onloadedmetadata = () => {
        if (cancelled) return;
        const durSec = probe.duration;
        if (Number.isFinite(durSec) && durSec > 0.5) {
          const durMs = Math.round(durSec * 1000);
          setDurationsMap((prev) => {
            if (prev[audioLang][idx] === durMs) return prev;
            const nextArr = [...prev[audioLang]];
            nextArr[idx] = durMs;
            return { ...prev, [audioLang]: nextArr };
          });
        }
        releaseAudioElement(probe);
      };

      probe.onerror = () => {
        if (!warnedUrlsRef.current.has(url)) {
          warnedUrlsRef.current.add(url);
          console.warn(`[Banks audio] Could not load metadata for ${url}; using fallback duration.`);
        }
        failedUrlsRef.current.add(url);
        releaseAudioElement(probe);
      };

      probe.src = url;
      probes.push(probe);
    }

    return () => {
      cancelled = true;
      probes.forEach(releaseAudioElement);
    };
  }, [audioLang, enabled]);

  const preloadNextChapter = useCallback(
    (currentCard: number, lang: BanksAudioLang) => {
      const nextCard =
        currentCard < 7 ? currentCard + 1 : loopRef.current ? 1 : null;
      if (!nextCard || !preloadAudioRef.current) return;
      const url = getBanksAudioUrl(lang, nextCard);
      if (failedUrlsRef.current.has(url)) return;
      const pre = preloadAudioRef.current;
      if (!pre.src.endsWith(url)) {
        pre.src = url;
        pre.preload = 'auto';
        try {
          pre.load();
        } catch {
          // ignore
        }
      }
    },
    []
  );

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current.clear();
    rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    rafsRef.current.clear();
    if (clockIntervalRef.current !== null) {
      window.clearInterval(clockIntervalRef.current);
      clockIntervalRef.current = null;
    }
  }, []);

  const pausePrimaryAudio = useCallback(() => {
    const a = primaryAudioRef.current;
    if (!a) return;
    try {
      a.onended = null;
      a.onerror = null;
      a.pause();
    } catch {
      // ignore
    }
  }, []);

  const stopImmediately = useCallback(
    (opts?: { resetFraction?: boolean }) => {
      runIdRef.current += 1;
      pendingAudioResumeRef.current = null;
      clearScheduled();
      pausePrimaryAudio();
      if (opts?.resetFraction) {
        chapterFractionRef.current = 0;
      }
      setCursorState((prev) => ({
        ...prev,
        visible: false,
        isPressed: false,
        isHolding: false,
      }));
    },
    [clearScheduled, pausePrimaryAudio]
  );

  // Release all audio elements on unmount or when switching away from Banks
  useEffect(() => {
    if (!enabled) {
      stopImmediately({ resetFraction: true });
      releaseAudioElement(primaryAudioRef.current);
      releaseAudioElement(preloadAudioRef.current);
      primaryAudioRef.current = null;
      preloadAudioRef.current = null;
    }
  }, [enabled, stopImmediately]);

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      clearScheduled();
      releaseAudioElement(primaryAudioRef.current);
      releaseAudioElement(preloadAudioRef.current);
      primaryAudioRef.current = null;
      preloadAudioRef.current = null;
    };
  }, [clearScheduled]);

  const unlockAudio = useCallback(() => {
    audioUnlockedRef.current = true;
    if (enabledRef.current) {
      ensureAudioElements();
    }
  }, [ensureAudioElements]);

  const isStale = useCallback(
    (runId: number) => runIdRef.current !== runId || !enabledRef.current,
    []
  );

  const sleepReal = useCallback(
    (ms: number, runId: number) =>
      new Promise<boolean>((resolve) => {
        if (isStale(runId)) {
          resolve(false);
          return;
        }
        const id = window.setTimeout(() => {
          timersRef.current.delete(id);
          resolve(!isStale(runId));
        }, Math.max(16, ms));
        timersRef.current.add(id);
      }),
    [isStale]
  );

  const sleepScaled = useCallback(
    (ms: number, runId: number) =>
      sleepReal(Math.max(30, ms / Math.max(0.25, speedRef.current)), runId),
    [sleepReal]
  );

  // If browser blocked unmuted audio on cold page reload, unlock immediately on first non-stop gesture
  useEffect(() => {
    if (!enabled || !isPlaying || typeof window === 'undefined') return;
    const handleUnlockGesture = (e: Event) => {
      const resume = pendingAudioResumeRef.current;
      if (!resume) return;
      const target = e.target as HTMLElement | null;
      if (target) {
        if (phoneContainerRef.current && phoneContainerRef.current.contains(target)) {
          return;
        }
        const btn = target.closest('button');
        if (btn) {
          const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
          if (
            aria.includes('pause') ||
            aria.includes('pausar') ||
            aria.includes('إيقاف مؤقت')
          ) {
            return;
          }
        }
      }
      resume();
    };
    window.addEventListener('pointerdown', handleUnlockGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', handleUnlockGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleUnlockGesture, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlockGesture, { capture: true });
      window.removeEventListener('touchstart', handleUnlockGesture, { capture: true });
      window.removeEventListener('keydown', handleUnlockGesture, { capture: true });
    };
  }, [enabled, isPlaying, phoneContainerRef]);

  const waitUntilClockMs = useCallback(
    async (
      targetChapterMs: number,
      getClockMs: () => number,
      runId: number,
      shouldFinish?: () => boolean
    ): Promise<boolean> => {
      while (!isStale(runId)) {
        if (shouldFinish?.()) return true;
        const remaining = targetChapterMs - getClockMs();
        if (remaining <= 20) return true;
        const ok = await sleepReal(
          Math.min(100, Math.max(20, remaining / Math.max(0.25, speedRef.current))),
          runId
        );
        if (!ok) return false;
      }
      return false;
    },
    [isStale, sleepReal]
  );

  const waitForTarget = useCallback(
    async (
      sel: CursorTargetSelector,
      runId: number,
      maxWaitMs = 1100
    ): Promise<HTMLElement | null> => {
      const start = performance.now();
      while (!isStale(runId)) {
        const root = phoneContainerRef.current;
        if (root) {
          const found = findTargetElement(root, sel);
          if (found) return found;
        }
        if (performance.now() - start > maxWaitMs) return null;
        const ok = await sleepReal(70, runId);
        if (!ok) return null;
      }
      return null;
    },
    [isStale, phoneContainerRef, sleepReal]
  );

  const animateScroll = useCallback(
    (deltaY: number, durationMs: number, runId: number) =>
      new Promise<boolean>((resolve) => {
        const root = phoneContainerRef.current;
        const scroller = root ? getPreferredScrollContainer(root) : null;
        if (!scroller || isStale(runId)) {
          resolve(!isStale(runId));
          return;
        }
        const startTop = scroller.scrollTop;
        const targetTop = Math.max(
          0,
          Math.min(scroller.scrollHeight - scroller.clientHeight, startTop + deltaY)
        );
        const scaledDur = Math.max(140, durationMs / Math.max(0.25, speedRef.current));
        const startAt = performance.now();

        const step = (now: number) => {
          if (isStale(runId)) {
            resolve(false);
            return;
          }
          const t = Math.min(1, (now - startAt) / scaledDur);
          const eased = 1 - Math.pow(1 - t, 3);
          scroller.scrollTop = startTop + (targetTop - startTop) * eased;
          if (t < 1) {
            const raf = window.requestAnimationFrame(step);
            rafsRef.current.add(raf);
          } else {
            resolve(true);
          }
        };

        const raf = window.requestAnimationFrame(step);
        rafsRef.current.add(raf);
      }),
    [isStale, phoneContainerRef]
  );

  const moveCursorToElement = useCallback(
    async (el: HTMLElement, moveMs: number, runId: number): Promise<boolean> => {
      const container = phoneContainerRef.current;
      if (!container || isStale(runId)) return false;

      const scroller = getPreferredScrollContainer(container);
      if (scroller && scroller.contains(el)) {
        const er = el.getBoundingClientRect();
        const sr = scroller.getBoundingClientRect();
        if (er.top < sr.top + 16 || er.bottom > sr.bottom - 16) {
          el.scrollIntoView({ behavior: 'auto', block: 'center' });
          await sleepReal(100, runId);
          if (isStale(runId)) return false;
        }
      }

      const { x, y } = getUnscaledCenter(container, el);
      const scaledMoveMs = Math.max(130, moveMs / Math.max(0.25, speedRef.current));
      setCursorState((prev) => ({
        ...prev,
        visible: true,
        x,
        y,
        moveDurationMs: scaledMoveMs,
        isPressed: false,
      }));
      return sleepReal(scaledMoveMs + 45, runId);
    },
    [isStale, phoneContainerRef, sleepReal]
  );

  const executeScheduledAction = useCallback(
    async (
      sched: ScheduledBanksAction,
      getClockMs: () => number,
      runId: number
    ): Promise<boolean> => {
      if (isStale(runId)) return false;
      const { action } = sched;

      if (action.type === 'jump') {
        jumpRef.current(action.screen);
        return waitUntilClockMs(sched.endMs, getClockMs, runId);
      }

      if (action.type === 'wait') {
        return waitUntilClockMs(sched.endMs, getClockMs, runId);
      }

      if (action.type === 'scroll') {
        const ok = await animateScroll(action.deltaY, sched.scrollDurationMs || 550, runId);
        if (!ok) return false;
        return waitUntilClockMs(sched.endMs, getClockMs, runId);
      }

      const el = await waitForTarget(
        action.target,
        runId,
        action.optional ? 600 : 1100
      );
      if (isStale(runId)) return false;
      if (!el) return waitUntilClockMs(sched.endMs, getClockMs, runId);

      const moved = await moveCursorToElement(el, sched.moveMs || 420, runId);
      if (!moved) return false;

      if (action.type === 'tap') {
        rippleCounterRef.current += 1;
        setCursorState((prev) => ({
          ...prev,
          isPressed: true,
          rippleKey: rippleCounterRef.current,
        }));
        const ok = await sleepScaled(120, runId);
        if (!ok) return false;
        setCursorState((prev) => ({ ...prev, isPressed: false }));
        if (!isStale(runId)) {
          el.click();
        }
        return waitUntilClockMs(sched.endMs, getClockMs, runId);
      }

      if (action.type === 'hold') {
        rippleCounterRef.current += 1;
        setCursorState((prev) => ({
          ...prev,
          isHolding: true,
          isPressed: true,
          rippleKey: rippleCounterRef.current,
        }));
        const ok = await sleepScaled(sched.holdMs || action.holdMs, runId);
        if (!ok) return false;
        setCursorState((prev) => ({
          ...prev,
          isHolding: false,
          isPressed: false,
        }));
        if (!isStale(runId)) {
          el.click();
        }
        return waitUntilClockMs(sched.endMs, getClockMs, runId);
      }

      if (action.type === 'type') {
        if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
          return waitUntilClockMs(sched.endMs, getClockMs, runId);
        }
        rippleCounterRef.current += 1;
        setCursorState((prev) => ({
          ...prev,
          isPressed: true,
          rippleKey: rippleCounterRef.current,
        }));
        const ok = await sleepScaled(100, runId);
        if (!ok) return false;
        setCursorState((prev) => ({ ...prev, isPressed: false }));
        el.focus({ preventScroll: true });
        if (action.clearFirst) {
          setNativeInputValue(el, '');
          const clearedOk = await sleepScaled(100, runId);
          if (!clearedOk) return false;
        }
        let current = action.clearFirst ? '' : el.value;
        const textToType = action.valueByLocale
          ? action.valueByLocale[phoneLocaleRef.current] ?? action.valueByLocale[langRef.current]
          : (action.value ?? '');
        const charDelay = Math.max(22, sched.charMs || action.charMs || 44);
        for (const ch of textToType) {
          if (isStale(runId)) return false;
          current += ch;
          setNativeInputValue(el, current);
          const typedOk = await sleepScaled(charDelay, runId);
          if (!typedOk) return false;
        }
        return waitUntilClockMs(sched.endMs, getClockMs, runId);
      }

      return true;
    },
    [animateScroll, isStale, moveCursorToElement, sleepScaled, waitForTarget, waitUntilClockMs]
  );

  const playFromChapter = useCallback(
    async (startCard: number, startFraction = 0) => {
      if (!enabledRef.current) return;
      stopImmediately({ resetFraction: false });
      const runId = runIdRef.current;

      let chapterIdx = Math.max(
        0,
        BANKS_TOUR_CHAPTERS.findIndex((c) => c.card === startCard)
      );
      let nextFraction = Math.max(0, Math.min(0.96, startFraction));

      while (!isStale(runId)) {
        const chapter = BANKS_TOUR_CHAPTERS[chapterIdx];
        const lang = langRef.current;
        const durationsArr = durationsRef.current[lang];
        let chapterDurationMs =
          durationsArr[chapter.card - 1] ||
          Math.round(BANKS_AUDIO_FALLBACK_SEC[lang][chapter.card - 1] * 1000);
        const chapterStartGlobalMs = getBanksChapterStartMsFromMap(
          chapter.card,
          durationsArr
        );

        activeChapterRef.current = chapter.card;
        chapterFractionRef.current = nextFraction;

        // Preload next chapter immediately in background
        const els = ensureAudioElements();
        const url = getBanksAudioUrl(lang, chapter.card);
        let audioEnded = false;
        let audioErrored = failedUrlsRef.current.has(url);
        let audioPlaying = false;

        // Track wall-clock fallback synced to playback speed
        let fallbackMs = nextFraction * chapterDurationMs;
        let lastWallAt = performance.now();

        const getClockMs = () => {
          if (audioPlaying && primaryAudioRef.current) {
            return primaryAudioRef.current.currentTime * 1000;
          }
          const now = performance.now();
          fallbackMs += Math.min(250, now - lastWallAt) * speedRef.current;
          lastWallAt = now;
          return fallbackMs;
        };

        let resolveAudioEnd: (() => void) | null = null;
        const audioEndPromise = new Promise<void>((res) => {
          resolveAudioEnd = res;
        });

        // Start audio playback immediately (or queue instant gesture resume if blocked on cold reload)
        if (els && !audioErrored) {
          const audio = els.primary;
          const isSameSrc = audio.src && audio.src.endsWith(url);
          if (!isSameSrc) {
            audio.src = url;
            audio.preload = 'auto';
          }
          applyAudioSettings(audio, speedRef.current, mutedRef.current, volumeRef.current);

          const seekToOffset = (offsetMs?: number) => {
            if (isStale(runId)) return;
            const realDur = Number.isFinite(audio.duration) && audio.duration > 0.5
              ? audio.duration
              : chapterDurationMs / 1000;
            const realDurMs = Math.round(realDur * 1000);
            if (realDurMs !== chapterDurationMs) {
              chapterDurationMs = realDurMs;
              const idx = chapter.card - 1;
              setDurationsMap((prev) => {
                if (prev[lang][idx] === realDurMs) return prev;
                const copy = [...prev[lang]];
                copy[idx] = realDurMs;
                return { ...prev, [lang]: copy };
              });
            }
            const targetSec =
              offsetMs !== undefined
                ? Math.max(0, Math.min(realDur - 0.1, offsetMs / 1000))
                : Math.max(0, Math.min(realDur - 0.1, nextFraction * realDur));
            try {
              if (Math.abs(audio.currentTime - targetSec) > 0.15) {
                audio.currentTime = targetSec;
              }
            } catch {
              // ignore seek before ready
            }
          };

          if (audio.readyState >= 1) {
            seekToOffset();
          } else {
            audio.onloadedmetadata = () => {
              audio.onloadedmetadata = null;
              seekToOffset();
            };
          }

          audio.onended = () => {
            if (isStale(runId)) return;
            audioEnded = true;
            audioPlaying = false;
            pendingAudioResumeRef.current = null;
            resolveAudioEnd?.();
          };

          audio.onerror = () => {
            if (isStale(runId)) return;
            if (!warnedUrlsRef.current.has(url)) {
              warnedUrlsRef.current.add(url);
              console.warn(`[Banks audio] Failed to play ${url}; continuing silently.`);
            }
            failedUrlsRef.current.add(url);
            audioErrored = true;
            audioPlaying = false;
            pendingAudioResumeRef.current = null;
            lastWallAt = performance.now();
            resolveAudioEnd?.();
          };

          const attemptPlay = (isGestureResume = false) => {
            if (isStale(runId) || audioEnded || audioErrored) return;
            if (isGestureResume) {
              const syncMs = getClockMs();
              if (audio.readyState >= 1) {
                seekToOffset(syncMs);
              }
            }
            try {
              const p = audio.play();
              if (p && typeof p.then === 'function') {
                p.then(() => {
                  if (isStale(runId)) {
                    audio.pause();
                    return;
                  }
                  audioUnlockedRef.current = true;
                  pendingAudioResumeRef.current = null;
                  audioPlaying = true;
                  if ((isGestureResume || nextFraction > 0.01) && audio.readyState >= 1 && !isGestureResume) {
                    seekToOffset();
                  }
                }).catch((err: unknown) => {
                  if (isStale(runId)) return;
                  const name = err instanceof Error ? err.name : '';
                  if (name === 'AbortError') return;
                  audioPlaying = false;
                  lastWallAt = performance.now();
                  if (name === 'NotAllowedError') {
                    pendingAudioResumeRef.current = () => attemptPlay(true);
                  } else if (!warnedUrlsRef.current.has(url)) {
                    warnedUrlsRef.current.add(url);
                    console.warn(`[Banks audio] Playback unavailable for ${url}; continuing silently.`);
                  }
                });
              } else {
                audioPlaying = true;
                pendingAudioResumeRef.current = null;
              }
            } catch {
              audioPlaying = false;
              lastWallAt = performance.now();
            }
          };

          attemptPlay(false);
        }

        // Preload the next chapter right after starting current
        preloadNextChapter(chapter.card, lang);

        // Compute natural-pacing timeline scaled to exact chapter audio duration
        const timeline = buildScaledChapterTimeline(chapter, chapterDurationMs);
        const startOffsetMs = nextFraction * chapterDurationMs;
        let startIndex = 0;
        if (nextFraction > 0.01) {
          const idx = timeline.findIndex((s) => s.endMs > startOffsetMs);
          startIndex = idx >= 0 ? idx : timeline.length;
        }

        // Update UI clock & fraction smoothly while this chapter runs
        if (clockIntervalRef.current !== null) {
          window.clearInterval(clockIntervalRef.current);
        }
        elapsedCbRef.current(Math.round(chapterStartGlobalMs + startOffsetMs));
        clockIntervalRef.current = window.setInterval(() => {
          if (isStale(runId)) return;
          const nowMs = Math.max(0, Math.min(chapterDurationMs, getClockMs()));
          chapterFractionRef.current =
            chapterDurationMs > 0 ? Math.min(1, nowMs / chapterDurationMs) : 0;
          elapsedCbRef.current(Math.round(chapterStartGlobalMs + nowMs));
        }, 100);

        // Reset fraction after starting so subsequent chapters start from 0%
        nextFraction = 0;

        for (let i = startIndex; i < timeline.length; i++) {
          if (isStale(runId) || audioEnded) break;
          const ok = await executeScheduledAction(timeline[i], getClockMs, runId);
          if (!ok || isStale(runId)) return;
        }

        // Hold cleanly until audio narration finishes (or fallback duration hits)
        if (!isStale(runId) && !audioEnded) {
          if (audioPlaying) {
            const safetyMs =
              Math.max(
                400,
                (chapterDurationMs - getClockMs() + 900) / Math.max(0.25, speedRef.current)
              );
            await Promise.race([audioEndPromise, sleepReal(safetyMs, runId)]);
          } else {
            await waitUntilClockMs(chapterDurationMs, getClockMs, runId, () => audioEnded);
          }
        }

        if (clockIntervalRef.current !== null) {
          window.clearInterval(clockIntervalRef.current);
          clockIntervalRef.current = null;
        }

        if (isStale(runId)) return;

        chapterFractionRef.current = 1;
        elapsedCbRef.current(chapterStartGlobalMs + chapterDurationMs);

        if (chapterIdx < BANKS_TOUR_CHAPTERS.length - 1) {
          // Short natural gap (~0.4 s) between chapters
          const gapOk = await sleepReal(INTER_CHAPTER_GAP_MS, runId);
          if (!gapOk) return;
          chapterIdx += 1;
          chapterFractionRef.current = 0;
        } else if (loopRef.current) {
          const gapOk = await sleepReal(INTER_CHAPTER_GAP_MS, runId);
          if (!gapOk) return;
          resetRef.current();
          elapsedCbRef.current(0);
          chapterIdx = 0;
          chapterFractionRef.current = 0;
        } else {
          pausePrimaryAudio();
          chapterFractionRef.current = 0;
          elapsedCbRef.current(getBanksTotalMsFromMap(durationsRef.current[langRef.current]));
          setCursorState((prev) => ({
            ...prev,
            visible: false,
            isPressed: false,
            isHolding: false,
          }));
          setIsPlaying(false);
          return;
        }
      }
    },
    [
      ensureAudioElements,
      executeScheduledAction,
      isStale,
      pausePrimaryAudio,
      preloadNextChapter,
      setIsPlaying,
      sleepReal,
      stopImmediately,
      waitUntilClockMs,
    ]
  );

  // Sync play/pause transitions cleanly
  useEffect(() => {
    if (!enabled) {
      stopImmediately({ resetFraction: true });
      return;
    }
    if (isPlaying) {
      const startFrac = chapterFractionRef.current >= 0.99 ? 0 : chapterFractionRef.current;
      playFromChapter(activeChapterRef.current, startFrac);
    } else {
      stopImmediately({ resetFraction: false });
    }
    return () => {
      stopImmediately({ resetFraction: false });
    };
  }, [enabled, isPlaying, playFromChapter, stopImmediately]);

  // Mid-chapter seamless language switch (EN <-> AR) keeping exact relative position
  useEffect(() => {
    if (!enabled) {
      prevAudioLangRef.current = audioLang;
      return;
    }
    if (prevAudioLangRef.current === audioLang) return;
    prevAudioLangRef.current = audioLang;

    const fraction = Math.max(0, Math.min(0.96, chapterFractionRef.current));
    const card = activeChapterRef.current;
    const newArr = durationsRef.current[audioLang];
    const newStart = getBanksChapterStartMsFromMap(card, newArr);
    const newDur = newArr[card - 1] || 0;
    elapsedCbRef.current(Math.round(newStart + fraction * newDur));

    if (isPlayingRef.current) {
      playFromChapter(card, fraction);
    }
  }, [audioLang, enabled, playFromChapter]);

  const selectChapter = useCallback(
    (card: number, keepPlaying: boolean) => {
      unlockAudio();
      stopImmediately({ resetFraction: true });
      const chapter =
        BANKS_TOUR_CHAPTERS.find((c) => c.card === card) || BANKS_TOUR_CHAPTERS[0];
      activeChapterRef.current = chapter.card;
      chapterFractionRef.current = 0;
      const arr = durationsRef.current[langRef.current];
      elapsedCbRef.current(getBanksChapterStartMsFromMap(chapter.card, arr));
      if (keepPlaying) {
        if (isPlayingRef.current) {
          playFromChapter(chapter.card, 0);
        } else {
          setIsPlaying(true);
        }
      } else {
        jumpRef.current(chapter.startScreen);
        setIsPlaying(false);
      }
    },
    [playFromChapter, setIsPlaying, stopImmediately, unlockAudio]
  );

  const replayChapter = useCallback(
    (card: number) => {
      unlockAudio();
      activeChapterRef.current = card;
      chapterFractionRef.current = 0;
      stopImmediately({ resetFraction: true });
      const chapter =
        BANKS_TOUR_CHAPTERS.find((c) => c.card === card) || BANKS_TOUR_CHAPTERS[0];
      const arr = durationsRef.current[langRef.current];
      elapsedCbRef.current(getBanksChapterStartMsFromMap(chapter.card, arr));
      if (isPlayingRef.current) {
        playFromChapter(chapter.card, 0);
      } else {
        jumpRef.current(chapter.startScreen);
      }
    },
    [playFromChapter, stopImmediately, unlockAudio]
  );

  const setActiveChapterHint = useCallback(
    (card: number, opts?: { resetFraction?: boolean }) => {
      activeChapterRef.current = Math.max(1, Math.min(7, card));
      if (opts?.resetFraction) {
        chapterFractionRef.current = 0;
      }
    },
    []
  );

  return {
    cursorState,
    stopImmediately,
    selectChapter,
    replayChapter,
    playFromChapter,
    setActiveChapterHint,
    unlockAudio,
    totalDurationMs,
    chapterDurationsMs: activeDurationsMs,
  };
}
