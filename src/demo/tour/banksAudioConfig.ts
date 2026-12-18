import { BanksTourAction, BanksTourChapterScript } from './banksTourScript';

export type BanksAudioLang = 'en' | 'ar';

export type BanksChapterDurationsMap = Record<BanksAudioLang, number[]>;

/**
 * Measured fallback durations in seconds (used immediately before metadata
 * loads or if an audio file fails to load).
 */
export const BANKS_AUDIO_FALLBACK_SEC: Record<BanksAudioLang, readonly number[]> = {
  en: [27.6, 16.9, 21.4, 20.1, 18.4, 21.6, 20.5],
  ar: [33.4, 22.3, 25.3, 25.8, 23.1, 27.2, 23.4],
};

export function createInitialBanksDurationsMs(): BanksChapterDurationsMap {
  return {
    en: BANKS_AUDIO_FALLBACK_SEC.en.map((s) => Math.round(s * 1000)),
    ar: BANKS_AUDIO_FALLBACK_SEC.ar.map((s) => Math.round(s * 1000)),
  };
}

export function getBanksAudioUrl(lang: BanksAudioLang, card: number): string {
  const clamped = Math.max(1, Math.min(7, Math.round(card)));
  return `/audio/banks/${lang}/ch${clamped}.mp3`;
}

export function setAudioPreservesPitch(audio: HTMLAudioElement, value = true): void {
  const anyAudio = audio as HTMLAudioElement & {
    preservesPitch?: boolean;
    mozPreservesPitch?: boolean;
    webkitPreservesPitch?: boolean;
  };
  try {
    if ('preservesPitch' in anyAudio) anyAudio.preservesPitch = value;
    if ('mozPreservesPitch' in anyAudio) anyAudio.mozPreservesPitch = value;
    if ('webkitPreservesPitch' in anyAudio) anyAudio.webkitPreservesPitch = value;
  } catch {
    // ignore browser restrictions on non-standard pitch flags
  }
}

export interface ScheduledBanksAction {
  action: BanksTourAction;
  startMs: number;
  endMs: number;
  mechanicalMs: number;
  moveMs: number;
  holdMs: number;
  charMs: number;
  scrollDurationMs: number;
  pauseMs: number;
  /** Weight indicating how natural it feels to absorb extra narration time here. */
  pauseWeight: number;
}

function estimateActionTiming(action: BanksTourAction): {
  mechanicalMs: number;
  moveMs: number;
  holdMs: number;
  charMs: number;
  scrollDurationMs: number;
  basePauseMs: number;
  pauseWeight: number;
} {
  if (action.type === 'jump') {
    const pause = action.waitMs ?? 600;
    return {
      mechanicalMs: 120,
      moveMs: 0,
      holdMs: 0,
      charMs: 0,
      scrollDurationMs: 0,
      basePauseMs: pause,
      pauseWeight: Math.max(0.8, pause / 600),
    };
  }
  if (action.type === 'wait') {
    return {
      mechanicalMs: 0,
      moveMs: 0,
      holdMs: 0,
      charMs: 0,
      scrollDurationMs: 0,
      basePauseMs: action.ms,
      pauseWeight: 1.5,
    };
  }
  if (action.type === 'scroll') {
    const dur = action.durationMs ?? 550;
    const pause = action.afterMs ?? 350;
    return {
      mechanicalMs: dur,
      moveMs: 0,
      holdMs: 0,
      charMs: 0,
      scrollDurationMs: dur,
      basePauseMs: pause,
      pauseWeight: Math.max(0.6, pause / 600),
    };
  }
  const moveMs = action.moveMs ?? 480;
  if (action.type === 'tap') {
    const pause = action.afterMs ?? 650;
    // Slightly emphasize pauses after viewing results / sheets opening
    const isReadingPause = pause >= 950;
    return {
      mechanicalMs: moveMs + 190,
      moveMs,
      holdMs: 0,
      charMs: 0,
      scrollDurationMs: 0,
      basePauseMs: pause,
      pauseWeight: isReadingPause ? (pause / 600) * 1.45 : pause / 600,
    };
  }
  if (action.type === 'hold') {
    const pause = action.afterMs ?? 900;
    return {
      mechanicalMs: moveMs + action.holdMs + 60,
      moveMs,
      holdMs: action.holdMs,
      charMs: 0,
      scrollDurationMs: 0,
      basePauseMs: pause,
      pauseWeight: Math.max(1.2, (pause / 600) * 1.3),
    };
  }
  // type
  const charMs = action.charMs ?? 44;
  const typingMs = action.value.length * charMs + (action.clearFirst ? 120 : 0);
  const pause = action.afterMs ?? 450;
  return {
    mechanicalMs: moveMs + 170 + typingMs,
    moveMs,
    holdMs: 0,
    charMs,
    scrollDurationMs: 0,
    basePauseMs: pause,
    pauseWeight: Math.max(0.6, pause / 600),
  };
}

/**
 * Scales a chapter's action timeline to match the exact audio duration in ms
 * while keeping taps, moves, and typing at natural human speeds:
 * - When audio is longer: extra time is added to natural reading pauses
 *   (after sheets open / results update), not by slowing down typing or taps.
 * - When audio is shorter: pauses compress first down to a readable floor;
 *   only if still over budget do move/scroll/typing speeds scale mildly with
 *   safe human lower bounds.
 */
export function buildScaledChapterTimeline(
  chapter: BanksTourChapterScript,
  targetDurationMs: number
): ScheduledBanksAction[] {
  const safeTarget = Math.max(2500, targetDurationMs);
  const raw = chapter.actions.map((action) => ({
    action,
    ...estimateActionTiming(action),
  }));

  // Leave a subtle ~250ms breath after the last action before audio ends
  const usableTarget = Math.max(2000, safeTarget - 250);

  const totalMechanical = raw.reduce((s, r) => s + r.mechanicalMs, 0);
  const totalBasePause = raw.reduce((s, r) => s + r.basePauseMs, 0);
  const baseTotal = totalMechanical + totalBasePause;

  let moveMsList = raw.map((r) => r.moveMs);
  let holdMsList = raw.map((r) => r.holdMs);
  let charMsList = raw.map((r) => r.charMs);
  let scrollMsList = raw.map((r) => r.scrollDurationMs);
  let mechList = raw.map((r) => r.mechanicalMs);
  let pauseList = raw.map((r) => r.basePauseMs);

  if (usableTarget >= baseTotal) {
    // Extra time: absorb purely into weighted pauses so cursor speed stays natural
    const slack = usableTarget - baseTotal;
    const totalWeight = raw.reduce((s, r) => s + r.pauseWeight, 0) || raw.length;
    pauseList = raw.map((r) => r.basePauseMs + slack * (r.pauseWeight / totalWeight));
  } else {
    // Need to tighten: compress pauses first while keeping a readable 220ms floor
    const minPauseList = raw.map((r) => Math.min(r.basePauseMs, r.action.type === 'wait' ? 200 : 220));
    const minPauseSum = minPauseList.reduce((s, v) => s + v, 0);
    const pauseDeficit = baseTotal - usableTarget;
    const compressiblePause = Math.max(0, totalBasePause - minPauseSum);

    if (compressiblePause >= pauseDeficit && compressiblePause > 0) {
      const keepRatio = 1 - pauseDeficit / compressiblePause;
      pauseList = raw.map((r, i) =>
        minPauseList[i] + (r.basePauseMs - minPauseList[i]) * keepRatio
      );
    } else {
      pauseList = minPauseList;
      // Still slightly over: mildly scale mechanical times with natural lower bounds
      const remainingBudget = Math.max(1000, usableTarget - minPauseSum);
      const mechScale =
        totalMechanical > 0 ? Math.max(0.55, Math.min(1, remainingBudget / totalMechanical)) : 1;

      moveMsList = raw.map((r) => (r.moveMs > 0 ? Math.max(190, Math.round(r.moveMs * mechScale)) : 0));
      holdMsList = raw.map((r) => (r.holdMs > 0 ? Math.max(420, Math.round(r.holdMs * mechScale)) : 0));
      charMsList = raw.map((r) => (r.charMs > 0 ? Math.max(24, Math.round(r.charMs * mechScale)) : 0));
      scrollMsList = raw.map((r) =>
        r.scrollDurationMs > 0 ? Math.max(240, Math.round(r.scrollDurationMs * mechScale)) : 0
      );
      mechList = raw.map((r, i) => {
        if (r.action.type === 'jump') return 100;
        if (r.action.type === 'wait') return 0;
        if (r.action.type === 'scroll') return scrollMsList[i];
        if (r.action.type === 'tap') return moveMsList[i] + 150;
        if (r.action.type === 'hold') return moveMsList[i] + holdMsList[i] + 50;
        return (
          moveMsList[i] +
          140 +
          r.action.value.length * charMsList[i] +
          (r.action.clearFirst ? 100 : 0)
        );
      });
    }
  }

  let cursor = 0;
  return raw.map((r, i) => {
    const startMs = Math.round(cursor);
    const stepTotal = Math.max(120, mechList[i] + pauseList[i]);
    const endMs = Math.round(cursor + stepTotal);
    cursor += stepTotal;
    return {
      action: r.action,
      startMs,
      endMs,
      mechanicalMs: Math.round(mechList[i]),
      moveMs: Math.round(moveMsList[i]),
      holdMs: Math.round(holdMsList[i]),
      charMs: Math.round(charMsList[i]),
      scrollDurationMs: Math.round(scrollMsList[i]),
      pauseMs: Math.round(pauseList[i]),
      pauseWeight: r.pauseWeight,
    };
  });
}

export function getBanksChapterStartMsFromMap(
  card: number,
  durationsMs: readonly number[]
): number {
  let acc = 0;
  for (let i = 0; i < Math.min(card - 1, durationsMs.length); i++) {
    acc += durationsMs[i];
  }
  return acc;
}

export function getBanksTotalMsFromMap(durationsMs: readonly number[]): number {
  return durationsMs.reduce((sum, d) => sum + d, 0);
}
