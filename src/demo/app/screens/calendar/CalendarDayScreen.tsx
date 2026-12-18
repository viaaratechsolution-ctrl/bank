import React, { useMemo } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { isTaskOverdue, useZekyStore } from '../../store';
import { localizeOption, localizePeopleList, localizeSubLabel } from '../../i18n/phoneDict';
import { NOW_DATE_KEY, NOW_MINUTES } from '../../constants';
import { formatAxisTime, formatDayMonthTitle, timeToMinutes } from '../../utils/time';
import { PackEvent, PackTask } from '../../../../data/packs/types';

type TimelineItem =
  | { kind: 'event'; sortMin: number; time: string; ev: PackEvent }
  | { kind: 'task'; sortMin: number; time: string | null; task: PackTask }
  | { kind: 'now'; sortMin: number };

export const CalendarDayScreen: React.FC = () => {
  const {
    data,
    nav,
    locale,
    dict,
    setCalendarView,
    openEventDetail,
    openTaskDetail,
    getSpaceName,
  } = useZekyStore();
  const { timeFormat } = data.settings;
  const dateKey = data.selectedDateKey;

  const items = useMemo<TimelineItem[]>(() => {
    const list: TimelineItem[] = [];

    for (const ev of data.events) {
      if (ev.dateKey !== dateKey) continue;
      if (!data.calendar.visible[ev.calendar]) continue;
      list.push({
        kind: 'event',
        sortMin: timeToMinutes(ev.startTime),
        time: ev.startTime,
        ev,
      });
    }

    if (data.calendar.addZekyOn) {
      for (const task of data.tasks) {
        if (task.dateKey !== dateKey) continue;
        list.push({
          kind: 'task',
          sortMin: timeToMinutes(task.time),
          time: task.time,
          task,
        });
      }
    }

    if (dateKey === NOW_DATE_KEY) {
      list.push({ kind: 'now', sortMin: NOW_MINUTES });
    }

    return list.sort((a, b) => a.sortMin - b.sortMin);
  }, [data.events, data.tasks, data.calendar.visible, data.calendar.addZekyOn, dateKey]);

  const getTaskClasses = (tone: string, done: boolean, overdue: boolean) => {
    if (done) {
      return {
        box: 'bg-[#F3F4F8]',
        title: 'text-[#767B93]',
        sub: 'text-[#8B90A6]',
      };
    }
    if (overdue || tone === 'red') {
      return {
        box: 'bg-[#FDE8E8]',
        title: 'text-[#B42318]',
        sub: 'text-[#C83E37]',
      };
    }
    if (tone === 'amber') {
      return {
        box: 'bg-[#FEF0C7]',
        title: 'text-[#8D5B04]',
        sub: 'text-[#A97822]',
      };
    }
    return {
      box: 'bg-[#EBEEFF]',
      title: 'text-[#2E38D6]',
      sub: 'text-[#6B74CE]',
    };
  };

  const viewChipMap = {
    [dict.calendar.views.Month]: 'Month',
    [dict.calendar.views.Week]: 'Week',
    [dict.calendar.views.Day]: 'Day',
  } as const;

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
        <button
          type="button"
          data-demo-id="cal-new-event"
          aria-label={dict.calendar.newEvent}
          onClick={() => nav.openSheet('new-event')}
          className="p-1 rounded-lg hover:bg-[#F3F4F8] text-[#0C0C1A] cursor-pointer"
        >
          <Plus className="size-[22px] stroke-[2.2]" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3">
        {formatDayMonthTitle(dateKey, locale)}
      </h1>

      <ChipsRow
        items={[dict.calendar.views.Month, dict.calendar.views.Week, dict.calendar.views.Day]}
        active={dict.calendar.views.Day}
        dataDemoIdMap={{
          [dict.calendar.views.Month]: 'cal-view-month',
          [dict.calendar.views.Week]: 'cal-view-week',
          [dict.calendar.views.Day]: 'cal-view-day',
        }}
        onSelect={(label) => {
          const item = viewChipMap[label] || 'Day';
          if (item === 'Month') {
            setCalendarView('Month');
            nav.replace('calendar-month');
          } else if (item === 'Week') {
            setCalendarView('Week');
            nav.replace('calendar-month');
          }
        }}
        className="mb-5"
      />

      {items.length === 0 ? (
        <p className="text-[13.5px] font-medium text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            if (item.kind === 'now') {
              return (
                <div key="now-line" className="flex items-center gap-3">
                  <span className="w-[42px] shrink-0 text-[11px] font-bold text-[#232CE6] tabular-nums">
                    {formatAxisTime('10:20', timeFormat, locale)}
                  </span>
                  <div className="flex-1 flex items-center">
                    <span className="size-[7px] rounded-full bg-[#232CE6] -ms-1" />
                    <span className="flex-1 h-[2px] bg-[#232CE6]" />
                  </div>
                </div>
              );
            }

            if (item.kind === 'event') {
              const ev = item.ev;
              return (
                <div key={ev.id} className="flex items-start gap-3">
                  <span className="w-[42px] shrink-0 text-[11px] font-medium text-[#8B90A6] tabular-nums pt-2">
                    {formatAxisTime(ev.startTime, timeFormat, locale)}
                  </span>
                  <button
                    type="button"
                    data-demo-id={`cal-event-${ev.id}`}
                    onClick={() => openEventDetail(ev.id)}
                    className="flex-1 text-start rounded-[14px] bg-[#232CE6] px-4 py-3.5 min-h-[84px] text-white hover:bg-[#1D24C9] transition-colors cursor-pointer"
                  >
                    <p className="text-[14.5px] font-bold leading-snug">{ev.title}</p>
                    <p className="text-[12px] font-medium text-white/80 mt-0.5">
                      {localizeOption(ev.place, locale)}
                      {ev.people ? dict.calendar.withLabel(localizePeopleList(ev.people, locale)) : ''}
                    </p>
                  </button>
                </div>
              );
            }

            const t = item.task;
            const overdue = isTaskOverdue(t);
            const cls = getTaskClasses(t.tone, t.done, overdue);
            return (
              <div key={t.id} className="flex items-start gap-3">
                <span className="w-[42px] shrink-0 text-[11px] font-medium text-[#8B90A6] tabular-nums pt-2">
                  {t.time ? formatAxisTime(t.time, timeFormat, locale) : dict.common.any}
                </span>
                <button
                  type="button"
                  onClick={() => openTaskDetail(t.id)}
                  className={`flex-1 text-start rounded-[14px] px-4 py-3 cursor-pointer ${cls.box}`}
                >
                  <p className={`text-[14px] font-bold leading-snug ${cls.title}`}>{t.title}</p>
                  <p className={`text-[11.5px] font-medium mt-0.5 ${cls.sub}`}>
                    {localizeSubLabel(t.subLabel, locale) || getSpaceName(t.spaceId)}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
