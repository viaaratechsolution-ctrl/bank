import React from 'react';
import { ChevronRight, Copy, FileText, Link2, Users } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { useZekyStore } from '../../store';

export const ShareSummarySheet: React.FC = () => {
  const { data, nav, dict, shareMeetingSummary, showFeedback } = useZekyStore();
  const meeting =
    data.meetings.find((m) => m.id === data.activeMeetingId) || data.meetings[0];
  const spaceName = data.spaces[0]?.name || dict.common.team;

  const copyText = (text: string) => {
    try {
      navigator.clipboard?.writeText(text);
    } catch {
      // ignore
    }
    showFeedback(dict.common.copied);
    nav.closeSheet();
  };

  const rows = [
    {
      demoId: 'share-summary-send',
      icon: Users,
      title: dict.meetings.sendToSpace(spaceName),
      sub: dict.meetings.summaryAndTasksInChat,
      onTap: () => meeting && shareMeetingSummary(meeting.id),
    },
    {
      icon: Copy,
      title: dict.meetings.copySummary,
      onTap: () =>
        copyText(
          meeting ? `${meeting.title}: ${meeting.keyPoints.join(' ')}` : dict.meetings.summaryTitle
        ),
    },
    {
      icon: FileText,
      title: dict.meetings.pdfFile,
      onTap: () => {
        showFeedback(dict.meetings.savedPdf);
        nav.closeSheet();
      },
    },
    {
      icon: Link2,
      title: dict.meetings.linkToMeeting,
      sub: dict.meetings.anyoneWithLink,
      onTap: () => copyText(`https://zeky.app/m/${meeting?.id || 'summary'}`),
    },
  ];

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-2">
        {dict.meetings.shareSummaryTitle}
      </h2>
      <div className="divide-y divide-[#ECEEF5]">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <button
              key={r.title}
              type="button"
              data-demo-id={r.demoId}
              onClick={r.onTap}
              className="w-full flex items-center justify-between gap-3 py-3.5 text-start cursor-pointer hover:bg-[#F9FAFD]"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="size-[18px] text-[#232CE6] shrink-0 stroke-[1.9]" />
                <span className="min-w-0">
                  <span className="block text-[14px] font-bold text-[#0C0C1A] leading-snug">
                    {r.title}
                  </span>
                  {r.sub && (
                    <span className="block text-[11.5px] font-medium text-[#8B90A6] mt-0.5">
                      {r.sub}
                    </span>
                  )}
                </span>
              </span>
              <ChevronRight className="size-4 text-[#8B90A6] shrink-0 rtl:rotate-180" />
            </button>
          );
        })}
      </div>
    </BottomSheet>
  );
};
