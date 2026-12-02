import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { CoverageRow, TourPlaybackStatus } from './tourTypes';

interface TourCoverageReportProps {
  rows: CoverageRow[];
  exercisedCount: number;
  totalCount: number;
  percent: number;
  status: TourPlaybackStatus;
  currentStepId: string;
}

const REPORT_COPY = {
  ar: {
    title: 'تقرير تغطية الجولة التفاعلية — البنوك (?coverage=1)',
    running: 'جاري تشغيل التدقيق بسرعة 4x...',
    done: 'اكتمل التدقيق بسرعة 4x',
    coverage: 'نسبة التغطية',
    colNum: '#',
    colElement: 'العنصر',
    colScreen: 'الشاشة',
    colExercised: 'تم التنفيذ',
    colStep: 'البطاقة / الإجراء',
    yes: 'نعم',
    no: 'لا',
  },
  en: {
    title: 'Banks Guided Tour Coverage Report (?coverage=1)',
    running: 'Running audit pass at 4x speed...',
    done: '4x audit run completed',
    coverage: 'Coverage',
    colNum: '#',
    colElement: 'Inventory Element',
    colScreen: 'Screen',
    colExercised: 'Exercised',
    colStep: 'Card / Action',
    yes: 'Yes',
    no: 'No',
  },
} as const;

export const TourCoverageReport: React.FC<TourCoverageReportProps> = React.memo(
  ({ rows, exercisedCount, totalCount, percent, status, currentStepId }) => {
    const { lang } = useLanguage();
    const copy = lang === 'ar' ? REPORT_COPY.ar : REPORT_COPY.en;

    return (
      <section
        id="tour-coverage-report"
        className="viaara-card mt-8 p-5 sm:p-6 space-y-4 text-start"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-[18px] font-bold text-foreground">{copy.title}</h2>
            <p className="text-[13px] text-muted-foreground mt-1 flex items-center gap-2">
              {status === 'completed' ? (
                <CheckCircle2 className="size-4 text-primary shrink-0" />
              ) : (
                <Clock className="size-4 text-amber-500 shrink-0" />
              )}
              <span>
                {status === 'completed' ? copy.done : `${copy.running} (${currentStepId})`}
              </span>
            </p>
          </div>

          <div
            data-coverage-percent={percent}
            className={`rounded-[var(--radius-md)] border px-4 py-2 text-center ${
              percent === 100
                ? 'bg-[var(--accent-soft)] border-[var(--border-accent)] text-primary'
                : 'bg-[var(--surface-hover)] border-[var(--border)] text-foreground'
            }`}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {copy.coverage}
            </div>
            <div className="text-[20px] font-extrabold tabular-nums">
              {exercisedCount}/{totalCount} ({percent}%)
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] text-muted-foreground text-[12px]">
                <th className="py-2 px-2 text-start font-semibold">{copy.colNum}</th>
                <th className="py-2 px-2 text-start font-semibold">{copy.colElement}</th>
                <th className="py-2 px-2 text-start font-semibold">{copy.colScreen}</th>
                <th className="py-2 px-2 text-start font-semibold">{copy.colExercised}</th>
                <th className="py-2 px-2 text-start font-semibold">{copy.colStep}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {rows.map((row, idx) => (
                <tr key={row.item.id} className="hover:bg-[var(--surface-hover)]">
                  <td className="py-2 px-2 tabular-nums text-muted-foreground">{idx + 1}</td>
                  <td className="py-2 px-2">
                    <div className="font-semibold text-foreground">
                      {lang === 'ar' ? row.item.label.ar : row.item.label.en}
                    </div>
                    <div className="font-mono text-[11px] text-muted-foreground">{row.item.id}</div>
                  </td>
                  <td className="py-2 px-2 font-mono text-[12px] text-muted-foreground">
                    {row.item.screen}
                  </td>
                  <td className="py-2 px-2">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        row.exercised
                          ? 'bg-[var(--accent-soft)] text-primary'
                          : 'bg-rose-500/15 text-rose-500'
                      }`}
                    >
                      {row.exercised ? copy.yes : copy.no}
                    </span>
                  </td>
                  <td className="py-2 px-2 font-mono text-[12px] text-foreground tabular-nums">
                    {row.coveredBy.join(', ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }
);

export default TourCoverageReport;
