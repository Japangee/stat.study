import type { UserStudyState, WrongAnswerEntry } from '@/types/storage';

export interface RecordQuizAnswerInput {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  removeOnCorrect?: boolean;
}

export function recordQuizAnswer(
  state: UserStudyState,
  { questionId, selectedIndex, isCorrect, removeOnCorrect = false }: RecordQuizAnswerInput,
): UserStudyState {
  const now = new Date().toISOString();
  const nextWrongAnswers: Record<string, WrongAnswerEntry> = { ...state.wrongAnswers };

  if (isCorrect) {
    if (removeOnCorrect) {
      delete nextWrongAnswers[questionId];
    }
  } else {
    const existing = nextWrongAnswers[questionId];
    nextWrongAnswers[questionId] = {
      questionId,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      lastSelectedOption: selectedIndex,
      lastAttemptAt: now,
    };
  }

  return {
    ...state,
    wrongAnswers: nextWrongAnswers,
    quizStats: {
      totalAttempted: state.quizStats.totalAttempted + 1,
      totalCorrect: state.quizStats.totalCorrect + (isCorrect ? 1 : 0),
      lastAttemptAt: now,
    },
    updatedAt: now,
  };
}

export function removeWrongAnswer(state: UserStudyState, questionId: string): UserStudyState {
  if (!(questionId in state.wrongAnswers)) {
    return state;
  }

  const nextWrongAnswers = { ...state.wrongAnswers };
  delete nextWrongAnswers[questionId];

  return {
    ...state,
    wrongAnswers: nextWrongAnswers,
    updatedAt: new Date().toISOString(),
  };
}

export function clearAllWrongAnswers(state: UserStudyState): UserStudyState {
  return {
    ...state,
    wrongAnswers: {},
    updatedAt: new Date().toISOString(),
  };
}

export function clearWrongAnswersByIds(
  state: UserStudyState,
  questionIds: string[],
): UserStudyState {
  const idSet = new Set(questionIds);
  const nextWrongAnswers = { ...state.wrongAnswers };
  let changed = false;

  for (const id of idSet) {
    if (id in nextWrongAnswers) {
      delete nextWrongAnswers[id];
      changed = true;
    }
  }

  if (!changed) {
    return state;
  }

  return {
    ...state,
    wrongAnswers: nextWrongAnswers,
    updatedAt: new Date().toISOString(),
  };
}
