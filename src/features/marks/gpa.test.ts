import { describe, expect, it } from 'vitest';
import { cumulativeGpa } from './gpa';

describe('cumulativeGpa', () => {
  it('weights each semester by its credits', () => {
    const semesters = [
      { gpa: 8, credits: 30 },
      { gpa: 6, credits: 10 },
    ];

    expect(cumulativeGpa(semesters)).toBe(7.5);
  });

  it('is zero before any results', () => {
    expect(cumulativeGpa([])).toBe(0);
  });
});
