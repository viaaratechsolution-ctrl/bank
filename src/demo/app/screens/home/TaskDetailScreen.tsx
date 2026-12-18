import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Layers,
  MoreHorizontal,
  Repeat,
  User,
  Users,
} from 'lucide-react';
import { Checkbox } from '../../components/Controls';
import { VoiceNotePlayer } from '../../components/VoiceNotePlayer';
import {
  DAY_PRESETS,
  FIXED_PEOPLE,
  REMINDER_PRESETS,
  REPEAT_PRESETS,
} from '../../constants';
import { useZekyStore } from '../../store';
import { localizePerson, localizeReminder, localizeRepeat } from '../../i18n/phoneDict';
import { cycleValue, formatShortDayLabel, formatTime } from '../../utils/time';

export const TaskDetailScreen: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    updateTask,
    toggleTaskDone,
    toggleTaskStep,
    addTaskStep,
    getSpaceName,
  } = useZekyStore();
  const [addingStep, setAddingStep] = useState(false);
  const [newStepText, setNewStepText] = useState('');

  const task = data.tasks.find((t) => t.id === data.activeTaskId) || data.tasks[0];
  if (!task) return null;

  const spName = getSpaceName(task.spaceId);
  const project = data.projects.find((p) => p.id === task.projectId);
  const timeFmt = data.settings.timeFormat;
  const sep = locale === 'ar' ? '، ' : ', ';
  const whenValue = `${task.dateKey ? formatShortDayLabel(task.dateKey, locale) : dict.common.any}${sep}${
    task.time ? formatTime(task.time, timeFmt, locale) : dict.common.any
  }`;

  const submitStep = () => {
    if (newStepText.trim()) {
      addTaskStep(task.id, newStepText.trim());
    }
    setNewStepText('');
    setAddingStep(false);
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label={dict.home.more}
          className="p-1 -me-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-default"
        >
          <MoreHorizontal className="size-[22px] stroke-[2]" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {task.title}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-4">
        {task.dateKey === '2026-12-02'
          ? dict.common.today
          : task.dateKey
            ? formatShortDayLabel(task.dateKey, locale)
            : dict.home.anytime}
        {task.time ? ` ${dict.home.atWord} ${formatTime(task.time, timeFmt, locale)}` : ''}
        {sep}
        {spName}
      </p>

      {task.hasVoiceNote !== false && (
        <VoiceNotePlayer
          variant="card"
          label={dict.home.youSaidItAt(
            task.voiceNoteTime ? formatTime(task.voiceNoteTime, timeFmt, locale) : '8:42'
          )}
          className="mb-4"
        />
      )}

      {/* Property rows — cycle through presets on tap */}
      <div className="divide-y divide-[#ECEEF5] border-y border-[#ECEEF5] mb-5">
        <button
          type="button"
          onClick={() => {
            const next = cycleValue(
              DAY_PRESETS.map((d) => d.key),
              task.dateKey || '2026-12-02'
            );
            updateTask(task.id, { dateKey: next });
          }}
          className="w-full flex items-center justify-between py-3 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Calendar className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.home.when}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{whenValue}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            updateTask(task.id, { reminder: cycleValue(REMINDER_PRESETS, task.reminder) })
          }
          className="w-full flex items-center justify-between py-3 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Bell className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.home.reminder}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizeReminder(task.reminder, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            const people = ['You', ...FIXED_PEOPLE.slice(1).map((p) => p.firstName)];
            updateTask(task.id, { assignee: cycleValue(people, task.assignee) });
          }}
          className="w-full flex items-center justify-between py-3 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <User className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.home.assignedTo}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizePerson(task.assignee, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            const ids = data.spaces.map((s) => s.id);
            updateTask(task.id, { spaceId: cycleValue(ids, task.spaceId) });
          }}
          className="w-full flex items-center justify-between py-3 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Users className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.home.space}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{spName}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            const ids = data.projects.map((p) => p.id);
            updateTask(task.id, { projectId: cycleValue(ids, task.projectId || ids[0]) });
          }}
          className="w-full flex items-center justify-between py-3 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Layers className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.home.project}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{project?.title || dict.common.none}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            updateTask(task.id, { repeat: cycleValue(REPEAT_PRESETS, task.repeat) })
          }
          className="w-full flex items-center justify-between py-3 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Repeat className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.home.repeat}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#767B93]">
            <span>{localizeRepeat(task.repeat, locale)}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>
      </div>

      {/* Steps */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12.5px] font-semibold text-[#767B93]">{dict.home.steps}</span>
        <button
          type="button"
          onClick={() => setAddingStep(true)}
          className="text-[12.5px] font-bold text-[#232CE6] cursor-pointer"
        >
          {dict.common.addStep}
        </button>
      </div>

      <div className="divide-y divide-[#ECEEF5] mb-6">
        {task.steps.map((st) => (
          <div key={st.id} className="flex items-center justify-between py-3">
            <span
              className={`text-[14px] font-semibold ${
                st.done ? 'line-through text-[#8B90A6]' : 'text-[#0C0C1A]'
              }`}
            >
              {st.title}
            </span>
            <Checkbox
              checked={st.done}
              onChange={() => toggleTaskStep(task.id, st.id)}
              ariaLabel={st.title}
            />
          </div>
        ))}
        {addingStep && (
          <div className="flex items-center gap-2 py-2.5">
            <input
              type="text"
              autoFocus
              value={newStepText}
              onChange={(e) => setNewStepText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitStep();
                if (e.key === 'Escape') {
                  setAddingStep(false);
                  setNewStepText('');
                }
              }}
              placeholder={dict.home.newStepPlaceholder}
              className="flex-1 rounded-[8px] border border-[#232CE6] px-2.5 py-1.5 text-[13.5px] font-medium text-[#0C0C1A] focus:outline-none"
            />
            <button
              type="button"
              onClick={submitStep}
              className="rounded-[8px] bg-[#232CE6] px-3 py-1.5 text-[12px] font-bold text-white cursor-pointer"
            >
              {dict.common.add}
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          if (!task.done) toggleTaskDone(task.id);
          nav.pop();
        }}
        className="mt-auto w-full rounded-[14px] bg-[#232CE6] py-3.5 text-[14.5px] font-bold text-white hover:bg-[#1D24C9] active:scale-[0.99] transition-all cursor-pointer"
      >
        {task.done ? dict.common.done : dict.common.markAsDone}
      </button>
    </div>
  );
};
