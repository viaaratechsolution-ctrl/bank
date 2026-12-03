import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  DemoScreenId,
  IndustryConfig,
  IndustryNotificationConfig,
  IndustryTeamMember,
} from '../demoTypes';

interface DemoHeaderProps {
  screen: DemoScreenId;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  onRefresh?: () => void;
  onEdit?: () => void;
  industry: IndustryConfig;
  currentUser: IndustryTeamMember;
  notifications: IndustryNotificationConfig[];
  onNotificationClick: (notif: IndustryNotificationConfig) => void;
  onMarkAllRead: () => void;
  tourSync?: { epoch: number; showNotifs: boolean };
}

export const DemoHeader: React.FC<DemoHeaderProps> = React.memo(({
  screen,
  title,
  subtitle,
  onBack,
  onRefresh,
  onEdit,
  industry,
  notifications,
  onNotificationClick,
  onMarkAllRead,
  tourSync,
}) => {
  const { isRtl, t, pickText } = useLanguage();
  const [showNotifs, setShowNotifs] = useState(false);

  useEffect(() => {
    if (tourSync && tourSync.epoch > 0) {
      setShowNotifs(tourSync.showNotifs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSync?.epoch]);

  const hd = t.demo.header;
  const unreadCount = notifications.filter((n) => n.unread).length;
  const workspaceName = pickText(industry.workspace.name);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  // 1. TASK DETAILS HEADER
  if (screen === 'task-details') {
    return (
      <header className="relative z-30 shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            data-tour-id="header.back-btn"
            onClick={onBack}
            aria-label={hd.backAria}
            className="size-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-200/70 cursor-pointer shrink-0"
          >
            <BackArrow className="size-4.5" />
          </button>
          <div className="min-w-0 text-start">
            <h3 className="text-[14px] font-bold text-slate-900 leading-tight truncate">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[12px] text-slate-500 leading-tight truncate tabular-nums">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="min-h-[36px] inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[12px] font-bold bg-[var(--phone-accent-soft)] text-[var(--phone-accent)] border border-[var(--phone-accent-border)]">
            <Check className="size-3.5" />
            <span>{hd.taskBadge}</span>
          </span>

          <button
            type="button"
            data-tour-id="header.execute-btn"
            onClick={onEdit}
            className="min-h-[40px] rounded-xl bg-slate-100 border border-slate-200 px-3 py-1.5 text-[12px] font-bold text-slate-800 hover:bg-slate-200/70 cursor-pointer"
          >
            {hd.execute}
          </button>
        </div>
      </header>
    );
  }

  // 2. CREATE TASK HEADER
  if (screen === 'create-task') {
    return (
      <header className="relative z-30 shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3 py-2 flex items-center justify-between gap-2">
        <button
          type="button"
          data-tour-id="header.back-btn"
          onClick={onBack}
          aria-label={hd.backAria}
          className="size-10 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer shrink-0"
        >
          <BackArrow className="size-5" />
        </button>
        <div className="min-w-0 text-center flex-1">
          <h3 className="text-[15px] font-bold text-slate-900 truncate">{title}</h3>
          <p className="text-[12px] text-slate-500 truncate">{workspaceName}</p>
        </div>
        <span className="size-10 shrink-0" aria-hidden="true" />
      </header>
    );
  }

  // 3. UNIFIED WORKSPACE HEADER (Home / Tasks / My Tasks / Performance)
  return (
    <header className="relative z-30 shrink-0 bg-[var(--phone-surface)] border-b border-[var(--phone-border)] px-3 py-2 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        {screen !== 'home' && (
          <button
            type="button"
            data-tour-id="header.back-btn"
            onClick={onBack}
            aria-label={hd.backAria}
            className="size-10 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <BackArrow className="size-5" />
          </button>
        )}

        {/* Workspace Avatar Tile */}
        <span
          data-tour-id="header.avatar"
          className="size-10 rounded-xl bg-[var(--phone-accent)] text-white flex items-center justify-center text-[13px] font-extrabold shrink-0 shadow-xs"
        >
          {workspaceName.slice(0, 2)}
        </span>

        <div className="min-w-0 text-start flex-1">
          <h3 className="text-[14px] font-bold text-slate-900 leading-tight truncate">
            {screen === 'home' ? workspaceName : title}
          </h3>
          <p className="text-[12px] text-slate-500 leading-tight truncate mt-0.5">
            {subtitle || workspaceName}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-0.5 shrink-0">
        {/* Bell Notifications */}
        <button
          type="button"
          data-tour-id="header.bell-btn"
          onClick={() => setShowNotifs((v) => !v)}
          aria-label={hd.notificationsAria}
          className="relative size-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <Bell className="size-[18px]" />
          {unreadCount > 0 && (
            <span className="absolute top-2 end-2 size-2 rounded-full bg-rose-600 ring-2 ring-white" />
          )}
        </button>

        {/* Sync / Refresh */}
        <button
          type="button"
          data-tour-id="header.sync-btn"
          onClick={() => onRefresh?.()}
          aria-label={hd.syncAria}
          className="size-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <RefreshCw className="size-4.5" />
        </button>
      </div>

      {showNotifs && (
        <div
          role="dialog"
          data-tour-id="header.notif-dropdown"
          aria-label={hd.notificationsTitle}
          className="absolute end-3 top-14 w-[296px] max-w-[calc(100%-24px)] rounded-2xl bg-white border border-slate-200 shadow-2xl p-3 z-50 text-start"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
            <span className="text-[13px] font-bold text-slate-900">{hd.notificationsTitle}</span>
            <button
              type="button"
              data-tour-id="header.notif-mark-read"
              onClick={() => {
                onMarkAllRead();
                setShowNotifs(false);
              }}
              className="text-[12px] font-bold text-[var(--phone-accent)] cursor-pointer"
            >
              {hd.markRead}
            </button>
          </div>
          <ul className="space-y-1.5 max-h-56 overflow-y-auto no-scrollbar">
            {notifications.map((notif) => (
              <li key={notif.id}>
                <button
                  type="button"
                  data-tour-id={`header.notif-item-${notif.id}`}
                  onClick={() => {
                    setShowNotifs(false);
                    onNotificationClick(notif);
                  }}
                  className={`w-full text-start rounded-xl p-2.5 text-[12px] transition cursor-pointer flex items-start gap-2 border ${
                    notif.unread
                      ? 'bg-teal-50/70 border-teal-200'
                      : 'bg-slate-50 border-slate-200/70'
                  }`}
                >
                  <CheckCircle2
                    className={`size-4 mt-0.5 shrink-0 ${
                      notif.unread ? 'text-[var(--phone-accent)]' : 'text-slate-400'
                    }`}
                  />
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-slate-900 leading-snug">
                      {pickText(notif.title)}
                    </span>
                    <span className="block text-[12px] text-slate-500 mt-0.5">
                      {pickText(notif.time)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
});
