import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, Search } from 'lucide-react';
import { SearchField } from '../../components/SearchField';
import { VoiceNotePlayer } from '../../components/VoiceNotePlayer';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';

export const TranscriptScreen: React.FC = () => {
  const { data, nav, dict, locale, toggleTranscriptTaskLine } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const meeting =
    data.meetings.find((m) => m.id === data.activeMeetingId) || data.meetings[0];

  const lines = useMemo(() => {
    if (!meeting) return [];
    const q = query.trim().toLowerCase();
    if (!q) return meeting.transcript;
    return meeting.transcript.filter(
      (l) =>
        l.text.toLowerCase().includes(q) ||
        l.speaker.toLowerCase().includes(q) ||
        localizePerson(l.speaker, locale).toLowerCase().includes(q)
    );
  }, [locale, meeting, query]);

  if (!meeting) return null;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label={dict.meetings.searchTranscript}
          onClick={() => {
            setSearchOpen((v) => {
              if (v) setQuery('');
              return !v;
            });
          }}
          className="p-1 rounded-lg hover:bg-[#F3F4F8] text-[#0C0C1A] cursor-pointer"
        >
          <Search className="size-[19px] stroke-[2]" />
        </button>
      </div>

      {searchOpen && (
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={dict.meetings.searchTranscript}
          autoFocus
          className="mb-3"
        />
      )}

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {dict.meetings.transcriptTab}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">
        {dict.meetings.titleDurationMin(meeting.title, meeting.durationMin)}
      </p>

      <VoiceNotePlayer
        variant="audio-row"
        label={`${meeting.durationMin}:10`}
        durationSec={8}
        className="mb-4"
      />

      <div className="space-y-2.5">
        {lines.map((l) => {
          const highlighted = Boolean(l.isTask && l.checked !== false);
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                if (l.isTask) toggleTranscriptTaskLine(meeting.id, l.id);
              }}
              className={`w-full text-start flex items-start gap-2.5 rounded-[14px] px-3 py-2.5 transition-colors ${
                highlighted ? 'bg-[#ECEEFF]' : ''
              } ${l.isTask ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <span className="w-[34px] shrink-0 text-[11px] font-medium text-[#8B90A6] tabular-nums pt-0.5">
                {l.time}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-bold text-[#232CE6] mb-0.5">
                  {localizePerson(l.speaker, locale)}
                </p>
                <p className="text-[13px] font-medium text-[#0C0C1A] leading-snug">{l.text}</p>
              </div>
              {highlighted && (
                <Check className="size-4 text-[#232CE6] stroke-[2.4] shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
        {lines.length === 0 && (
          <p className="text-[13px] text-[#8B90A6] py-6 text-center">
            {dict.common.nothingHere}
          </p>
        )}
      </div>
    </div>
  );
};
