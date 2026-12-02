import { beforeEach, describe, expect, it } from 'vitest';
import {
  CURRENT_SCHEMA_VERSION,
  STORAGE_KEY,
  createDefaultStudyState,
  exportStudyStateJson,
  importStudyStateJson,
  isValidUserStudyState,
  loadStudyState,
  resetStudyState,
  saveStudyState,
  updateStudyTheme,
} from '@/utils/storage';
import type { UserStudyState } from '@/types/storage';

describe('storage utility', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('creates a valid default study state with schemaVersion 1', () => {
    const state = createDefaultStudyState('light');
    expect(state.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(state.theme).toBe('light');
    expect(state.wrongAnswers).toEqual({});
    expect(state.quizStats).toEqual({ totalAttempted: 0, totalCorrect: 0 });
    expect(isValidUserStudyState(state)).toBe(true);
  });

  it('saves and loads state from localStorage under stat_study_hub_v1', () => {
    const sampleState: UserStudyState = {
      schemaVersion: 1,
      theme: 'dark',
      wrongAnswers: {
        'q-normal-01': {
          questionId: 'q-normal-01',
          wrongCount: 2,
          lastSelectedOption: 1,
          lastAttemptAt: '2026-12-02T00:00:00.000Z',
        },
      },
      quizStats: {
        totalAttempted: 5,
        totalCorrect: 3,
        lastAttemptAt: '2026-12-02T00:00:00.000Z',
      },
      updatedAt: '2026-12-02T00:00:00.000Z',
    };

    const saved = saveStudyState(sampleState);
    expect(saved).toBe(true);
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBeNull();

    const loaded = loadStudyState();
    expect(loaded.schemaVersion).toBe(1);
    expect(loaded.theme).toBe('dark');
    expect(loaded.wrongAnswers['q-normal-01']?.wrongCount).toBe(2);
    expect(loaded.quizStats.totalCorrect).toBe(3);
  });

  it('falls back to default state when localStorage contains corrupted JSON or invalid schema', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not-valid-json');
    expect(loadStudyState().schemaVersion).toBe(CURRENT_SCHEMA_VERSION);

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ schemaVersion: 999, theme: 'neon', wrongAnswers: [] }),
    );
    const fallback = loadStudyState();
    expect(fallback.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(fallback.wrongAnswers).toEqual({});
  });

  it('updates theme and preserves existing quiz data', () => {
    const initial: UserStudyState = {
      ...createDefaultStudyState('light'),
      quizStats: { totalAttempted: 4, totalCorrect: 4 },
    };
    saveStudyState(initial);

    const updated = updateStudyTheme('dark');
    expect(updated.theme).toBe('dark');
    expect(loadStudyState().quizStats.totalCorrect).toBe(4);
  });

  it('resets study state while optionally preserving theme', () => {
    const initial: UserStudyState = {
      ...createDefaultStudyState('dark'),
      quizStats: { totalAttempted: 10, totalCorrect: 7 },
    };
    saveStudyState(initial);

    const reset = resetStudyState(true);
    expect(reset.theme).toBe('dark');
    expect(reset.quizStats).toEqual({ totalAttempted: 0, totalCorrect: 0 });
    expect(loadStudyState().quizStats.totalAttempted).toBe(0);
  });

  it('exports and imports valid JSON state', () => {
    const sample: UserStudyState = {
      schemaVersion: 1,
      theme: 'dark',
      wrongAnswers: {
        'q-ols-01': {
          questionId: 'q-ols-01',
          wrongCount: 1,
          lastAttemptAt: '2026-12-02T01:00:00.000Z',
        },
      },
      quizStats: { totalAttempted: 3, totalCorrect: 2 },
      updatedAt: '2026-12-02T01:00:00.000Z',
    };

    const json = exportStudyStateJson(sample);
    const result = importStudyStateJson(json);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toEqual(sample);
    }
  });

  it('rejects empty, malformed, or schema-invalid JSON imports', () => {
    expect(importStudyStateJson('').ok).toBe(false);
    expect(importStudyStateJson('{broken').ok).toBe(false);

    const wrongVersion = JSON.stringify({
      ...createDefaultStudyState('light'),
      schemaVersion: 2,
    });
    expect(importStudyStateJson(wrongVersion).ok).toBe(false);

    const invalidCorrectCount = JSON.stringify({
      ...createDefaultStudyState('light'),
      quizStats: { totalAttempted: 2, totalCorrect: 5 },
    });
    expect(importStudyStateJson(invalidCorrectCount).ok).toBe(false);

    const mismatchedKey = JSON.stringify({
      ...createDefaultStudyState('light'),
      wrongAnswers: {
        'key-a': {
          questionId: 'key-b',
          wrongCount: 1,
          lastAttemptAt: '2026-12-02T01:00:00.000Z',
        },
      },
    });
    expect(importStudyStateJson(mismatchedKey).ok).toBe(false);
  });
});
