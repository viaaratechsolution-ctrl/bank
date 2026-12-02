import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Language } from '../../i18n/types';
import { DemoScreenId, LocalizedText } from '../demoTypes';
import { buildCoverageReport } from './tourCoverage';
import {
  TOUR_SCRIPT,
  estimateStepDurationMs,
  findNarrationForTourId,
  findStepIndexByCardAction,
  findStepIndexByChapter,
  getTotalTourDurationMs,
  getTourChaptersMeta,
} from './tourScript';
import {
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
  onPrepareChapterState: (card: number, action?: number) => void;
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
  onPrepareChapterState,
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

  const [status, setStatus] = useState<TourPlaybackStatus>(
    enabled && urlOptions.autoplay ? 'playing' : 'idle'
  );
  const [speed, setSpeed] = useState<TourSpeed>(initialSpeed);
  const [stepIndex, setStepIndex] = useState<number>(initialIndex);
  const [narrationVisible, setNarrationVisible] = useState<boolean>(true);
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
  const speedRef = useRef<TourSpeed>(initialSpeed);
  const langRef = useRef<Language>(lang);
  const stepIndexRef = useRef<number>(initialIndex);
  const statusRef = useRef<TourPlaybackStatus>(status);

  speedRef.current = speed;
  langRef.current = lang;
  stepIndexRef.current = stepIndex;
  statusRef.current = status;

  const chaptersMeta = useMemo(() => getTourChaptersMeta(), []);
  const totalDurationMs = useMemo(() => getTotalTourDurationMs(), []);

  const sleep = useCallback((ms: number, runId: number): Promise<boolean> => {
    if (ms <= 0) return Promise.resolve(runIdRef.current === runId);
    return new Promise((resolve) => {
      window.setTimeout(() => {
        resolve(runIdRef.current === runId);
      }, ms);
    });
  }, []);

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
            resolve(false);
            return;
          }
          const tNorm = Math.min(1, (now - startTime) / durationMs);
          // Ease in-out cubic
          const eased =
            tNorm < 0.5
              ? 4 * tNorm * tNorm * tNorm
              : 1 - Math.pow(-2 * tNorm + 2, 3) / 2;
          container.scrollTop = startTop + delta * eased;
          if (tNorm >= 1) {
            resolve(true);
            return;
          }
          window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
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

  const executeSequenceFrom = useCallback(
    async (startIdx: number) => {
      if (!enabled) return;
      const runId = ++runIdRef.current;
      setStatus('playing');
      setUserNarration(null);

      let idx = startIdx;

      while (runIdRef.current === runId) {
        if (idx >= TOUR_SCRIPT.length) {
          if (urlOptions.coverage) {
            setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
            setStatus('completed');
            return;
          }
          // Brief completion pause, then silently reset demo and restart from step 0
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

        // Step 1: Narration cross-fade appears ~300ms BEFORE action executes
        setNarrationVisible(true);
        const leadMs = Math.max(80, Math.round((step.leadMs ?? 300) / speedRef.current));
        const okLead = await sleep(leadMs, runId);
        if (!okLead) return;

        // Step 2: Locate target element inside .demo-phone
        const targetEl = await waitForTarget(step.target, runId);
        if (runIdRef.current !== runId) return;

        if (!targetEl) {
          // If element genuinely missing in edge cases, still advance smoothly
          const okSkip = await sleep(350 / speedRef.current, runId);
          if (!okSkip) return;
          idx += 1;
          continue;
        }

        // Step 3: Ensure target is visible inside its scroll container (unless explicit scroll step)
        if (step.kind !== 'scroll') {
          const okScroll = await ensureElementVisible(targetEl, step.scrollContainer, runId);
          if (!okScroll) return;
        }

        // Step 4: Move cursor cleanly to target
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

        const moveMs = Math.max(90, Math.round(400 / speedRef.current));
        const okMove = await sleep(moveMs, runId);
        if (!okMove) return;

        // Re-measure right before clicking in case scroll/animation settled
        const freshCoords = computePhoneCoords(targetEl);
        if (freshCoords) {
          setCursor((prev) => ({
            ...prev,
            visible: true,
            x: freshCoords.x,
            y: freshCoords.y,
          }));
        }

        // Step 5: Perform the real simulated action on the DOM element
        if (step.kind === 'tap') {
          setCursor((prev) => ({
            ...prev,
            isPressed: true,
            rippleTick: prev.rippleTick + 1,
          }));
          targetEl.click();
          const okPress = await sleep(Math.max(40, Math.round(140 / speedRef.current)), runId);
          if (!okPress) return;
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
          if (runIdRef.current !== runId) return;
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
            if (runIdRef.current !== runId) return;
            if (ci === typoAt && step.typoChars) {
              const decoy = langRef.current === 'ar' ? 'سص' : 'zx';
              for (let ti = 0; ti < step.typoChars; ti++) {
                currentStr += decoy[ti % decoy.length];
                setNativeInputValue(inputEl, currentStr);
                const okT = await sleep(perCharMs * 1.2, runId);
                if (!okT) return;
              }
              const okPause = await sleep(130 / speedRef.current, runId);
              if (!okPause) return;
              for (let ti = 0; ti < step.typoChars; ti++) {
                currentStr = currentStr.slice(0, -1);
                setNativeInputValue(inputEl, currentStr);
                const okBs = await sleep(perCharMs * 1.1, runId);
                if (!okBs) return;
              }
            }
            currentStr += chars[ci];
            setNativeInputValue(inputEl, currentStr);
            const okChar = await sleep(perCharMs, runId);
            if (!okChar) return;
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
          if (runIdRef.current !== runId) return;
          const val = typeof step.value === 'string' ? step.value : '';
          setNativeSelectValue(selectEl, val);
          await sleep(Math.max(40, Math.round(160 / speedRef.current)), runId);
          if (runIdRef.current !== runId) return;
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
          if (!okScr) return;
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
          if (!okHold) return;
          targetEl.dispatchEvent(
            new PointerEvent('pointerup', {
              bubbles: true,
              cancelable: true,
              pointerType: 'mouse',
              isPrimary: true,
            })
          );
          setCursor((prev) => ({ ...prev, isPressed: false, isHolding: false }));
        } else if (step.kind === 'wait') {
          // Reading pause while cursor gently indicates inspected section
        }

        // Step 6: Mark inventory items exercised at runtime
        recordCoverage(step);

        // Step 7: Reading / observation delay after action
        const postDelay = Math.max(120, Math.round(step.delay / speedRef.current));
        const okPost = await sleep(postDelay, runId);
        if (!okPost) return;

        idx += 1;
      }
    },
    [
      animateScroll,
      computePhoneCoords,
      enabled,
      ensureElementVisible,
      onResetDemoSilent,
      phoneRef,
      recordCoverage,
      sleep,
      urlOptions.coverage,
      waitForTarget,
    ]
  );

  // Start / restart automatically when mounted or URL options dictate autoplay
  useEffect(() => {
    if (!enabled) {
      runIdRef.current += 1;
      setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
      return;
    }

    if (!urlOptions.autoplay) {
      setStatus('paused');
      return;
    }

    const startStep = TOUR_SCRIPT[initialIndex] || TOUR_SCRIPT[0];
    onResetDemoSilent();
    if (startStep.card > 1 || startStep.action > 1) {
      onPrepareChapterState(startStep.card, startStep.action);
    }

    const startTimer = window.setTimeout(
      () => {
        void executeSequenceFrom(initialIndex);
      },
      urlOptions.coverage ? 220 : 550
    );

    return () => {
      window.clearTimeout(startTimer);
      runIdRef.current += 1;
    };
    // Only run on initial enable / URL target changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, initialIndex, urlOptions.autoplay, urlOptions.coverage]);

  const pauseTour = useCallback(() => {
    runIdRef.current += 1;
    setStatus('paused');
    setCursor((c) => ({ ...c, visible: false, isPressed: false, isHolding: false }));
  }, []);

  const playOrPause = useCallback(() => {
    if (statusRef.current === 'playing') {
      pauseTour();
      return;
    }
    const resumeIdx =
      statusRef.current === 'completed' ? 0 : stepIndexRef.current;
    if (statusRef.current === 'completed') {
      onResetDemoSilent();
    }
    void executeSequenceFrom(resumeIdx);
  }, [executeSequenceFrom, onResetDemoSilent, pauseTour]);

  const resumeTour = useCallback(() => {
    const step = TOUR_SCRIPT[stepIndexRef.current] || TOUR_SCRIPT[0];
    onResetDemoSilent();
    if (step.card > 1 || step.action > 1) {
      onPrepareChapterState(step.card, step.action);
    }
    window.setTimeout(() => {
      void executeSequenceFrom(stepIndexRef.current);
    }, 180);
  }, [executeSequenceFrom, onPrepareChapterState, onResetDemoSilent]);

  const restartTour = useCallback(() => {
    runIdRef.current += 1;
    exercisedRef.current = new Map();
    setExercisedSnapshot(new Map());
    onResetDemoSilent();
    setStepIndex(0);
    window.setTimeout(() => {
      void executeSequenceFrom(0);
    }, 220);
  }, [executeSequenceFrom, onResetDemoSilent]);

  const jumpToChapter = useCallback(
    (cardNumber: number) => {
      const clamped = Math.max(1, Math.min(7, cardNumber));
      const targetIdx = findStepIndexByChapter(clamped);
      runIdRef.current += 1;
      onResetDemoSilent();
      if (clamped > 1) {
        onPrepareChapterState(clamped, 1);
      }
      setStepIndex(targetIdx);
      window.setTimeout(() => {
        void executeSequenceFrom(targetIdx);
      }, 200);
    },
    [executeSequenceFrom, onPrepareChapterState, onResetDemoSilent]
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

  const handleUserPhoneInteraction = useCallback((target: EventTarget | null) => {
    if (!enabled) return;
    if (statusRef.current === 'playing') {
      runIdRef.current += 1;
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
  }, [enabled]);

  const currentStep = TOUR_SCRIPT[stepIndex] || TOUR_SCRIPT[0];
  const activeCard = userNarration ? userNarration.card : currentStep.card;
  const activeNarrationText = userNarration ? userNarration.text : currentStep.text;
  const activeChapterMeta =
    chaptersMeta.find((c) => c.card === currentStep.card) || chaptersMeta[0];

  const elapsedMs = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < stepIndex; i++) {
      sum += estimateStepDurationMs(TOUR_SCRIPT[i]);
    }
    return sum;
  }, [stepIndex]);

  const coverageReport = useMemo(() => {
    if (!urlOptions.coverage) return null;
    return buildCoverageReport(exercisedSnapshot, TOUR_SCRIPT);
  }, [exercisedSnapshot, urlOptions.coverage]);

  return {
    enabled,
    status,
    speed,
    setSpeed,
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
    jumpToChapter,
    prevChapter,
    nextChapter,
    handleUserPhoneInteraction,
  };
}
