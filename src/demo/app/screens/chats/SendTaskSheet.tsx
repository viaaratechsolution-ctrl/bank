import React, { useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { Checkbox } from '../../components/Controls';
import { useZekyStore } from '../../store';

export const SendTaskSheet: React.FC = () => {
  const { data, nav, dict, sendHeardTaskToChats, showFeedback } = useZekyStore();
  const targets = data.chats.slice(0, 3);
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    targets[0] ? { [targets[0].id]: true } : {}
  );

  const activeChat =
    data.chats.find((c) => c.id === data.activeChatId) || data.chats[0];
  const heardMsg = activeChat?.messages.find((m) => Boolean(m.heardTask));
  const ht = heardMsg?.heardTask;

  const handleSend = () => {
    const targetIds = Object.keys(selected).filter((id) => selected[id]);
    if (activeChat && heardMsg && ht && targetIds.length > 0) {
      sendHeardTaskToChats(activeChat.id, heardMsg.id, targetIds);
    } else {
      nav.closeSheet();
    }
  };

  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(ht ? `${ht.title} (${ht.meta})` : dict.home.newTaskTitle);
    } catch {
      // ignore clipboard restrictions
    }
    showFeedback(dict.common.copied);
    nav.closeSheet();
  };

  return (
    <BottomSheet onClose={nav.closeSheet}>
      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0C0C1A] mb-3">
        {dict.chats.sendTheTask}
      </h2>

      <div className="rounded-[14px] bg-[#ECEEFF] px-4 py-3 mb-3">
        <p className="text-[14px] font-bold text-[#232CE6] leading-tight">
          {ht?.title || data.tasks[0]?.title || dict.home.newTaskTitle}
        </p>
        <p className="text-[11.5px] font-medium text-[#5A62D6] mt-0.5">
          {ht?.meta || dict.chats.defaultToday11}
        </p>
      </div>

      <div className="divide-y divide-[#ECEEF5] mb-5">
        {targets.map((t) => (
          <div key={t.id} className="flex items-center justify-between py-3">
            <span className="text-[14px] font-bold text-[#0C0C1A]">{t.name}</span>
            <Checkbox
              checked={Boolean(selected[t.id])}
              onChange={() => setSelected((prev) => ({ ...prev, [t.id]: !prev[t.id] }))}
              ariaLabel={t.name}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        data-demo-id="send-task-confirm"
        onClick={handleSend}
        className="w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
      >
        {dict.common.send}
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="w-full pt-3 pb-1 text-center text-[13px] font-bold text-[#232CE6] cursor-pointer"
      >
        {dict.common.copyLink}
      </button>
    </BottomSheet>
  );
};
