import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BellPlus,
  CalendarPlus,
  Camera,
  CheckCircle2,
  ClipboardList,
  FileText,
  Image as ImageIcon,
  Lock,
  Mic,
  MoreVertical,
  Paperclip,
  Send,
  Smile,
  Square,
  Users,
  Video,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatTemplate } from '../../i18n/loadLocale';
import { formatNumberLocale } from '../../utils/dates';
import { useMotionProfile } from '../../utils/motion';
import {
  IndustryConfig,
  IndustryTeamMember,
  RuntimeMessage,
  RuntimeTask,
} from '../demoTypes';

interface TeamChatScreenProps {
  industry: IndustryConfig;
  messages: RuntimeMessage[];
  tasks: RuntimeTask[];
  teamMap: Record<string, IndustryTeamMember>;
  isColleagueTyping?: boolean;
  onSendMessage: (text: string) => void;
  onOpenTask: (taskId: string) => void;
  onOpenCreateTask: () => void;
  onBack: () => void;
  onShowToast: (msg: string) => void;
  tourSync?: {
    epoch: number;
    input: string;
    showSecureBanner: boolean;
    showSendSheet: boolean;
    showInfoView: boolean;
  };
}

export const TeamChatScreen: React.FC<TeamChatScreenProps> = React.memo(({
  industry,
  messages,
  tasks,
  teamMap,
  isColleagueTyping = false,
  onSendMessage,
  onOpenTask,
  onOpenCreateTask,
  onBack,
  onShowToast,
  tourSync,
}) => {
  const { lang, isRtl, t, pickText } = useLanguage();
  const tc = t.demo.teamChat;
  const { isLiteMode, prefersReducedMotion } = useMotionProfile();
  const minimalMotion = isLiteMode || prefersReducedMotion;
  const [input, setInput] = useState(tourSync?.input ?? '');
  const [showSecureBanner, setShowSecureBanner] = useState(
    tourSync?.showSecureBanner ?? true
  );
  const [showSendSheet, setShowSendSheet] = useState(tourSync?.showSendSheet ?? false);
  const [showInfoView, setShowInfoView] = useState(tourSync?.showInfoView ?? false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  useEffect(() => {
    if (tourSync && tourSync.epoch > 0) {
      setInput(tourSync.input);
      setShowSecureBanner(tourSync.showSecureBanner);
      setShowSendSheet(tourSync.showSendSheet);
      setShowInfoView(tourSync.showInfoView);
      setIsRecording(false);
      setRecordSeconds(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSync?.epoch]);

  const threadRef = useRef<HTMLDivElement | null>(null);
  const pointerDownAtRef = useRef<number | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const tasksMap = Object.fromEntries(tasks.map((taskItem) => [taskItem.id, taskItem]));
  const lastAttachedMsgId = [...messages].reverse().find((m) => m.attachedTaskId)?.id;

  // Auto-scroll chat thread inside phone container to latest message
  useEffect(() => {
    const el = threadRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length, showInfoView, isColleagueTyping]);

  // Live voice note recording timer
  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const finishRecordingAndSend = () => {
    const duration = `0:${String(Math.max(1, recordSeconds)).padStart(2, '0')}`;
    setIsRecording(false);
    setRecordSeconds(0);
    onSendMessage(formatTemplate(tc.voiceNoteTemplate, { duration }));
  };

  const handleToggleRecord = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    if (!isRecording) {
      setRecordSeconds(1);
      setIsRecording(true);
      return;
    }
    finishRecordingAndSend();
  };

  const handleMicPointerDown = () => {
    pointerDownAtRef.current = performance.now();
    if (!isRecording) {
      setRecordSeconds(1);
      setIsRecording(true);
    }
  };

  const handleMicPointerUp = () => {
    const downAt = pointerDownAtRef.current;
    pointerDownAtRef.current = null;
    if (downAt !== null && performance.now() - downAt >= 220 && isRecording) {
      suppressNextClickRef.current = true;
      finishRecordingAndSend();
    }
  };

  // Channel Info Subview
  if (showInfoView) {
    return (
      <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
        <div className="shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            data-tour-id="chat.info-back-btn"
            onClick={() => setShowInfoView(false)}
            aria-label={tc.backAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <BackArrow className="size-5" />
          </button>
          <span className="text-[15px] font-bold text-slate-900">{tc.info}</span>
          <span className="size-10" aria-hidden="true" />
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar p-3.5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="size-11 rounded-full bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0">
                <Users className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-slate-900 truncate">
                  {pickText(industry.workspace.name)} • {tc.channelSuffix}
                </p>
                <p className="text-[12px] text-slate-500">
                  {formatNumberLocale(industry.team.length, lang)} {tc.membersCountSuffix}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-2.5 py-1 text-[12px] font-bold shrink-0">
              {tc.groupBadge}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3 text-center">
              <span className="block text-[18px] font-extrabold text-slate-900 tabular-nums">
                {formatNumberLocale(tasks.length, lang)}
              </span>
              <span className="text-[12px] text-slate-500">{tc.tasks}</span>
            </div>
            <div className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3 text-center">
              <span className="block text-[18px] font-extrabold text-slate-900 tabular-nums">
                {formatNumberLocale(industry.team.length, lang)}
              </span>
              <span className="text-[12px] text-slate-500">{tc.members}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[13px] font-bold text-slate-700">
              {tc.groupMembers}
            </p>
            {industry.team.map((m, idx) => (
              <div
                key={m.id}
                className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] p-3 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {m.avatar ? (
                    <img
                      src={m.avatar}
                      alt={pickText(m.name)}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="size-9 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <span className="size-9 rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] flex items-center justify-center text-[12px] font-bold shrink-0">
                      {m.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-slate-900 whitespace-nowrap truncate">
                      {pickText(m.name)}
                    </p>
                    <p className="text-[12px] text-slate-500 truncate">{pickText(m.role)}</p>
                  </div>
                </div>
                {idx === 0 && (
                  <span className="rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] px-2.5 py-0.5 text-[12px] font-bold shrink-0">
                    {tc.you}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[var(--phone-bg)] text-start">
      {/* Pinned Channel Header */}
      <div className="shrink-0 px-3 py-2 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            type="button"
            data-tour-id="chat.back-btn"
            onClick={onBack}
            aria-label={tc.backAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <BackArrow className="size-5" />
          </button>

          <span className="size-9 rounded-full bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0">
            <Users className="size-4.5" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-slate-900 leading-tight truncate">
              {pickText(industry.workspace.name)} • {tc.channelSuffix}
            </p>
            <p className="text-[12px] text-slate-500 leading-tight">
              {formatNumberLocale(industry.team.length, lang)} {tc.membersCountSuffix}
            </p>
          </div>
        </div>

        <button
          type="button"
          data-tour-id="chat.info-btn"
          onClick={() => setShowInfoView(true)}
          aria-label={tc.channelInfoAria}
          className="size-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
        >
          <MoreVertical className="size-4.5" />
        </button>
      </div>

      {/* Pinned Secure Chat Banner */}
      {showSecureBanner && (
        <div className="shrink-0 mx-3 mt-2 rounded-xl bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="size-6 rounded-full bg-white text-[var(--phone-accent)] flex items-center justify-center shrink-0 border border-[var(--phone-accent-border)]">
              <Lock className="size-3.5" />
            </span>
            <div className="min-w-0">
              <span className="block text-[12px] font-bold text-slate-900 leading-tight">
                {tc.secureChatTitle}
              </span>
              <span className="block text-[12px] text-slate-600 leading-tight truncate">
                {tc.secureChatDesc}
              </span>
            </div>
          </div>
          <button
            type="button"
            data-tour-id="chat.secure-banner-close"
            onClick={() => setShowSecureBanner(false)}
            aria-label={tc.hideAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer shrink-0"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {/* Scrollable Messages Thread (Auto-scrolls to bottom) */}
      <div
        ref={threadRef}
        data-tour-id="chat.thread-scroll"
        data-tour-scroll="chat.thread-scroll"
        className="flex-1 min-h-0 overflow-y-auto touch-scroll no-scrollbar px-3.5 py-3 space-y-3"
      >
        {messages.map((msg) => {
          const sender = teamMap[msg.senderId] || industry.team[0];
          const attachedTask = msg.attachedTaskId ? tasksMap[msg.attachedTaskId] : undefined;
          const isSelf = Boolean(msg.isSelf);

          const messageBody = (
            <>
              {attachedTask && (
                <div className="flex justify-center">
                  <button
                    type="button"
                    data-tour-id={`chat.attached-task.${attachedTask.id}`}
                    data-tour-alias={
                      msg.id === lastAttachedMsgId ? 'chat.attached-task.latest' : undefined
                    }
                    onClick={() => onOpenTask(attachedTask.id)}
                    className="min-h-[40px] inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-[var(--phone-accent)] px-3 py-1.5 text-[12px] transition cursor-pointer shadow-2xs"
                  >
                    <ClipboardList className="size-4 text-amber-600 shrink-0" />
                    <span className="font-semibold text-slate-700">
                      {tc.teamTaskAdded}
                    </span>
                    <span className="rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] px-2.5 py-0.5 text-[12px] font-bold">
                      {tc.view}
                    </span>
                  </button>
                </div>
              )}

              {msg.text && (
                <div className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'} space-y-1`}>
                  {!isSelf && (
                    <span className="text-[12px] font-bold text-slate-700 px-1 whitespace-nowrap">
                      {pickText(sender.name)}
                    </span>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed break-words shadow-2xs ${
                      isSelf
                        ? 'bg-[var(--phone-accent)] text-white font-medium'
                        : 'bg-[var(--phone-surface)] border border-[var(--phone-border)] text-slate-800'
                    }`}
                  >
                    <p>{pickText(msg.text)}</p>
                  </div>

                  <span className="text-[12px] text-slate-400 px-1">
                    {pickText(msg.time)}
                  </span>
                </div>
              )}
            </>
          );

          if (minimalMotion) {
            return (
              <div key={msg.id} className="space-y-2">
                {messageBody}
              </div>
            );
          }

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="space-y-2"
            >
              {messageBody}
            </motion.div>
          );
        })}

        {isColleagueTyping && !minimalMotion && (
          <div className="flex items-start">
            <div
              aria-label={tc.typingAria}
              className="rounded-2xl bg-[var(--phone-surface)] border border-[var(--phone-border)] px-3.5 py-2.5 inline-flex items-center gap-1.5 shadow-2xs"
            >
              <span className="size-1.5 rounded-full bg-slate-400 typing-dot-1" />
              <span className="size-1.5 rounded-full bg-slate-400 typing-dot-2" />
              <span className="size-1.5 rounded-full bg-slate-400 typing-dot-3" />
            </div>
          </div>
        )}
      </div>

      {/* Pinned Composer Bar (Always Visible Above Bottom Nav: Input + Voice Record Mic + Send) */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] px-2.5 py-2 flex items-center gap-1.5"
      >
        <div className="flex-1 min-w-0 min-h-[42px] rounded-full bg-slate-100 border border-slate-200 px-2.5 flex items-center gap-1.5">
          <button
            type="button"
            data-tour-id="chat.emoji-btn"
            onClick={() => onSendMessage('👍')}
            aria-label={tc.emojiAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
          >
            <Smile className="size-4" />
          </button>

          {isRecording ? (
            <div className="flex-1 min-w-0 flex items-center gap-2">
              <span className="flex items-center gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((barIdx) => (
                  <span
                    key={barIdx}
                    className={`w-[2.5px] h-full rounded-full bg-rose-600 ${
                      minimalMotion ? '' : 'voice-wave-bar'
                    }`}
                    style={
                      minimalMotion
                        ? undefined
                        : { animationDelay: `${barIdx * 110}ms` }
                    }
                  />
                ))}
              </span>
              <span className={`min-w-0 text-[12px] font-bold text-rose-600 truncate tabular-nums ${minimalMotion ? '' : 'animate-pulse'}`}>
                {formatTemplate(tc.recordingTemplate, {
                  seconds: String(recordSeconds).padStart(2, '0'),
                })}
              </span>
            </div>
          ) : (
            <input
              type="text"
              data-tour-id="chat.text-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tc.typeMessagePlaceholder}
              className="flex-1 min-w-0 bg-transparent text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          )}

          <button
            type="button"
            data-tour-id="chat.attach-btn"
            onClick={() => setShowSendSheet(true)}
            aria-label={tc.attachAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
          >
            <Paperclip className="size-4" />
          </button>
        </div>

        {/* Voice Record (Mic) Button — Always Visible */}
        <button
          type="button"
          data-tour-id="chat.mic-record-btn"
          onPointerDown={handleMicPointerDown}
          onPointerUp={handleMicPointerUp}
          onPointerCancel={() => {
            pointerDownAtRef.current = null;
          }}
          onClick={handleToggleRecord}
          aria-label={isRecording ? tc.stopRecordAria : tc.recordAria}
          className={`size-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition shadow-2xs ${
            isRecording
              ? 'bg-rose-600 text-white'
              : 'bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] hover:bg-teal-100'
          }`}
        >
          {isRecording ? <Square className="size-4 fill-current" /> : <Mic className="size-4.5" />}
        </button>

        {/* Send Button — Always Visible */}
        <button
          type="submit"
          data-tour-id="chat.send-btn"
          aria-label={tc.sendAria}
          className="size-10 rounded-full bg-[var(--phone-accent)] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-2xs"
        >
          <Send className={`size-4 ${isRtl ? '-scale-x-100' : ''}`} />
        </button>
      </form>

      {/* "Send or Create" Bottom Sheet inside Phone */}
      {showSendSheet && (
        <div className="absolute inset-0 z-40 bg-slate-950/45 flex items-end">
          <div className="w-full rounded-t-3xl bg-white border-t border-slate-200 p-4 space-y-4 shadow-2xl">
            <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-[15px] font-bold text-slate-900">
                  {tc.sendOrCreate}
                </p>
                <p className="text-[12px] text-slate-500">
                  {tc.sendOrCreateSub}
                </p>
              </div>
              <button
                type="button"
                data-tour-id="chat.sheet.close-btn"
                onClick={() => setShowSendSheet(false)}
                className="min-h-[40px] rounded-full bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] px-3 py-1.5 text-[12px] font-bold cursor-pointer"
              >
                {tc.close}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {(
                [
                  { id: 'gallery', label: tc.gallery, icon: ImageIcon, cls: 'bg-indigo-50 text-indigo-600' },
                  { id: 'camera', label: tc.camera, icon: Camera, cls: 'bg-blue-50 text-blue-600' },
                  { id: 'video', label: tc.video, icon: Video, cls: 'bg-rose-50 text-rose-600' },
                  { id: 'file', label: tc.file, icon: FileText, cls: 'bg-[var(--phone-accent-soft)] text-[var(--phone-accent)]' },
                ] as const
              ).map((m) => {
                const MIcon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    data-tour-id={`chat.sheet.${m.id}`}
                    onClick={() => {
                      setShowSendSheet(false);
                      onShowToast(formatTemplate(tc.openedMediaTemplate, { label: m.label }));
                    }}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-2.5 flex flex-col items-center gap-1.5 cursor-pointer"
                  >
                    <span className={`size-9 rounded-full flex items-center justify-center ${m.cls}`}>
                      <MIcon className="size-4" />
                    </span>
                    <span className="text-[12px] font-medium text-slate-700">{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-bold text-slate-900">
                {tc.quickActions}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-tour-id="chat.sheet.add-task"
                  onClick={() => {
                    setShowSendSheet(false);
                    onOpenCreateTask();
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-3 py-2 text-[12px] font-bold cursor-pointer"
                >
                  <CheckCircle2 className="size-4" />
                  <span>{tc.addTask}</span>
                </button>

                <button
                  type="button"
                  data-tour-id="chat.sheet.add-appointment"
                  onClick={() => {
                    setShowSendSheet(false);
                    onOpenCreateTask();
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-3 py-2 text-[12px] font-bold cursor-pointer"
                >
                  <CalendarPlus className="size-4" />
                  <span>{tc.addAppointment}</span>
                </button>

                <button
                  type="button"
                  data-tour-id="chat.sheet.quick-reminder"
                  onClick={() => {
                    setShowSendSheet(false);
                    onShowToast(tc.quickReminderToast);
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[var(--phone-accent-soft)] border border-[var(--phone-accent-border)] text-[var(--phone-accent)] px-3 py-2 text-[12px] font-bold cursor-pointer"
                >
                  <BellPlus className="size-4" />
                  <span>{tc.quickReminder}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default TeamChatScreen;
