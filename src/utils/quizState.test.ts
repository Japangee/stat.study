import { describe, expect, it } from 'vitest';
import {
  clearAllWrongAnswers,
  clearWrongAnswersByIds,
  recordQuizAnswer,
  removeWrongAnswer,
} from '@/utils/quizState';
import { createDefaultStudyState } from '@/utils/storage';

describe('quizState helpers', () => {
  it('records wrong answers and increments wrongCount on repeated misses', () => {
    const initial = createDefaultStudyState('light');

    const firstMiss = recordQuizAnswer(initial, {
      questionId: 'q-desc-01',
      selectedIndex: 2,
      isCorrect: false,
    });
    expect(firstMiss.quizStats.totalAttempted).toBe(1);
    expect(firstMiss.quizStats.totalCorrect).toBe(0);
    expect(firstMiss.wrongAnswers['q-desc-01']?.wrongCount).toBe(1);
    expect(firstMiss.wrongAnswers['q-desc-01']?.lastSelectedOption).toBe(2);

    const secondMiss = recordQuizAnswer(firstMiss, {
      questionId: 'q-desc-01',
      selectedIndex: 3,
      isCorrect: false,
    });
    expect(secondMiss.quizStats.totalAttempted).toBe(2);
    expect(secondMiss.wrongAnswers['q-desc-01']?.wrongCount).toBe(2);
    expect(secondMiss.wrongAnswers['q-desc-01']?.lastSelectedOption).toBe(3);
  });

  it('keeps or removes wrong answer on correct attempt based on removeOnCorrect option', () => {
    const base = recordQuizAnswer(createDefaultStudyState('light'), {
      questionId: 'q-est-01',
      selectedIndex: 0,
      isCorrect: false,
    });

    const kept = recordQuizAnswer(base, {
      questionId: 'q-est-01',
      selectedIndex: 1,
      isCorrect: true,
      removeOnCorrect: false,
    });
    expect(kept.wrongAnswers['q-est-01']).toBeDefined();
    expect(kept.quizStats.totalCorrect).toBe(1);

    const removed = recordQuizAnswer(kept, {
      questionId: 'q-est-01',
      selectedIndex: 1,
      isCorrect: true,
      removeOnCorrect: true,
    });
    expect(removed.wrongAnswers['q-est-01']).toBeUndefined();
    expect(removed.quizStats.totalCorrect).toBe(2);
  });

  it('removes a single wrong answer, clears by IDs, and clears all wrong answers', () => {
    let state = createDefaultStudyState('dark');
    state = recordQuizAnswer(state, { questionId: 'q-a', selectedIndex: 0, isCorrect: false });
    state = recordQuizAnswer(state, { questionId: 'q-b', selectedIndex: 1, isCorrect: false });
    state = recordQuizAnswer(state, { questionId: 'q-c', selectedIndex: 2, isCorrect: false });

    const afterSingleRemove = removeWrongAnswer(state, 'q-a');
    expect(Object.keys(afterSingleRemove.wrongAnswers)).toEqual(['q-b', 'q-c']);

    const afterScopedClear = clearWrongAnswersByIds(afterSingleRemove, ['q-c']);
    expect(Object.keys(afterScopedClear.wrongAnswers)).toEqual(['q-b']);

    const afterClear = clearAllWrongAnswers(afterScopedClear);
    expect(afterClear.wrongAnswers).toEqual({});
  });
});
