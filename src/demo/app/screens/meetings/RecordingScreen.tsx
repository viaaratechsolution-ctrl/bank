import React, { useEffect, useState } from 'react';
import { Flag, Pause, Play, X } from 'lucide-react';
import { WaveformBars, ZekyMark } from '../../components/Icons';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { formatMmSs } from '../../utils/time';

export const RecordingScreen: React.FC = () => {
  const { data, nav, dict, locale, finishRecording } = useZekyStore();
  const [elapsedSec, setElapsedSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flagged, setFlagged] = useState(false);

  const scriptLines = data.pack.recordingScript.lines;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  const revealedCount = Math.min(scriptLines.length, Math.max(1, Math.floor(elapsedSec / 4) + 1));
  const capturedLines = scriptLines.slice(0, revealedCount).map((line, i) => ({
    ...line,
    time: formatMmSs(i * 4),
  }));
  const caughtCount = Math.max(
    1,
    capturedLines.filter((l) => l.isTask).length || Math.min(3, revealedCount)
  );

  const title = data.recordingTitleOverride || data.pack.recordingScript.defaultTitle;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-[#070720] text-white px-6 pt-2 pb-7">
      <div className="relative flex items-center justify-center mb-6">
        <button
          type="button"
          aria-label={dict.common.close}
          onClick={nav.pop}
          className="absolute start-0 p-1.5 text-white/80 hover:text-white cursor-pointer"
        >
          <X className="size-[22px] stroke-[2]" />
        </button>
        <span className="text-[14px] font-bold text-white truncate max-w-[200px]">{title}</span>
      </div>

      <div className="text-center mb-6">
        <p className="text-[54px] font-bold tracking-[-0.04em] leading-none tabular-nums">
          {formatMmSs(elapsedSec)}
        </p>
        <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#A1A6C7] mt-2">
          <span
            className={`size-[7px] rounded-full ${paused ? 'bg-[#8B90A6]' : 'bg-[#EF4444]'}`}
            aria-hidden="true"
          />
          <span>{paused ? dict.meetings.paused : dict.meetings.recordingFourPeople}</span>
        </p>
      </div>

      <div className="flex items-center justify-center my-4" dir="ltr">
        <WaveformBars
          bars={
            paused
              ? Array.from({ length: 25 }, () => 8)
              : [
                  10, 22, 16, 30, 44, 24, 52, 34, 62, 42, 70, 38, 56, 28, 64, 48, 36, 54, 26, 40,
                  22, 30, 14, 24, 12,
                ]
          }
          color={paused ? '#4A5076' : '#6F7AFF'}
          height={72}
          gap={3}
          barWidth={3}
          animated={!paused}
        />
      </div>

      <div className="flex justify-center my-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#121647] border border-[#28317E] px-3.5 py-2">
          <ZekyMark size={20} bg="#232CE6" fg="#FFFFFF" />
          <span className="text-[12px] font-bold text-white">
            {dict.meetings.caughtTasksSoFar(caughtCount)}
          </span>
        </div>
      </div>

      <div className="space-y-4 mt-4 flex-1 overflow-y-auto no-scrollbar">
        {capturedLines.slice(-2).map((line) => (
          <div key={line.id}>
            <p className="text-[11px] font-semibold text-[#6F7AFF] mb-0.5">
              {localizePerson(line.speaker, locale)}, {line.time}
            </p>
            <p className="text-[15px] font-bold leading-snug text-white">{line.text}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 pt-4">
        <button
          type="button"
          data-demo-id="recording-flag"
          aria-label={dict.meetings.flagMoment}
          onClick={() => setFlagged((v) => !v)}
          className={`size-[48px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            flagged ? 'bg-[#232CE6] text-white' : 'bg-[#171933] text-white/85'
          }`}
        >
          <Flag className="size-[19px] stroke-[2]" />
        </button>

        <button
          type="button"
          data-demo-id="recording-stop"
          aria-label={dict.meetings.stopRecording}
          onClick={() => finishRecording(elapsedSec, capturedLines)}
          className="size-[68px] rounded-full bg-white flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] cursor-pointer hover:scale-[1.03] transition-transform"
        >
          <span className="size-[18px] rounded-[4px] bg-[#070720]" />
        </button>

        <button
          type="button"
          aria-label={paused ? dict.meetings.resumeRecording : dict.meetings.pauseRecording}
          onClick={() => setPaused((v) => !v)}
          className={`size-[48px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            paused ? 'bg-[#232CE6] text-white' : 'bg-[#171933] text-white/85'
          }`}
        >
          {paused ? (
            <Play className="size-[19px] fill-current ms-0.5" />
          ) : (
            <Pause className="size-[19px] stroke-[2.2]" />
          )}
        </button>
      </div>
    </div>
  );
};
