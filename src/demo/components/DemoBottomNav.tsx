import React from 'react';
import { BarChart3, ClipboardList, Home, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatNumberLocale } from '../../utils/dates';
import { DemoScreenId } from '../demoTypes';

interface DemoBottomNavProps {
  activeScreen: DemoScreenId;
  onSelect: (screen: DemoScreenId) => void;
  unreadChatCount?: number;
}

export const DemoBottomNav: React.FC<DemoBottomNavProps> = React.memo(({
  activeScreen,
  onSelect,
  unreadChatCount = 0,
}) => {
  const { lang, t } = useLanguage();
  const bn = t.demo.bottomNav;

  const resolvedTab: 'home' | 'tasks' | 'team-chat' | 'performance' =
    activeScreen === 'tasks' ||
    activeScreen === 'task-details' ||
    activeScreen === 'create-task' ||
    activeScreen === 'my-task'
      ? 'tasks'
      : activeScreen === 'team-chat'
        ? 'team-chat'
        : activeScreen === 'performance'
          ? 'performance'
          : 'home';

  const items: {
    id: 'home' | 'tasks' | 'team-chat' | 'performance';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    {
      id: 'home',
      label: bn.home,
      icon: Home,
    },
    {
      id: 'tasks',
      label: bn.tasks,
      icon: ClipboardList,
    },
    {
      id: 'team-chat',
      label: bn.chat,
      icon: MessageSquare,
      badge: unreadChatCount,
    },
    {
      id: 'performance',
      label: bn.performance,
      icon: BarChart3,
    },
  ];

  return (
    <nav
      aria-label={bn.aria}
      className="shrink-0 z-30 bg-[var(--phone-surface)] border-t border-[var(--phone-border)] grid grid-cols-4 items-center px-1.5 py-1"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = resolvedTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            data-tour-id={item.id === 'team-chat' ? 'nav.chat' : `nav.${item.id}`}
            onClick={() => onSelect(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer ${
              isActive
                ? 'text-[var(--phone-accent)] bg-[var(--phone-accent-soft)]'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <span className="relative inline-flex items-center justify-center">
              <Icon className="size-[18px] stroke-[2]" />
              {item.badge && item.badge > 0 ? (
                <span className="absolute -top-1 -end-2 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[12px] font-bold flex items-center justify-center leading-none tabular-nums">
                  {formatNumberLocale(item.badge, lang)}
                </span>
              ) : null}
            </span>
            <span className="text-[12px] font-bold leading-tight whitespace-nowrap truncate max-w-full">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
});
