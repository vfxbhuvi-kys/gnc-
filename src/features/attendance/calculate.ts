export type AttendanceDay = { date: string; periods: boolean[] };

// Assumed college rule. Confirm before release.
export const MINIMUM_PERCENT = 75;

export function totalAttendance(days: AttendanceDay[]) {
  const periods = days.flatMap((day) => day.periods);
  const present = periods.filter(Boolean).length;
  const total = periods.length;
  const percent = total === 0 ? 100 : Math.floor((present / total) * 100);
  return { present, total, percent };
}

/** Classes to attend in a row before attendance reaches the minimum. */
export function classesNeeded(present: number, total: number) {
  const minimum = MINIMUM_PERCENT / 100;
  const needed = Math.ceil((minimum * total - present) / (1 - minimum));
  return Math.max(0, needed);
}
