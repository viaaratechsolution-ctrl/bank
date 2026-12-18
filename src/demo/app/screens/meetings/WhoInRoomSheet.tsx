import React, { useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { Checkbox } from '../../components/Controls';
import { FIXED_PEOPLE } from '../../constants';
import { localizePerson } from '../../i18n/phoneDict';
import { useZekyStore } from '../../store';

export const WhoInRoomSheet: React.FC = () => {
  const { data, nav, dict, locale, openRecordingWithTitle } = useZekyStore();
  const [selected, setSelected] = useState<Record<string, boolean>>({
    sara: true,
    ahmed: true,
    mona: true,
    karim: true,
  });

  const people = FIXED_PEOPLE.slice(0, 5);

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A]">
        {dict.meetings.whoInRoom}
      </h2>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-3">
        {dict.meetings.whoInRoomSub}
      </p>

      <div className="divide-y divide-[#ECEEF5] mb-5">
        {people.map((p) => {
          const label = p.isSelf
            ? dict.meetings.thatIsYou(data.userName)
            : localizePerson(p.fullName, locale);
          return (
            <div key={p.id} className="flex items-center justify-between py-3">
              <span className="text-[14px] font-bold text-[#0C0C1A]">{label}</span>
              <Checkbox
                checked={Boolean(selected[p.id])}
                onChange={() => setSelected((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                ariaLabel={label}
              />
            </div>
          );
        })}
      </div>

      <button
        type="button"
        data-demo-id="start-recording-btn"
        onClick={() => openRecordingWithTitle()}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
      >
        {dict.meetings.startRecording}
      </button>
    </BottomSheet>
  );
};
