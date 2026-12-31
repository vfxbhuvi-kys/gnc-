import { describe, expect, it } from 'vitest';
import { findResult } from './findResult';

describe('findResult', () => {
  it('finds a student by register number, ignoring spaces around it', () => {
    expect(findResult(' 2513141033100 ')?.subjects.length).toBeGreaterThan(0);
  });

  it('returns nothing for an unknown number', () => {
    expect(findResult('123')).toBeNull();
  });
});
