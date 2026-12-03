import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Pause,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { TOUR_SCRIPT, chapterCues } from '../demo/tour/tourScript';
import {
  AudioNarrationLang,
  ChapterCueEntry,
  ChapterCueMap,
  TourSpeed,
} from '../demo/tour/tourTypes';
import { useLanguage } from '../i18n/LanguageContext';

const STORAGE_KEY = 'viaara_cue_editor_draft_v1';
const SPEEDS: TourSpeed[] = [0.75, 1, 1.5, 2];

const CHAPTER_LABELS: Record<1 | 2 | 3 | 4 | 5 | 6 | 7, { en: string; ar: string }> = {
  1: { en: 'Home & Overview', ar: 'الرئيسية والملخص' },
  2: { en: 'Tasks & Branches', ar: 'المهام والفروع' },
  3: { en: 'Task Details', ar: 'تفاصيل المهمة' },
  4: { en: 'Create Task', ar: 'إنشاء مهمة' },
  5: { en: 'My Tasks', ar: 'مهامي' },
  6: { en: 'Team Chat', ar: 'دردشة الفريق' },
  7: { en: 'Performance & Alerts', ar: 'الأداء والتنبيهات' },
};

function cloneCueMaps(): Record<AudioNarrationLang, ChapterCueMap> {
  return {
    ar: cloneSingleMap(chapterCues.ar),
    en: cloneSingleMap(chapterCues.en),
  };
}

function cloneSingleMap(map: ChapterCueMap): ChapterCueMap {
  const out = {} as ChapterCueMap;
  for (const k of [1, 2, 3, 4, 5, 6, 7] as const) {
    out[k] = {
      ...map[k],
      cues: map[k].cues.map((c) => ({ ...c })),
    };
  }
  return out;
}

function roundTwo(n: number): number {
  return Math.round(n * 100) / 100;
}

function formatClockPrecise(sec: number): string {
  const safe = Math.max(0, sec);
  const mins = Math.floor(safe / 60);
  const rem = safe - mins * 60;
  return `${mins}:${rem.toFixed(1).padStart(4, '0')}`;
}

function recomputeEndTimes(cues: ChapterCueEntry[], durationSec: number): ChapterCueEntry[] {
  return cues.map((cue, idx) => {
    const next = cues[idx + 1];
    const computedEnd = next
      ? Math.max(cue.startSec, roundTwo(next.startSec - 0.35))
      : durationSec;
    return {
      ...cue,
      startSec: roundTwo(cue.startSec),
      endSec: roundTwo(Math.min(durationSec, Math.max(cue.startSec, computedEnd))),
    };
  });
}

function serializeChapterMapToTs(lang: AudioNarrationLang, map: ChapterCueMap): string {
  const varName = lang === 'en' ? 'englishChapterCues' : 'arabicChapterCues';
  const lines: string[] = [`const ${varName}: ChapterCueMap = {`];
  for (const card of [1, 2, 3, 4, 5, 6, 7] as const) {
    const sheet = map[card];
    const normalizedCues = recomputeEndTimes(sheet.cues, sheet.durationSec);
    lines.push(`  ${card}: {`);
    lines.push(`    card: ${sheet.card},`);
    lines.push(`    audioSrc: '${sheet.audioSrc}',`);
    lines.push(`    durationSec: ${sheet.durationSec},`);
    lines.push(`    rawSilenceCount: ${sheet.rawSilenceCount},`);
    lines.push(`    actionCount: ${sheet.actionCount},`);
    lines.push(`    cues: [`);
    for (const c of normalizedCues) {
      lines.push(
        `      { stepId: '${c.stepId}', action: ${c.action}, startSec: ${c.startSec}, endSec: ${c.endSec} },`
      );
    }
    lines.push(`    ],`);
    lines.push(`  },`);
  }
  lines.push(`};`);
  return lines.join('\n');
}

export const CueEditorPage: React.FC = () => {
  const { lang: siteLang } = useLanguage();
  const [editLang, setEditLang] = useState<AudioNarrationLang>(() =>
    siteLang === 'ar' ? 'ar' : 'en'
  );
  const [activeCard, setActiveCard] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [cueMaps, setCueMaps] = useState<Record<AudioNarrationLang, ChapterCueMap>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<Record<AudioNarrationLang, ChapterCueMap>>;
          const base = cloneCueMaps();
          if (parsed.en && parsed.en[1]?.cues?.length) base.en = cloneSingleMap(parsed.en);
          if (parsed.ar && parsed.ar[1]?.cues?.length) base.ar = cloneSingleMap(parsed.ar);
          return base;
        }
      } catch {
        // Ignore corrupt draft
      }
    }
    return cloneCueMaps();
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed, setSpeed] = useState<TourSpeed>(1);
  const [seekOnNudge, setSeekOnNudge] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [copiedTs, setCopiedTs] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentMap = cueMaps[editLang];
  const currentSheet = currentMap[activeCard];
  const chapterSteps = useMemo(
    () => TOUR_SCRIPT.filter((s) => s.card === activeCard),
    [activeCard]
  );

  // Persist local draft edits automatically
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cueMaps));
    } catch {
      // Ignore storage quota errors
    }
  }, [cueMaps]);

  // Reset playback state when switching chapter or language
  useEffect(() => {
    const audio = audioRef.current;
    setIsPlaying(false);
    setCurrentTime(0);
    setAudioError(null);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.playbackRate = speed;
      audio.load();
    }
  }, [activeCard, editLang, speed]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const activeCueIndex = useMemo(() => {
    const cues = currentSheet.cues;
    let found = 0;
    for (let i = 0; i < cues.length; i++) {
      if (currentTime + 0.04 >= cues[i].startSec) {
        found = i;
      } else {
        break;
      }
    }
    return found;
  }, [currentSheet.cues, currentTime]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(null);
        })
        .catch(() => {
          setAudioError(`Could not play ${currentSheet.audioSrc}`);
        });
    }
  }, [currentSheet.audioSrc]);

  const playFromTime = useCallback(
    (sec: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const clamped = Math.max(0, Math.min(sec, Math.max(0, currentSheet.durationSec - 0.05)));
      audio.currentTime = clamped;
      setCurrentTime(clamped);
      audio.playbackRate = speed;
      void audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(null);
        })
        .catch(() => {
          setAudioError(`Could not play ${currentSheet.audioSrc}`);
        });
    },
    [currentSheet.audioSrc, currentSheet.durationSec, speed]
  );

  const updateCueStart = useCallback(
    (cueIdx: number, nextStartRaw: number) => {
      const nextStart = roundTwo(
        Math.max(0, Math.min(nextStartRaw, Math.max(0, currentSheet.durationSec - 0.1)))
      );
      setCueMaps((prev) => {
        const langMap = cloneSingleMap(prev[editLang]);
        const targetSheet = langMap[activeCard];
        const nextCues = targetSheet.cues.map((c, idx) =>
          idx === cueIdx ? { ...c, startSec: nextStart } : c
        );
        targetSheet.cues = recomputeEndTimes(nextCues, targetSheet.durationSec);
        return {
          ...prev,
          [editLang]: langMap,
        };
      });
      if (seekOnNudge) {
        playFromTime(nextStart);
      }
    },
    [activeCard, currentSheet.durationSec, editLang, playFromTime, seekOnNudge]
  );

  const nudgeCue = useCallback(
    (cueIdx: number, delta: number) => {
      const cur = currentSheet.cues[cueIdx]?.startSec ?? 0;
      updateCueStart(cueIdx, roundTwo(cur + delta));
    },
    [currentSheet.cues, updateCueStart]
  );

  const handleResetChapter = useCallback(() => {
    setCueMaps((prev) => {
      const langMap = cloneSingleMap(prev[editLang]);
      langMap[activeCard] = {
        ...chapterCues[editLang][activeCard],
        cues: chapterCues[editLang][activeCard].cues.map((c) => ({ ...c })),
      };
      return { ...prev, [editLang]: langMap };
    });
  }, [activeCard, editLang]);

  const handleCopyTs = useCallback(async () => {
    const text = serializeChapterMapToTs(editLang, currentMap);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTs(true);
      window.setTimeout(() => setCopiedTs(false), 1800);
    } catch {
      // Fallback via textarea if clipboard permission denied
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedTs(true);
      window.setTimeout(() => setCopiedTs(false), 1800);
    }
  }, [currentMap, editLang]);

  const handleDownloadJson = useCallback(() => {
    const normalized = cloneSingleMap(currentMap);
    for (const k of [1, 2, 3, 4, 5, 6, 7] as const) {
      normalized[k].cues = recomputeEndTimes(normalized[k].cues, normalized[k].durationSec);
    }
    const blob = new Blob([JSON.stringify(normalized, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chapter-cues-${editLang}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [currentMap, editLang]);

  const isChapterModified = useMemo(() => {
    const orig = chapterCues[editLang][activeCard].cues;
    const cur = currentSheet.cues;
    return orig.some((c, i) => Math.abs((cur[i]?.startSec ?? 0) - c.startSec) > 0.005);
  }, [activeCard, currentSheet.cues, editLang]);

  return (
    <div dir="ltr" className="min-h-screen bg-[var(--background)] text-foreground py-6 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Header */}
        <div className="viaara-card p-4 sm:p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded bg-[var(--accent-soft)] border border-[var(--border-accent)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                Internal Tool · noindex
              </span>
              <span className="text-[12px] font-mono text-muted-foreground">
                ?page=cue-editor&lang={editLang}
              </span>
            </div>
            <h1 className="mt-1.5 text-[20px] font-bold text-foreground">
              Audio Narration Cue Editor
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Listen to any chapter, nudge sentence start times by ±0.1s, and export final TypeScript or JSON cues.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Audio Language Selector */}
            <div className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-0.5">
              {(['en', 'ar'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setEditLang(code)}
                  className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-[12px] font-bold uppercase transition cursor-pointer ${
                    editLang === code
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetChapter}
              disabled={!isChapterModified}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] text-[12px] font-semibold text-muted-foreground hover:text-foreground disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset Ch {activeCard}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] text-[12px] font-semibold text-foreground hover:border-[var(--border-hover)] cursor-pointer"
            >
              <Download className="size-3.5" />
              <span>JSON</span>
            </button>

            <button
              type="button"
              onClick={handleCopyTs}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[var(--radius-sm)] bg-primary text-primary-foreground text-[12px] font-bold hover:brightness-110 cursor-pointer"
            >
              {copiedTs ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              <span>{copiedTs ? 'Copied TS!' : 'Copy TS Cues'}</span>
            </button>
          </div>
        </div>

        {/* Chapter Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {([1, 2, 3, 4, 5, 6, 7] as const).map((card) => {
            const sheet = currentMap[card];
            const isSelected = activeCard === card;
            const hasMismatch = sheet.rawSilenceCount !== sheet.actionCount;
            return (
              <button
                key={card}
                type="button"
                onClick={() => setActiveCard(card)}
                className={`text-start rounded-[var(--radius-md)] border p-2.5 transition cursor-pointer ${
                  isSelected
                    ? 'bg-card border-[var(--border-accent)] shadow-[var(--shadow-card)]'
                    : 'bg-card/50 border-[var(--border)] hover:border-[var(--border-hover)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[12px] font-bold text-primary font-mono">
                    CH {String(card).padStart(2, '0')}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-bold ${
                      hasMismatch
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    }`}
                    title="Detected raw segments vs expected actions"
                  >
                    {sheet.rawSilenceCount}/{sheet.actionCount}
                  </span>
                </div>
                <p className="mt-1 text-[12px] font-semibold text-foreground truncate">
                  {CHAPTER_LABELS[card].en}
                </p>
                <p className="text-[11px] font-mono text-muted-foreground">
                  {sheet.durationSec.toFixed(2)}s
                </p>
              </button>
            );
          })}
        </div>

        {/* Sticky Audio Player Bar */}
        <div className="viaara-card sticky top-3 z-20 p-4 space-y-3 shadow-[var(--shadow-card)]">
          <audio
            ref={audioRef}
            src={currentSheet.audioSrc}
            preload="metadata"
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() =>
              setAudioError(`Failed to load ${currentSheet.audioSrc}. Check that the MP3 exists.`)
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                className="h-10 w-11 rounded-[var(--radius-sm)] bg-primary text-primary-foreground flex items-center justify-center hover:brightness-110 cursor-pointer"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="size-4" />
                ) : (
                  <Play className="size-4 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={() => playFromTime(Math.max(0, currentTime - 2))}
                className="h-9 px-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] text-[12px] font-mono font-semibold text-foreground hover:border-[var(--border-hover)] cursor-pointer"
              >
                -2s
              </button>

              <button
                type="button"
                onClick={() =>
                  playFromTime(Math.min(currentSheet.durationSec - 0.1, currentTime + 2))
                }
                className="h-9 px-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] text-[12px] font-mono font-semibold text-foreground hover:border-[var(--border-hover)] cursor-pointer"
              >
                +2s
              </button>

              <div className="flex items-center gap-1.5 text-[13px] font-mono tabular-nums ps-1">
                <Volume2 className="size-4 text-primary shrink-0" />
                <span className="font-bold text-foreground">
                  {formatClockPrecise(currentTime)}
                </span>
                <span className="text-muted-foreground">/</span>
                <span className="text-muted-foreground">
                  {formatClockPrecise(currentSheet.durationSec)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={seekOnNudge}
                  onChange={(e) => setSeekOnNudge(e.target.checked)}
                  className="accent-[var(--primary)] cursor-pointer"
                />
                <span>Play on nudge</span>
              </label>

              <div className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-0.5">
                {SPEEDS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSpeed(sp)}
                    className={`px-2 py-1 rounded-[var(--radius-sm)] text-[11px] font-mono font-bold transition cursor-pointer ${
                      speed === sp
                        ? 'bg-[var(--accent-soft)] text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {sp}×
                  </button>
                ))}
              </div>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={currentSheet.durationSec}
            step={0.05}
            value={Math.min(currentTime, currentSheet.durationSec)}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setCurrentTime(val);
              if (audioRef.current) {
                audioRef.current.currentTime = val;
              }
            }}
            aria-label="Chapter audio seek bar"
            className="w-full h-2 accent-[var(--primary)] cursor-pointer"
          />

          {audioError && (
            <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[12px] text-amber-700 dark:text-amber-300">
              <AlertTriangle className="size-4 shrink-0" />
              <span>{audioError}</span>
            </div>
          )}
        </div>

        {/* Sentence Cue Rows */}
        <div className="space-y-2">
          {currentSheet.cues.map((cue, idx) => {
            const step = chapterSteps[idx];
            const sentence = step
              ? step.text[editLang] || step.text.en
              : `Step ${cue.stepId}`;
            const prevCue = currentSheet.cues[idx - 1];
            const nextCue = currentSheet.cues[idx + 1];
            const isActiveNow = idx === activeCueIndex && (isPlaying || currentTime > 0);
            const hasOrderError =
              (prevCue && cue.startSec <= prevCue.startSec) ||
              cue.startSec >= currentSheet.durationSec;
            const segEnd = nextCue ? nextCue.startSec : currentSheet.durationSec;
            const segLen = Math.max(0, segEnd - cue.startSec);

            return (
              <div
                key={cue.stepId}
                className={`viaara-card p-3.5 transition-colors ${
                  hasOrderError
                    ? 'border-red-500/60 bg-red-500/5'
                    : isActiveNow
                      ? 'border-[var(--border-accent)] bg-[var(--accent-soft)]/35'
                      : ''
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[12px] font-bold text-primary">
                        {cue.stepId}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        len {segLen.toFixed(2)}s
                      </span>
                      {isActiveNow && (
                        <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary-foreground">
                          Active
                        </span>
                      )}
                      {hasOrderError && (
                        <span className="inline-flex items-center gap-1 rounded bg-red-500/15 px-1.5 py-0.5 text-[10px] font-bold text-red-600 dark:text-red-400">
                          <AlertTriangle className="size-3" />
                          Check order
                        </span>
                      )}
                    </div>

                    <p
                      dir={editLang === 'ar' ? 'rtl' : 'ltr'}
                      className="text-[14px] leading-relaxed font-medium text-foreground"
                    >
                      {sentence}
                    </p>
                  </div>

                  {/* Cue Timing Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => playFromTime(cue.startSec)}
                      title={`Play from ${cue.startSec.toFixed(2)}s`}
                      aria-label={`Play step ${cue.stepId}`}
                      className="size-9 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-primary hover:border-[var(--border-accent)] cursor-pointer"
                    >
                      <Play className="size-3.5 fill-current" />
                    </button>

                    <button
                      type="button"
                      onClick={() => nudgeCue(idx, -0.1)}
                      className="h-9 px-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] font-mono text-[12px] font-bold text-foreground hover:border-[var(--border-hover)] cursor-pointer"
                    >
                      -0.1s
                    </button>

                    <input
                      type="number"
                      step={0.1}
                      min={0}
                      max={currentSheet.durationSec}
                      value={cue.startSec}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!Number.isNaN(val)) {
                          updateCueStart(idx, val);
                        }
                      }}
                      aria-label={`Start seconds for step ${cue.stepId}`}
                      className="w-20 h-9 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2 text-center font-mono text-[13px] font-bold text-foreground tabular-nums"
                    />

                    <button
                      type="button"
                      onClick={() => nudgeCue(idx, 0.1)}
                      className="h-9 px-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] font-mono text-[12px] font-bold text-foreground hover:border-[var(--border-hover)] cursor-pointer"
                    >
                      +0.1s
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CueEditorPage;
