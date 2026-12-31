import { describe, expect, it } from 'vitest';
import { findTopic } from './topics';

describe('findTopic', () => {
  it('matches a question in English or Tamil, whatever the case', () => {
    expect(findTopic('Where are my MARKS?')?.page).toBe('marks');
    expect(findTopic('வருகை எங்கே?')?.page).toBe('attendance');
  });

  it('returns nothing when no topic fits', () => {
    expect(findTopic('hello')).toBeUndefined();
  });
});
