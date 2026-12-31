import { describe, expect, it } from 'vitest';
import { gradeFor, isFirstTryCorrect } from '../js/components/quizRunner.js';

describe('Quiz first-try scoring', () => {
  it('only counts click-mode answers as first-try when tries === 1', () => {
    expect(isFirstTryCorrect({ status: 'exact', tries: 1 })).toBe(true);
    expect(isFirstTryCorrect({ status: 'exact', tries: 2 })).toBe(false);
    expect(isFirstTryCorrect({ status: 'exact', tries: 3 })).toBe(false);
    expect(isFirstTryCorrect({ status: 'wrong', tries: 3 })).toBe(false);
  });

  it('handles non-click outcomes without an explicit tries field', () => {
    expect(isFirstTryCorrect({ status: 'exact' })).toBe(true);
    expect(isFirstTryCorrect({ status: 'close' })).toBe(true);
    expect(isFirstTryCorrect({ status: 'wrong' })).toBe(false);
  });

  it('grades first-try clicks as 5 and multi-try clicks as 3', () => {
    expect(gradeFor({ mode: 'click' }, { status: 'exact', tries: 1 }, 2000)).toBe(5);
    expect(gradeFor({ mode: 'click' }, { status: 'exact', tries: 2 }, 2000)).toBe(3);
    expect(gradeFor({ mode: 'click' }, { status: 'wrong', tries: 3 }, 2000)).toBe(0);
  });
});
