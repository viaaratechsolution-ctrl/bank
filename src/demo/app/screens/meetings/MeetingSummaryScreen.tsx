import React from 'react';
import { ChevronLeft, Flag, MoreHorizontal, Share } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { VoiceNotePlayer } from '../../components/VoiceNotePlayer';
import { useZekyStore } from '../../store';

export const MeetingSummaryScreen: React.FC = () => {
  const { data, nav, dict, locale } = useZekyStore();
  const meeting =
    data.meetings.find((m) => m.id === data.activeMeetingId) || data.meetings[0];

  if (!meeting) {
    return (
      <div className="flex flex-1 min-h-0 flex-col bg-white px-5 pt-2 pb-6">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 self-start"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <p className="text-[13px] text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      </div>
    );
  }

  const tasksLabel = dict.meetings.tasksTab(meeting.suggestedTasks.length);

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
        <div className="flex items-center gap-3 text-[#0C0C1A]">
          <button
            type="button"
            data-demo-id="summary-share-btn"
            aria-label={dict.meetings.shareSummary}
            onClick={() => nav.openSheet('share-summary')}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <Share className="size-[18px] stroke-[2.1]" />
          </button>
          <MoreHorizontal className="size-[22px] stroke-[2]" />
        </div>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {meeting.title}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-3.5">
        {meeting.dateLabel}
        {locale === 'ar' ? '، ' : ', '}
        {dict.common.peopleCount(meeting.attendees.length)}
      </p>

      <ChipsRow
        items={[dict.meetings.summaryTab, tasksLabel, dict.meetings.transcriptTab]}
        active={dict.meetings.summaryTab}
        dataDemoIdMap={{
          [tasksLabel]: 'summary-tasks-btn',
          [dict.meetings.transcriptTab]: 'summary-transcript-btn',
        }}
        onSelect={(item) => {
          if (item === tasksLabel) nav.push('review-tasks');
          if (item === dict.meetings.transcriptTab) nav.push('transcript');
        }}
        className="mb-5"
      />

      <p className="text-[12px] font-semibold text-[#767B93] mb-2">{dict.meetings.keyPoints}</p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        {meeting.keyPoints.map((pt, i) => (
          <div key={i} className="flex items-start gap-2.5 py-3">
            <span className="mt-[6px] size-[6px] rounded-[2px] bg-[#232CE6] shrink-0" />
            <p className="text-[13.5px] font-medium text-[#0C0C1A] leading-snug">{pt}</p>
          </div>
        ))}
      </div>

      <p className="text-[12px] font-semibold text-[#767B93] mb-2">{dict.meetings.decisions}</p>
      <div className="divide-y divide-[#ECEEF5] mb-6">
        {meeting.decisions.map((d) => (
          <div key={d} className="flex items-center gap-2.5 py-3">
            <Flag className="size-[16px] text-[#232CE6] stroke-[2]" />
            <span className="text-[14px] font-bold text-[#0C0C1A]">{d}</span>
          </div>
        ))}
      </div>

      <VoiceNotePlayer
        variant="audio-row"
        label={`${meeting.durationMin}:10`}
        durationSec={8}
      />
    </div>
  );
};
