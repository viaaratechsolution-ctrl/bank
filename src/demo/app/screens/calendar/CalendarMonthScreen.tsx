import React, { useMemo, useState } from 'react';
import { ChevronLeft, Plus, Search } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { SearchField } from '../../components/SearchField';
import { useZekyStore, isTaskOverdue } from '../../store';
import { localizeSubLabel } from '../../i18n/phoneDict';
import { NOW_DATE_KEY } from '../../constants';
import {
  formatAxisTime,
  formatDateHeading,
  formatTime,
  getDecemberGrid,
  getOrderedStripDays,
  getWeekHeaders,
  timeToMinutes,
} from '../../utils/time';

export const CalendarMonthScreen: React.FC = () => {
  const {
    data,
    nav,
    locale,
    isRtl,
    dict,
    setSelectedDateKey,
    setCalendarView,
    openEventDetail,
    openTaskDetail,
    getSpaceName,
  } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const { weekStartsOn, timeFormat } = data.settings;
  const weekHeaders = useMemo(() => getWeekHeaders(weekStartsOn, locale), [weekStartsOn, locale]);
  const grid = useMemo(() => getDecemberGrid(weekStartsOn), [weekStartsOn]);
  const stripDays = useMemo(
    () => getOrderedStripDays(weekStartsOn, locale),
    [weekStartsOn, locale]
  );

  const isEventVisible = (cal: 'work' | 'personal' | 'holidays') => {
    if (!data.calendar.visible[cal]) return false;
    return true;
  };

  const countByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const ev of data.events) {
      if (!isEventVisible(ev.calendar)) continue;
      map.set(ev.dateKey, (map.get(ev.dateKey) || 0) + 1);
    }
    if (data.calendar.addZekyOn) {
      for (const t of data.tasks) {
        if (!t.dateKey) continue;
        map.set(t.dateKey, (map.get(t.dateKey) || 0) + 1);
      }
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.events, data.tasks, data.calendar.visible, data.calendar.addZekyOn]);

  const q = query.trim().toLowerCase();

  const dayEvents = useMemo(
    () =>
      data.events
        .filter((ev) => {
          if (!isEventVisible(ev.calendar)) return false;
          if (q) return ev.title.toLowerCase().includes(q) || ev.place.toLowerCase().includes(q);
          return ev.dateKey === data.selectedDateKey;
        })
        .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data.events, data.selectedDateKey, data.calendar.visible, q]
  );

  const dayTasks = useMemo(
    () =>
      data.calendar.addZekyOn
        ? data.tasks
            .filter((t) => {
              if (!t.dateKey) return false;
              if (q) return t.title.toLowerCase().includes(q);
              return t.dateKey === data.selectedDateKey;
            })
            .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time))
        : [],
    [data.tasks, data.selectedDateKey, data.calendar.addZekyOn, q]
  );

  const totalItems = dayEvents.length + dayTasks.length;

  const isWeekView = data.calendarView === 'Week';
  const viewChipMap = {
    [dict.calendar.views.Month]: 'Month',
    [dict.calendar.views.Week]: 'Week',
    [dict.calendar.views.Day]: 'Day',
  } as const;
  const activeViewLabel =
    data.calendarView === 'Day' ? dict.calendar.views.Month : dict.calendar.views[data.calendarView];

  const getTaskToneClasses = (tone: string, done: boolean, overdue: boolean) => {
    if (done) return 'bg-[#F3F4F8] text-[#767B93]';
    if (overdue || tone === 'red') return 'bg-[#FDE8E8] text-[#B42318]';
    if (tone === 'amber') return 'bg-[#FEF0C7] text-[#8D5B04]';
    return 'bg-[#EBEEFF] text-[#2E38D6]';
  };

  const getTaskSubClasses = (tone: string, done: boolean, overdue: boolean) => {
    if (done) return 'text-[#8B90A6]';
    if (overdue || tone === 'red') return 'text-[#C83E37]';
    if (tone === 'amber') return 'text-[#A97822]';
    return 'text-[#6B74CE]';
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <div className="flex items-center gap-3 text-[#0C0C1A]">
          <button
            type="button"
            aria-label={dict.calendar.searchCalendar}
            onClick={() => {
              setSearchOpen((v) => {
                if (v) setQuery('');
                return !v;
              });
            }}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <Search className="size-[19px] stroke-[2]" />
          </button>
          <button
            type="button"
            data-demo-id="cal-new-event"
            aria-label={dict.calendar.newEvent}
            onClick={() => nav.openSheet('new-event')}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] cursor-pointer"
          >
            <Plus className="size-[22px] stroke-[2.2]" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={dict.calendar.searchEventsOrTasks}
          autoFocus
          className="mb-3"
        />
      )}

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3">
        {dict.calendar.december}
      </h1>

      <ChipsRow
        items={[dict.calendar.views.Month, dict.calendar.views.Week, dict.calendar.views.Day]}
        active={activeViewLabel}
        dataDemoIdMap={{
          [dict.calendar.views.Month]: 'cal-view-month',
          [dict.calendar.views.Week]: 'cal-view-week',
          [dict.calendar.views.Day]: 'cal-view-day',
        }}
        onSelect={(label) => {
          const item = viewChipMap[label] || 'Month';
          if (item === 'Day') {
            setCalendarView('Day');
            nav.replace('calendar-day');
          } else if (item === 'Week') {
            setCalendarView('Week');
          } else {
            setCalendarView('Month');
          }
        }}
        className="mb-4"
      />

      {!q && !isWeekView && (
        <>
          <div className="grid grid-cols-7 text-center mb-1">
            {weekHeaders.map((w, i) => (
              <span key={i} className="text-[11px] font-semibold text-[#8B90A6] py-1">
                {w}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center mb-5">
            {grid.map((cell) => {
              const selected = cell.dateKey === data.selectedDateKey;
              const dots = Math.min(3, countByDate.get(cell.dateKey) || 0);
              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  data-demo-id={`cal-day-${cell.dateKey}`}
                  onClick={() => setSelectedDateKey(cell.dateKey)}
                  className="flex flex-col items-center justify-start py-1 cursor-pointer group"
                >
                  <span
                    className={`size-[34px] rounded-[11px] flex items-center justify-center text-[13.5px] font-semibold tabular-nums transition-colors ${
                      selected
                        ? 'bg-[#232CE6] text-white font-bold'
                        : cell.muted
                          ? 'text-[#B5B9CC]'
                          : 'text-[#0C0C1A] group-hover:bg-[#F3F4F8]'
                    }`}
                  >
                    {cell.dayNum}
                  </span>
                  <span className="h-[6px] flex items-center justify-center gap-[2.5px] mt-[2px]">
                    {dots > 0
                      ? Array.from({ length: dots }).map((_, di) => (
                          <span
                            key={di}
                            className="size-[3.5px] rounded-full bg-[#232CE6]"
                          />
                        ))
                      : null}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {!q && isWeekView && (
        <div className="grid grid-cols-7 gap-1 mb-5">
          {stripDays.map((sd) => {
            const selected = sd.dateKey === data.selectedDateKey;
            const dots = Math.min(3, countByDate.get(sd.dateKey) || 0);
            return (
              <button
                key={sd.dateKey}
                type="button"
                data-demo-id={`cal-day-${sd.dateKey}`}
                onClick={() => setSelectedDateKey(sd.dateKey)}
                className={`flex flex-col items-center justify-center rounded-[12px] py-2 transition-colors cursor-pointer ${
                  selected ? 'bg-[#232CE6] text-white' : 'hover:bg-[#F3F4F8] text-[#0C0C1A]'
                }`}
              >
                <span
                  className={`text-[10.5px] font-semibold ${
                    selected ? 'text-white/80' : 'text-[#8B90A6]'
                  }`}
                >
                  {locale === 'ar' ? sd.letter : sd.weekday}
                </span>
                <span className="text-[14px] font-bold tabular-nums mt-0.5">{sd.dayNum}</span>
                <span className="h-[5px] flex items-center gap-[2px] mt-1">
                  {dots > 0
                    ? Array.from({ length: dots }).map((_, i) => (
                        <span
                          key={i}
                          className={`size-[3.5px] rounded-full ${
                            selected ? 'bg-white' : 'bg-[#232CE6]'
                          }`}
                        />
                      ))
                    : null}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between mb-2.5 pt-3 border-t border-[#ECEEF5]">
        <span className="text-[12.5px] font-semibold text-[#767B93]">
          {q ? dict.calendar.searchResults : formatDateHeading(data.selectedDateKey, locale)}
        </span>
        <button
          type="button"
          onClick={() => {
            setCalendarView('Day');
            nav.push('calendar-day');
          }}
          className="text-[12.5px] font-bold text-[#232CE6] cursor-pointer"
        >
          {dict.calendar.itemsCount(totalItems)}
        </button>
      </div>

      {isWeekView && !q ? (
        <div className="space-y-3">
          {dayEvents.length === 0 && dayTasks.length === 0 && (
            <p className="text-[13px] font-medium text-[#8B90A6] py-6 text-center">
              {dict.common.nothingHere}
            </p>
          )}
          {dayEvents.map((ev) => (
            <div key={ev.id} className="flex items-start gap-3">
              <span className="w-[42px] shrink-0 text-[11px] font-medium text-[#8B90A6] tabular-nums pt-2">
                {formatAxisTime(ev.startTime, timeFormat, locale)}
              </span>
              <button
                type="button"
                data-demo-id={`cal-event-${ev.id}`}
                onClick={() => openEventDetail(ev.id)}
                className="flex-1 text-start rounded-[14px] bg-[#232CE6] px-4 py-3 text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
              >
                <p className="text-[14px] font-bold leading-snug">{ev.title}</p>
                <p className="text-[11.5px] font-medium text-white/80 mt-0.5">
                  {formatTime(ev.startTime, timeFormat, locale)} {dict.calendar.toWord}{' '}
                  {formatTime(ev.endTime, timeFormat, locale)}
                  {isRtl ? '، ' : ', '}
                  {ev.place}
                </p>
              </button>
            </div>
          ))}
          {data.selectedDateKey === NOW_DATE_KEY && (
            <div className="flex items-center gap-3">
              <span className="w-[42px] shrink-0 text-[11px] font-bold text-[#232CE6] tabular-nums">
                {formatAxisTime('10:20', timeFormat, locale)}
              </span>
              <div className="flex-1 flex items-center">
                <span className="size-[7px] rounded-full bg-[#232CE6] -ms-1" />
                <span className="flex-1 h-[2px] bg-[#232CE6]" />
              </div>
            </div>
          )}
          {dayTasks.map((t) => {
            const overdue = isTaskOverdue(t);
            return (
              <div key={t.id} className="flex items-start gap-3">
                <span className="w-[42px] shrink-0 text-[11px] font-medium text-[#8B90A6] tabular-nums pt-2">
                  {t.time ? formatAxisTime(t.time, timeFormat, locale) : dict.common.any}
                </span>
                <button
                  type="button"
                  onClick={() => openTaskDetail(t.id)}
                  className={`flex-1 text-start rounded-[14px] px-4 py-3 cursor-pointer ${getTaskToneClasses(
                    t.tone,
                    t.done,
                    overdue
                  )}`}
                >
                  <p className="text-[14px] font-bold leading-snug">{t.title}</p>
                  <p
                    className={`text-[11.5px] font-medium mt-0.5 ${getTaskSubClasses(
                      t.tone,
                      t.done,
                      overdue
                    )}`}
                  >
                    {localizeSubLabel(t.subLabel, locale) || getSpaceName(t.spaceId)}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2.5">
          {totalItems === 0 && (
            <p className="text-[13px] font-medium text-[#8B90A6] py-6 text-center">
              {dict.common.nothingHere}
            </p>
          )}
          {dayEvents.map((ev) => (
            <button
              key={ev.id}
              type="button"
              data-demo-id={`cal-event-${ev.id}`}
              onClick={() => openEventDetail(ev.id)}
              className="w-full text-start rounded-[14px] bg-[#232CE6] px-4 py-3.5 text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
            >
              <p className="text-[14.5px] font-bold leading-snug">{ev.title}</p>
              <p className="text-[12px] font-medium text-white/80 mt-0.5">
                {formatTime(ev.startTime, timeFormat, locale)} {dict.calendar.toWord}{' '}
                {formatTime(ev.endTime, timeFormat, locale)}
                {isRtl ? '، ' : ', '}
                {ev.place}
              </p>
            </button>
          ))}
          {dayTasks.map((t) => {
            const overdue = isTaskOverdue(t);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => openTaskDetail(t.id)}
                className={`w-full text-start rounded-[14px] px-4 py-3.5 cursor-pointer ${getTaskToneClasses(
                  t.tone,
                  t.done,
                  overdue
                )}`}
              >
                <p className="text-[14.5px] font-bold leading-snug">{t.title}</p>
                <p
                  className={`text-[12px] font-medium mt-0.5 ${getTaskSubClasses(
                    t.tone,
                    t.done,
                    overdue
                  )}`}
                >
                  {localizeSubLabel(t.subLabel, locale) || getSpaceName(t.spaceId)}
                  {t.time ? `${isRtl ? '، ' : ', '}${formatTime(t.time, timeFormat, locale)}` : ''}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
