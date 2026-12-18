import React, { useState } from 'react';
import { Calendar, ChevronLeft, MoreHorizontal, User } from 'lucide-react';
import { Checkbox } from '../../components/Controls';
import { localizeOption, localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';
import { cycleValue } from '../../utils/time';

const ASSIGNEES = ['Ahmed', 'Mona', 'Karim', 'Nour', 'You', 'Nobody yet'];
const DATES = ['Tomorrow', 'Thursday', 'Sunday', 'Wednesday', 'No date'];

export const ReviewTasksScreen: React.FC = () => {
  const {
    data,
    nav,
    dict,
    locale,
    toggleMeetingSuggestedTask,
    updateMeetingSuggestedTask,
    addMeetingSuggestedTasks,
    showFeedback,
  } = useZekyStore();
  const [addedDone, setAddedDone] = useState(false);

  const meeting =
    data.meetings.find((m) => m.id === data.activeMeetingId) || data.meetings[0];

  if (!meeting) return null;

  const selectedCount = meeting.suggestedTasks.filter((t) => t.selected).length;

  const handleAdd = () => {
    if (addedDone || selectedCount === 0) return;
    const count = addMeetingSuggestedTasks(meeting.id);
    setAddedDone(true);
    showFeedback(dict.feedback.addedTasks(count));
    window.setTimeout(() => nav.replace('meeting-summary'), 650);
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white px-5 pt-2 pb-6">
      <div className="mb-3 shrink-0">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight shrink-0">
        {dict.meetings.reviewTheTasks}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] leading-snug mt-0.5 mb-4 shrink-0">
        {dict.meetings.zekyFoundTasks(meeting.suggestedTasks.length)}
      </p>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar space-y-2.5 pb-4">
        {meeting.suggestedTasks.map((t) => {
          const muted = t.assignee === 'Nobody yet' || t.dateLabel === 'No date';
          return (
            <div key={t.id} className="rounded-[16px] bg-[#F3F4F8] px-3.5 py-3">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={t.selected}
                  onChange={() => toggleMeetingSuggestedTask(meeting.id, t.id)}
                  ariaLabel={t.title}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13.5px] font-bold text-[#0C0C1A] leading-snug">{t.title}</p>
                    <MoreHorizontal className="size-4 text-[#8B90A6] shrink-0 mt-0.5" />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateMeetingSuggestedTask(meeting.id, t.id, {
                          assignee: cycleValue(ASSIGNEES, t.assignee),
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-[7px] bg-white px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        muted ? 'text-[#8B90A6]' : 'text-[#232CE6]'
                      }`}
                    >
                      <User className="size-3" />
                      <span>
                        {t.assignee === 'Nobody yet'
                          ? dict.meetings.nobodyYet
                          : localizePerson(t.assignee, locale)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateMeetingSuggestedTask(meeting.id, t.id, {
                          dateLabel: cycleValue(DATES, t.dateLabel),
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-[7px] bg-white px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        muted ? 'text-[#8B90A6]' : 'text-[#232CE6]'
                      }`}
                    >
                      <Calendar className="size-3" />
                      <span>{localizeOption(t.dateLabel, locale)}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        data-demo-id="review-tasks-add"
        disabled={addedDone || selectedCount === 0}
        onClick={handleAdd}
        className={`w-full shrink-0 rounded-[14px] py-3.5 text-[14.5px] font-bold text-white transition-colors ${
          addedDone
            ? 'bg-[#17B26A] cursor-default'
            : selectedCount > 0
              ? 'bg-[#232CE6] hover:bg-[#1D24C9] cursor-pointer'
              : 'bg-[#A8ADE8] cursor-default'
        }`}
      >
        {addedDone ? dict.common.added : dict.meetings.addSelected(selectedCount)}
      </button>
    </div>
  );
};
