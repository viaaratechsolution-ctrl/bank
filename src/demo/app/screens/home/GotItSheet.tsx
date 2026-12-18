import React, { useState } from 'react';
import { Calendar, Clock, User } from 'lucide-react';
import { BottomSheet } from '../../components/BottomSheet';
import { Checkbox } from '../../components/Controls';
import { ZekyMark } from '../../components/Icons';
import { FIXED_PEOPLE, TIME_PRESETS } from '../../constants';
import { useZekyStore } from '../../store';
import { localizeOption, localizePerson } from '../../i18n/phoneDict';
import { cycleValue, formatTime } from '../../utils/time';

const DAY_CHIPS = [
  { key: '2026-12-02', label: 'Today' },
  { key: '2026-12-03', label: 'Tomorrow' },
  { key: '2026-12-04', label: 'Fri 4 Dec' },
];

export const GotItSheet: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    toggleVoiceDraftChecked,
    updateVoiceDraft,
    saveVoiceDrafts,
  } = useZekyStore();
  const [editing, setEditing] = useState(false);

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#0C0C1A] leading-tight">
            {dict.home.gotItTwoTasks}
          </h2>
          <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5">
            {dict.home.checkBeforeSave}
          </p>
        </div>
        <ZekyMark size={38} bg="#232CE6" fg="#FFFFFF" />
      </div>

      <div className="space-y-3 mb-4">
        {data.voiceDrafts.map((draft) => (
          <div
            key={draft.id}
            className="rounded-[16px] bg-[#F3F4F8] px-4 py-3.5 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-3">
              {editing ? (
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => updateVoiceDraft(draft.id, { title: e.target.value })}
                  className="flex-1 rounded-[8px] border border-[#232CE6] bg-white px-2.5 py-1 text-[14px] font-bold text-[#0C0C1A] focus:outline-none"
                />
              ) : (
                <p className="text-[14.5px] font-bold text-[#0C0C1A] leading-snug">
                  {draft.title}
                </p>
              )}
              <Checkbox
                checked={draft.checked}
                onChange={() => toggleVoiceDraftChecked(draft.id)}
                ariaLabel={draft.title}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = cycleValue(
                    DAY_CHIPS.map((d) => d.key),
                    draft.dateKey
                  );
                  const found = DAY_CHIPS.find((d) => d.key === next)!;
                  updateVoiceDraft(draft.id, { dateKey: found.key, dayLabel: found.label });
                }}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#232CE6] active:scale-95 transition-transform cursor-pointer"
              >
                <Calendar className="size-3.5" />
                <span>{localizeOption(draft.dayLabel, locale)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextTime = cycleValue(TIME_PRESETS, draft.time);
                  updateVoiceDraft(draft.id, { time: nextTime });
                }}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#232CE6] tabular-nums active:scale-95 transition-transform cursor-pointer"
              >
                <Clock className="size-3.5" />
                <span>{formatTime(draft.time, data.settings.timeFormat, locale)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const people = ['You', ...FIXED_PEOPLE.slice(1).map((p) => p.firstName)];
                  updateVoiceDraft(draft.id, { assignee: cycleValue(people, draft.assignee) });
                }}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#232CE6] active:scale-95 transition-transform cursor-pointer"
              >
                <User className="size-3.5" />
                <span>{localizePerson(draft.assignee, locale)}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        data-demo-id="got-it-save"
        onClick={saveVoiceDrafts}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] active:scale-[0.99] transition-all cursor-pointer"
      >
        {dict.common.saveBoth}
      </button>
      <button
        type="button"
        onClick={() => setEditing((v) => !v)}
        className="w-full pt-3 pb-1 text-center text-[13px] font-bold text-[#232CE6] cursor-pointer"
      >
        {editing ? dict.common.done : dict.common.edit}
      </button>
    </BottomSheet>
  );
};
