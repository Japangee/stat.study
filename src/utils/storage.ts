import type {
  ImportStudyStateOutcome,
  QuizStats,
  ThemeMode,
  UserStudyState,
  WrongAnswerEntry,
} from '@/types/storage';

export const STORAGE_KEY = 'stat_study_hub_v1';
export const CURRENT_SCHEMA_VERSION = 1;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

export function isValidThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

function isValidWrongAnswerEntry(value: unknown, expectedKey?: string): value is WrongAnswerEntry {
  if (!isPlainObject(value)) return false;

  if (typeof value.questionId !== 'string' || value.questionId.trim().length === 0) {
    return false;
  }
  if (expectedKey !== undefined && value.questionId !== expectedKey) {
    return false;
  }
  if (!isNonNegativeInteger(value.wrongCount) || value.wrongCount < 1) {
    return false;
  }
  if (
    value.lastSelectedOption !== undefined &&
    !isNonNegativeInteger(value.lastSelectedOption)
  ) {
    return false;
  }
  if (typeof value.lastAttemptAt !== 'string' || value.lastAttemptAt.trim().length === 0) {
    return false;
  }

  return true;
}

function isValidQuizStats(value: unknown): value is QuizStats {
  if (!isPlainObject(value)) return false;
  if (!isNonNegativeInteger(value.totalAttempted)) return false;
  if (!isNonNegativeInteger(value.totalCorrect)) return false;
  if (value.totalCorrect > value.totalAttempted) return false;
  if (value.lastAttemptAt !== undefined && typeof value.lastAttemptAt !== 'string') {
    return false;
  }
  return true;
}

export function isValidUserStudyState(value: unknown): value is UserStudyState {
  if (!isPlainObject(value)) return false;

  if (value.schemaVersion !== CURRENT_SCHEMA_VERSION) {
    return false;
  }
  if (!isValidThemeMode(value.theme)) {
    return false;
  }
  if (!isPlainObject(value.wrongAnswers)) {
    return false;
  }
  for (const [key, entry] of Object.entries(value.wrongAnswers)) {
    if (!isValidWrongAnswerEntry(entry, key)) {
      return false;
    }
  }
  if (!isValidQuizStats(value.quizStats)) {
    return false;
  }
  if (typeof value.updatedAt !== 'string' || value.updatedAt.trim().length === 0) {
    return false;
  }

  return true;
}

export function getPreferredInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function createDefaultStudyState(theme?: ThemeMode): UserStudyState {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    theme: theme ?? getPreferredInitialTheme(),
    wrongAnswers: {},
    quizStats: {
      totalAttempted: 0,
      totalCorrect: 0,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function loadStudyState(): UserStudyState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createDefaultStudyState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultStudyState();
    }

    const parsed: unknown = JSON.parse(raw);
    if (isValidUserStudyState(parsed)) {
      return parsed;
    }
  } catch {
    // Fall through to default state on malformed JSON or storage restrictions
  }

  return createDefaultStudyState();
}

export function saveStudyState(state: UserStudyState): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }

  try {
    const nextState: UserStudyState = {
      ...state,
      schemaVersion: CURRENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    return true;
  } catch {
    return false;
  }
}

export function updateStudyTheme(theme: ThemeMode): UserStudyState {
  const current = loadStudyState();
  const nextState: UserStudyState = {
    ...current,
    theme,
    updatedAt: new Date().toISOString(),
  };
  saveStudyState(nextState);
  return nextState;
}

export function resetStudyState(preserveTheme = true): UserStudyState {
  const currentTheme = preserveTheme ? loadStudyState().theme : getPreferredInitialTheme();
  const nextState = createDefaultStudyState(currentTheme);

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      if (preserveTheme) {
        saveStudyState(nextState);
      }
    } catch {
      // Ignore storage access errors
    }
  }

  return nextState;
}

export function exportStudyStateJson(state: UserStudyState): string {
  return JSON.stringify(state, null, 2);
}

export function importStudyStateJson(rawJson: string): ImportStudyStateOutcome {
  if (typeof rawJson !== 'string' || rawJson.trim().length === 0) {
    return { ok: false, error: '비어 있는 JSON 입력입니다.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: '올바른 JSON 형식이 아닙니다.' };
  }

  if (!isValidUserStudyState(parsed)) {
    return {
      ok: false,
      error: `유효하지 않은 학습 데이터 스키마입니다. (schemaVersion: ${CURRENT_SCHEMA_VERSION} 필수)`,
    };
  }

  return { ok: true, data: parsed };
}
