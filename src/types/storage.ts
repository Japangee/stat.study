export type ThemeMode = 'light' | 'dark';

export type TopicProgressStatus = 'not_started' | 'needs_review' | 'completed';

export interface WrongAnswerEntry {
  questionId: string;
  wrongCount: number;
  lastSelectedOption?: number;
  lastAttemptAt: string;
}

export interface QuizStats {
  totalAttempted: number;
  totalCorrect: number;
  lastAttemptAt?: string;
}

export interface UserStudyState {
  schemaVersion: number;
  theme: ThemeMode;
  wrongAnswers: Record<string, WrongAnswerEntry>;
  quizStats: QuizStats;
  updatedAt: string;
}

export interface JsonImportResult {
  ok: true;
  data: UserStudyState;
}

export interface JsonImportError {
  ok: false;
  error: string;
}

export type ImportStudyStateOutcome = JsonImportResult | JsonImportError;
