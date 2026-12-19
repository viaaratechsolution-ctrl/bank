import React, { useMemo, useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { HoldToTalkPill } from '../../components/TabBar';
import { SearchField } from '../../components/SearchField';
import { NOW_DATE_KEY } from '../../constants';
import { useZekyStore } from '../../store';
import { localizePeopleList, localizeSubLabel } from '../../i18n/phoneDict';
import {
  formatAxisTime,
  formatTime,
  getOrderedStripDays,
  timeToMinutes,
} from '../../utils/time';

export const TodayScreen: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    setSelectedDateKey,
    openTaskDetail,
    openEventDetail,
    getSpaceName,
  } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const stripDays = useMemo(
    () => getOrderedStripDays(data.settings.weekStartsOn, locale),
    [data.settings.weekStartsOn, locale]
  );

  const selectedKey = data.selectedDateKey;
  const isToday = selectedKey === NOW_DATE_KEY;
  const timeFmt = data.settings.timeFormat;

  const dayItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: {
      id: string;
      kind: 'task' | 'event';
      title: string;
      sub: string;
      time: string;
      tone: 'blue' | 'amber' | 'red' | 'lavender' | 'gray';
      done: boolean;
      tall?: boolean;
    }[] = [];

    // Events for selected day (respecting calendar visibility)
    data.events
      .filter((ev) => ev.dateKey === selectedKey && data.calendar.visible[ev.calendar])
      .forEach((ev) => {
        if (q && !ev.title.toLowerCase().includes(q) && !ev.place.toLowerCase().includes(q)) return;
        const peopleText =
          locale === 'ar'
            ? localizePeopleList(ev.people, locale)
            : ev.people.replace(
                ', ',
                locale === 'fr' ? ' et ' : locale === 'es' ? ' y ' : ' and '
              );
        list.push({
          id: ev.id,
          kind: 'event',
          title: ev.title,
          sub: ev.isMainMeeting ? dict.home.withPeople(peopleText) : ev.place,
          time: ev.startTime,
          tone: 'blue',
          done: false,
          tall: ev.isMainMeeting,
        });
      });

    // Tasks for selected day (skip duplicate main meeting task when event is shown)
    const mainEventShown = list.some((i) => i.kind === 'event' && i.id === 'ev-main');
    data.tasks
      .filter((t) => {
        if (data.settings.hideFinishedTasks && t.done && !(isToday && t.id === 't-done-morning')) {
          return false;
        }
        if (isToday && t.id === 't-overdue' && !t.done) return true; // Keep red overdue visible on Today
        if (t.dateKey !== selectedKey) return false;
        if (mainEventShown && t.id === 't-main') return false;
        return true;
      })
      .forEach((t) => {
        const spName = getSpaceName(t.spaceId);
        if (q && !t.title.toLowerCase().includes(q) && !spName.toLowerCase().includes(q)) return;
        list.push({
          id: t.id,
          kind: 'task',
          title: t.title,
          sub: t.done ? dict.common.done : localizeSubLabel(t.subLabel, locale) || spName,
          time: t.time || '18:00',
          tone: t.done ? 'gray' : t.tone,
          done: t.done,
          tall: t.id === 't-main',
        });
      });

    return list.sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
  }, [data.calendar.visible, data.events, data.settings.hideFinishedTasks, data.tasks, dict.common.done, dict.home, getSpaceName, isToday, locale, query, selectedKey]);

  const nowInsertIdx = isToday
    ? dayItems.findIndex((i) => timeToMinutes(i.time) >= 620)
    : -1;

  return (
    <div className="relative flex flex-1 min-h-0 flex-col bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-3 pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[30px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-none">
            {dict.home.todayTitle}
          </h1>
          <div className="flex items-center gap-2 text-[#0C0C1A]">
            <button
              type="button"
              aria-label={dict.common.search}
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setQuery('');
              }}
              className={`p-1.5 rounded-lg transition-colors active:scale-95 cursor-pointer ${
                searchOpen ? 'bg-[#ECEEFF] text-[#232CE6]' : 'hover:bg-[#F3F4F8]'
              }`}
            >
              <Search className="size-[20px] stroke-[2]" />
            </button>
            <button
              type="button"
              aria-label={dict.home.notifications}
              className="p-1.5 rounded-lg active:scale-95 transition-transform cursor-default"
            >
              <Bell className="size-[20px] stroke-[2]" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <SearchField
            value={query}
            onChange={setQuery}
            autoFocus
            className="mb-3"
          />
        )}

        {/* 7-day strip */}
        <div className="grid grid-cols-7 gap-1 mb-5 text-center">
          {stripDays.map((d) => {
            const active = d.dateKey === selectedKey;
            return (
              <button
                key={d.dateKey}
                type="button"
                onClick={() => setSelectedDateKey(d.dateKey)}
                className={`flex flex-col items-center justify-center rounded-[14px] py-2 transition-colors active:scale-95 cursor-pointer ${
                  active ? 'bg-[#232CE6] text-white' : 'text-[#0C0C1A] hover:bg-[#F3F4F8]'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold mb-1 ${
                    active ? 'text-white/80' : 'text-[#8B90A6]'
                  }`}
                >
                  {d.letter}
                </span>
                <span className="text-[14px] font-bold tabular-nums leading-none">
                  {d.dayNum}
                </span>
              </button>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="space-y-3">
          {dayItems.length === 0 ? (
            <p className="text-[13px] font-medium text-[#8B90A6] py-8 text-center">
              {dict.common.nothingHere}
            </p>
          ) : (
            dayItems.map((item, idx) => {
              const showNowLine = isToday && nowInsertIdx === idx;
              const blockClass =
                item.tone === 'blue'
                  ? 'bg-[#232CE6] text-white'
                  : item.tone === 'amber'
                    ? 'bg-[#FEF0C7] text-[#8D5B04]'
                    : item.tone === 'red'
                      ? 'bg-[#FDE8E8] text-[#B42318]'
                      : item.tone === 'lavender'
                        ? 'bg-[#EBEEFF] text-[#2E38D6]'
                        : 'bg-[#F3F4F8] text-[#767B93]';
              const subClass =
                item.tone === 'blue'
                  ? 'text-white/80'
                  : item.tone === 'amber'
                    ? 'text-[#A97822]'
                    : item.tone === 'red'
                      ? 'text-[#C83E37]'
                      : item.tone === 'lavender'
                        ? 'text-[#6B74CE]'
                        : 'text-[#8B90A6]';

              return (
                <React.Fragment key={`${item.kind}-${item.id}`}>
                  {showNowLine && (
                    <div className="flex items-center gap-3 py-0.5">
                      <span className="w-[42px] shrink-0 text-[11px] font-bold text-[#232CE6] tabular-nums">
                        {formatTime('10:20', timeFmt, locale).replace(/ (AM|PM|ص|م)/, '')}
                      </span>
                      <div className="flex-1 flex items-center">
                        <span className="size-[7px] rounded-full bg-[#232CE6] -ms-1" />
                        <span className="flex-1 h-[2px] bg-[#232CE6]" />
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <span className="w-[42px] shrink-0 text-[11px] font-medium text-[#8B90A6] tabular-nums pt-2.5">
                      {formatAxisTime(item.time, timeFmt, locale)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        item.kind === 'event'
                          ? openEventDetail(item.id)
                          : openTaskDetail(item.id)
                      }
                      className={`flex-1 text-start rounded-[14px] px-4 transition-all active:scale-[0.99] cursor-pointer ${blockClass} ${
                        item.tall ? 'py-4 min-h-[88px]' : 'py-3'
                      }`}
                    >
                      <p
                        className={`text-[14px] font-bold leading-snug ${
                          item.done ? 'line-through opacity-75' : ''
                        }`}
                      >
                        {item.title}
                      </p>
                      {!item.done && item.sub && (
                        <p className={`text-[11.5px] font-medium mt-0.5 ${subClass}`}>
                          {item.sub}
                        </p>
                      )}
                    </button>
                  </div>
                </React.Fragment>
              );
            })
          )}
          {isToday && nowInsertIdx === -1 && dayItems.length > 0 && (
            <div className="flex items-center gap-3 py-0.5">
              <span className="w-[42px] shrink-0 text-[11px] font-bold text-[#232CE6] tabular-nums">
                {formatTime('10:20', timeFmt, locale).replace(/ (AM|PM|ص|م)/, '')}
              </span>
              <div className="flex-1 flex items-center">
                <span className="size-[7px] rounded-full bg-[#232CE6] -ms-1" />
                <span className="flex-1 h-[2px] bg-[#232CE6]" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Hold to talk pill */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <div className="pointer-events-auto">
          <HoldToTalkPill onClick={() => nav.push('listening')} />
        </div>
      </div>
    </div>
  );
};
