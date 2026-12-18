import React, { useMemo, useState } from 'react';
import { ChevronLeft, Mic, Phone, Search } from 'lucide-react';
import { WaveformBars } from '../../components/Icons';
import { SearchField } from '../../components/SearchField';
import { useZekyStore } from '../../store';

export const MeetingsListScreen: React.FC = () => {
  const { data, nav, dict, openMeeting } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const thisWeek = useMemo(
    () =>
      data.meetings.filter(
        (m) => m.group === 'this-week' && (!q || m.title.toLowerCase().includes(q))
      ),
    [data.meetings, q]
  );

  const lastWeek = useMemo(
    () =>
      data.meetings.filter(
        (m) => m.group === 'last-week' && (!q || m.title.toLowerCase().includes(q))
      ),
    [data.meetings, q]
  );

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
          aria-label={dict.meetings.searchMeetings}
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
          placeholder={dict.meetings.searchMeetings}
          autoFocus
          className="mb-3"
        />
      )}

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-4">
        {dict.meetings.title}
      </h1>

      {/* Dark Hero Record Card */}
      <div className="rounded-[20px] bg-[#070720] p-4 text-white mb-6">
        <p className="text-[19px] font-bold tracking-[-0.02em] leading-tight">
          {dict.meetings.recordMeeting}
        </p>
        <p className="text-[12px] font-medium text-[#9DA3C4] leading-snug mt-1 mb-4 max-w-[260px]">
          {dict.meetings.recordMeetingSub}
        </p>
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            data-demo-id="start-recording-btn"
            onClick={() => nav.openSheet('who-in-room')}
            className="rounded-[12px] bg-white px-4 py-2.5 text-[13px] font-bold text-[#070720] hover:bg-[#ECEEFF] transition-colors cursor-pointer whitespace-nowrap"
          >
            {dict.meetings.startRecording}
          </button>
          <div dir="ltr">
            <WaveformBars
              bars={[6, 12, 22, 14, 26, 18, 10, 20, 28, 14, 22, 10, 16, 8, 12, 6]}
              color="#6F7AFF"
              height={28}
              gap={2.5}
              barWidth={2.5}
            />
          </div>
        </div>
      </div>

      {thisWeek.length > 0 && (
        <>
          <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">
            {dict.meetings.thisWeek}
          </p>
          <div className="divide-y divide-[#ECEEF5] mb-5">
            {thisWeek.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => openMeeting(m.id)}
                className="w-full flex items-center justify-between gap-3 py-3.5 text-start cursor-pointer hover:bg-[#F9FAFD] -mx-1 px-1 rounded-lg"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mic className="size-[17px] text-[#232CE6] shrink-0 stroke-[2]" />
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-bold text-[#0C0C1A] truncate">{m.title}</p>
                    <p className="text-[12px] font-medium text-[#8B90A6] mt-0.5">{m.dateLabel}</p>
                  </div>
                </div>
                <span className="text-[12px] font-bold text-[#232CE6] shrink-0 whitespace-nowrap">
                  {dict.common.tasksCount(m.suggestedTasks.length)}
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {lastWeek.length > 0 && (
        <>
          <p className="text-[12px] font-semibold text-[#767B93] mb-1.5">
            {dict.meetings.lastWeek}
          </p>
          <div className="divide-y divide-[#ECEEF5]">
            {lastWeek.map((m, idx) => {
              const Icon =
                idx === lastWeek.length - 1 && m.title.toLowerCase().includes('call')
                  ? Phone
                  : Mic;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => openMeeting(m.id)}
                  className="w-full flex items-center justify-between gap-3 py-3.5 text-start cursor-pointer hover:bg-[#F9FAFD] -mx-1 px-1 rounded-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="size-[17px] text-[#232CE6] shrink-0 stroke-[2]" />
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-bold text-[#0C0C1A] truncate">{m.title}</p>
                      <p className="text-[12px] font-medium text-[#8B90A6] mt-0.5">{m.dateLabel}</p>
                    </div>
                  </div>
                  <span className="text-[12px] font-bold text-[#232CE6] shrink-0 whitespace-nowrap">
                    {dict.common.tasksCount(m.suggestedTasks.length)}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {thisWeek.length === 0 && lastWeek.length === 0 && (
        <p className="text-[13px] font-medium text-[#8B90A6] py-8 text-center">
          {dict.common.nothingHere}
        </p>
      )}
    </div>
  );
};
