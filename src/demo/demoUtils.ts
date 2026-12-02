import { PerformancePeriod, RuntimeTask } from './demoTypes';

export function filterTasksByPeriod(
  tasks: RuntimeTask[],
  period: PerformancePeriod
): RuntimeTask[] {
  if (period === 'today') {
    return tasks.filter((t) => t.dueOffsetDays === 0);
  }
  if (period === 'week') {
    return tasks.filter((t) => t.dueOffsetDays >= -1 && t.dueOffsetDays <= 7);
  }
  if (period === 'month') {
    return tasks.filter((t) => Math.abs(t.dueOffsetDays) <= 30);
  }
  return tasks;
}
