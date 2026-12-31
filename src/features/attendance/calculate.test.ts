import { describe, expect, it } from 'vitest';
import { classesNeeded, totalAttendance } from './calculate';

describe('totalAttendance', () => {
  it('counts periods across days', () => {
    const days = [
      { date: '2026-12-01', periods: [true, true, false, true, true] },
      { date: '2026-12-02', periods: [false, false, true, true, true] },
    ];

    expect(totalAttendance(days)).toEqual({ present: 7, total: 10, percent: 70 });
  });

  it('does not round a shortfall up to the minimum', () => {
    const periods = Array.from({ length: 200 }, (_, index) => index < 149);

    expect(totalAttendance([{ date: '2026-12-01', periods }]).percent).toBe(74);
  });
});

describe('classesNeeded', () => {
  it('is zero at or above the minimum', () => {
    expect(classesNeeded(75, 100)).toBe(0);
    expect(classesNeeded(90, 100)).toBe(0);
  });

  it('counts the classes needed to recover', () => {
    // (7 + 2) / (10 + 2) = 75%
    expect(classesNeeded(7, 10)).toBe(2);
  });
});
