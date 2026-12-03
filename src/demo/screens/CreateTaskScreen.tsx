import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronsUpDown,
  Clock,
  FolderKanban,
  ListChecks,
  Mic,
  Tag,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatTemplate } from '../../i18n/loadLocale';
import { formatRelativeDue } from '../../utils/dates';
import {
  IndustryConfig,
  LocalizedText,
  RuntimeTask,
  TaskPriority,
  TaskTypeMode,
} from '../demoTypes';

interface CreateTaskScreenProps {
  industry: IndustryConfig;
  initialDraft?: { title?: string; categoryId?: string; groupId?: string };
  onCreateTask: (task: RuntimeTask) => void;
  onShowToast: (msg: string) => void;
  tourSync?: {
    epoch: number;
    taskType: TaskTypeMode;
    title: string;
    groupId: string;
    assigneeId: string;
    dueOffsetDays: number;
    timeSlot: string;
    categoryId: string;
    priority: TaskPriority;
    details: string;
    error: string;
  };
}

export const CreateTaskScreen: React.FC<CreateTaskScreenProps> = React.memo(({
  industry,
  initialDraft,
  onCreateTask,
  onShowToast,
  tourSync,
}) => {
  const { lang, t, pickText } = useLanguage();
  const ct = t.demo.createTask;
  const pr = t.demo.priority;
  const timeSlots = ct.timeSlots;
  const branches = industry.filters.groups.filter((g) => g.id !== 'all');

  const [taskType, setTaskType] = useState<TaskTypeMode>(tourSync?.taskType ?? 'task');
  const [title, setTitle] = useState(tourSync?.title ?? initialDraft?.title ?? '');
  const [groupId, setGroupId] = useState(
    tourSync?.groupId ?? initialDraft?.groupId ?? branches[0]?.id ?? 'all'
  );
  const [assigneeId, setAssigneeId] = useState(
    tourSync?.assigneeId ?? industry.team[0]?.id ?? ''
  );
  const [dueOffsetDays, setDueOffsetDays] = useState<number>(tourSync?.dueOffsetDays ?? 1);
  const [timeSlot, setTimeSlot] = useState<string>(
    () => tourSync?.timeSlot || timeSlots[1] || timeSlots[0] || ''
  );
  const [categoryId, setCategoryId] = useState(
    tourSync?.categoryId ?? initialDraft?.categoryId ?? industry.categories[0]?.id ?? ''
  );
  const [priority, setPriority] = useState<TaskPriority>(tourSync?.priority ?? 'medium');
  const [details, setDetails] = useState(tourSync?.details ?? '');
  const [error, setError] = useState(tourSync?.error ?? '');

  useEffect(() => {
    if (tourSync && tourSync.epoch > 0) {
      setTaskType(tourSync.taskType);
      setTitle(tourSync.title);
      setGroupId(tourSync.groupId);
      setAssigneeId(tourSync.assigneeId);
      setDueOffsetDays(tourSync.dueOffsetDays);
      setTimeSlot(tourSync.timeSlot || timeSlots[1] || timeSlots[0] || '');
      setCategoryId(tourSync.categoryId);
      setPriority(tourSync.priority);
      setDetails(tourSync.details);
      setError(tourSync.error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSync?.epoch]);

  useEffect(() => {
    if (!timeSlots.includes(timeSlot)) {
      setTimeSlot(timeSlots[1] || timeSlots[0] || '');
    }
  }, [timeSlots, timeSlot]);

  const dueOptions = [0, 1, 3, 5];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTitle = title.trim();
    if (!finalTitle) {
      setError(ct.titleRequiredError);
      return;
    }

    const branchObj = branches.find((b) => b.id === groupId) || branches[0];
    const catObj = industry.categories.find((c) => c.id === categoryId) || industry.categories[0];

    const activeBranchLabel = branchObj
      ? pickText(branchObj.label)
      : pickText(industry.workspace.name);
    const activeDefaultDesc = formatTemplate(ct.defaultDescTemplate, {
      branch: activeBranchLabel,
    });
    const trimmedDetails = details.trim();

    const localizedDescription: LocalizedText = trimmedDetails
      ? {
          ar: trimmedDetails,
          en: trimmedDetails,
          fr: trimmedDetails,
          es: trimmedDetails,
        }
      : {
          ar:
            lang === 'ar'
              ? activeDefaultDesc
              : `مهمة في ${branchObj?.label.ar || industry.workspace.name.ar}`,
          en:
            lang === 'en'
              ? activeDefaultDesc
              : `Task in ${branchObj?.label.en || industry.workspace.name.en}`,
          fr:
            lang === 'fr'
              ? activeDefaultDesc
              : `Tâche dans ${branchObj?.label.fr || branchObj?.label.en || industry.workspace.name.fr || industry.workspace.name.en}`,
          es:
            lang === 'es'
              ? activeDefaultDesc
              : `Tarea en ${branchObj?.label.es || branchObj?.label.en || industry.workspace.name.es || industry.workspace.name.en}`,
        };

    const step1Label: LocalizedText = {
      ar: lang === 'ar' ? ct.defaultStep1 : 'مراجعة المتطلبات والبيانات',
      en: lang === 'en' ? ct.defaultStep1 : 'Verify requirements',
      fr: lang === 'fr' ? ct.defaultStep1 : 'Vérifier les prérequis',
      es: lang === 'es' ? ct.defaultStep1 : 'Verificar requisitos',
    };

    const step2Label: LocalizedText = {
      ar: lang === 'ar' ? ct.defaultStep2 : 'التنفيذ وإرفاق التأكيد',
      en: lang === 'en' ? ct.defaultStep2 : 'Execute & confirm',
      fr: lang === 'fr' ? ct.defaultStep2 : 'Exécuter et confirmer',
      es: lang === 'es' ? ct.defaultStep2 : 'Ejecutar y confirmar',
    };

    const newTask: RuntimeTask = {
      id: `task-${Date.now()}`,
      title: { ar: finalTitle, en: finalTitle, fr: finalTitle, es: finalTitle },
      description: localizedDescription,
      groupId,
      categoryId,
      refCode: `${catObj?.prefix || 'OP'}-${Math.floor(400 + Math.random() * 500)}`,
      unitOrItemCode: `${catObj?.defaultUnitCode || 'OP-01'} · ${timeSlot}`,
      entityLabel: industry.name,
      locationLabel: branchObj ? branchObj.label : industry.workspace.name,
      assigneeId: assigneeId || industry.team[0].id,
      assignedById: industry.team[0].id,
      priority,
      status: 'pending',
      dueOffsetDays,
      createdOffsetDays: 0,
      taskType,
      steps: [
        {
          id: `step-${Date.now()}-1`,
          label: step1Label,
          done: false,
        },
        {
          id: `step-${Date.now()}-2`,
          label: step2Label,
          done: false,
        },
      ],
      attachments: [],
      comments: [],
      remindersCount: 1,
      progress: 0,
      hasReminder: true,
      hasAlarm: priority === 'high',
      notes: [],
    };

    onCreateTask(newTask);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start"
    >
      {/* Scrollable Form Fields */}
      <div
        data-tour-id="create.scroll-body"
        data-tour-scroll="create.scroll-body"
        className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3"
      >
        {/* 3-Mode Type Selector */}
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              {
                id: 'task' as const,
                icon: CheckCircle2,
                title: ct.typeTask,
                sub: ct.typeTaskSub,
              },
              {
                id: 'appointment' as const,
                icon: Calendar,
                title: ct.typeAppointment,
                sub: ct.typeAppointmentSub,
              },
              {
                id: 'todo' as const,
                icon: ListChecks,
                title: ct.typeTodo,
                sub: ct.typeTodoSub,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = taskType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-tour-id={`create.type.${item.id}`}
                onClick={() => setTaskType(item.id)}
                className={`min-h-[68px] rounded-2xl p-2 border text-center transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  active
                    ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)]'
                    : 'bg-[var(--phone-surface)] border-[var(--phone-border)] text-slate-500'
                }`}
              >
                <Icon
                  className={`size-4.5 ${
                    active ? 'text-[var(--phone-accent)]' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[12px] font-bold leading-tight ${
                    active ? 'text-[var(--phone-accent)]' : 'text-slate-900'
                  }`}
                >
                  {item.title}
                </span>
                <span className="text-[12px] text-slate-500 leading-tight truncate max-w-full">
                  {item.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Title * Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-1.5 shadow-2xs">
          <label className="block text-[12px] font-semibold text-slate-700">
            {ct.titleLabel} <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            data-tour-id="create.title-input"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder={ct.titlePlaceholder}
            className="w-full min-h-[40px] bg-slate-50 rounded-xl border border-slate-200 px-3 py-2 text-[14px] font-medium text-slate-900 placeholder:text-slate-400 focus:border-[var(--phone-accent)] focus:outline-none"
          />
          {error && <p className="text-[12px] text-rose-600 font-semibold">{error}</p>}
        </div>

        {/* Where Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
            <FolderKanban className="size-4 text-slate-500" />
            {ct.whereLabel}
          </span>

          <div className="space-y-2">
            <div className="relative min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <select
                  data-tour-id="create.branch-select"
                  value={groupId}
                  onChange={(e) => setGroupId(e.target.value)}
                  aria-label={ct.branchAria}
                  className="w-full bg-transparent text-[13px] font-bold text-slate-900 focus:outline-none appearance-none cursor-pointer"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {pickText(b.label)}
                    </option>
                  ))}
                </select>
                <span className="block text-[12px] text-slate-500">
                  {ct.workspaceTask}
                </span>
              </div>
              <ChevronsUpDown className="size-4 text-slate-400 shrink-0 pointer-events-none" />
            </div>

            <div className="relative min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <select
                  data-tour-id="create.assignee-select"
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  aria-label={ct.assigneeAria}
                  className="w-full bg-transparent text-[13px] font-bold text-slate-900 focus:outline-none appearance-none cursor-pointer"
                >
                  {industry.team.map((m) => (
                    <option key={m.id} value={m.id}>
                      {pickText(m.name)}
                    </option>
                  ))}
                </select>
                <span className="block text-[12px] text-slate-500">
                  {ct.assignedTo}
                </span>
              </div>
              <ChevronsUpDown className="size-4 text-slate-400 shrink-0 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Date & Time Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
            <Calendar className="size-4 text-slate-500" />
            {ct.dateTimeLabel}
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="min-h-[42px] flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-2.5 py-2">
              <Calendar className="size-4 text-slate-400 shrink-0" />
              <select
                data-tour-id="create.day-select"
                value={dueOffsetDays}
                onChange={(e) => setDueOffsetDays(Number(e.target.value))}
                aria-label={ct.pickDayAria}
                className="w-full min-w-0 bg-transparent text-[12px] font-semibold text-slate-800 focus:outline-none"
              >
                {dueOptions.map((offset) => (
                  <option key={offset} value={offset}>
                    {formatRelativeDue(offset, lang).short}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-h-[42px] flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-2.5 py-2">
              <Clock className="size-4 text-slate-400 shrink-0" />
              <select
                data-tour-id="create.time-select"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                aria-label={ct.pickTimeAria}
                className="w-full min-w-0 bg-transparent text-[12px] font-semibold text-slate-800 focus:outline-none"
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Chips */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
            <Tag className="size-4 text-slate-500" />
            {ct.categoryLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {industry.categories.map((cat) => {
              const active = categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-tour-id={`create.category.${cat.id}`}
                  onClick={() => setCategoryId(cat.id)}
                  className={`min-h-[40px] rounded-xl px-3 py-1.5 text-[12px] font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-[var(--phone-accent-soft)] border-[var(--phone-accent)] text-[var(--phone-accent)] font-bold'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {pickText(cat.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Priority Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-2.5 shadow-2xs">
          <span className="block text-[12px] font-semibold text-slate-700">
            {ct.priorityLabel}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'low' as const, label: pr.low, dot: '#0d9488' },
                { id: 'medium' as const, label: pr.medium, dot: '#d97706' },
                { id: 'high' as const, label: pr.high, dot: '#e11d48' },
              ] as const
            ).map((p) => {
              const active = priority === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  data-tour-id={`create.priority.${p.id}`}
                  onClick={() => setPriority(p.id)}
                  className={`min-h-[40px] rounded-xl py-2 px-2 border text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="size-2 rounded-full" style={{ backgroundColor: p.dot }} />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Details Card */}
        <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3.5 space-y-1.5 shadow-2xs">
          <label className="block text-[12px] font-semibold text-slate-700">
            {ct.detailsLabel}
          </label>
          <textarea
            rows={2}
            data-tour-id="create.details-textarea"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={ct.detailsPlaceholder}
            className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-[var(--phone-accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Pinned Footer with Primary Save/Add Button + Voice Input */}
      <div className="shrink-0 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] px-3.5 py-2.5 flex items-center gap-2">
        <button
          type="submit"
          data-tour-id="create.submit-btn"
          className="flex-1 min-h-[44px] rounded-xl bg-[var(--phone-accent)] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-xs cursor-pointer"
        >
          <CheckCircle2 className="size-4.5" />
          <span>{ct.addTask}</span>
        </button>

        <button
          type="button"
          data-tour-id="create.voice-btn"
          onClick={() => onShowToast(ct.voiceToast)}
          aria-label={ct.voiceAria}
          className="size-11 rounded-xl bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Mic className="size-5" />
        </button>
      </div>
    </form>
  );
});

export default CreateTaskScreen;
