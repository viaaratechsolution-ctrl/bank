import React, { useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { Checkbox } from '../../components/Controls';
import { useZekyStore } from '../../store';
import { formatShortDayLabel } from '../../utils/time';

export const LinkTaskSheet: React.FC = () => {
  const { data, nav, dict, locale, linkTasksToGoal } = useZekyStore();
  const goal = data.goals.find((g) => g.id === data.activeGoalId) || data.goals[0];
  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    goal?.linkedTaskIds.forEach((id) => {
      map[id] = true;
    });
    return map;
  });

  const tasks = data.tasks.slice(0, 6);
  const selectedIds = Object.keys(selected).filter((id) => selected[id]);

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3">
        {dict.goals.linkTaskToGoal}
      </h2>

      <div className="divide-y divide-[#ECEEF5] mb-5">
        {tasks.map((t) => (
          <div key={t.id} className="flex items-center justify-between gap-2 py-3.5">
            <span className="text-[14px] font-bold text-[#0C0C1A] truncate">{t.title}</span>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[12px] font-medium text-[#8B90A6]">
                {t.dateKey ? formatShortDayLabel(t.dateKey, locale) : dict.common.any}
              </span>
              <Checkbox
                dataDemoId={`link-task-${t.id}`}
                checked={Boolean(selected[t.id])}
                onChange={() => setSelected((prev) => ({ ...prev, [t.id]: !prev[t.id] }))}
                ariaLabel={t.title}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        data-demo-id="link-task-save"
        onClick={() => goal && linkTasksToGoal(goal.id, selectedIds)}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
      >
        {dict.goals.saveLinks(selectedIds.length)}
      </button>
    </BottomSheet>
  );
};
