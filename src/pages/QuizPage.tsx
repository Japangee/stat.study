import { useMemo, useState } from 'react';
import { BookMarked, ClipboardCheck, HardDriveDownload } from 'lucide-react';
import { BackupModal } from '@/components/quiz/BackupModal';
import { QuizRunner, type QuizSessionAnswer } from '@/components/quiz/QuizRunner';
import { QuizSetupPanel, type QuizFilterConfig } from '@/components/quiz/QuizSetupPanel';
import { QuizSummary } from '@/components/quiz/QuizSummary';
import { WrongAnswerList } from '@/components/quiz/WrongAnswerList';
import { useTheme } from '@/context/ThemeContext';
import { QUIZZES, filterQuizzes } from '@/data';
import type { QuizQuestion } from '@/types/content';
import type { UserStudyState } from '@/types/storage';
import {
  clearAllWrongAnswers,
  recordQuizAnswer,
  removeWrongAnswer,
} from '@/utils/quizState';
import { loadStudyState, resetStudyState, saveStudyState } from '@/utils/storage';

type HubTab = 'practice' | 'wrong-note';
type ActiveScreen = 'hub' | 'running' | 'summary';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

export function QuizPage() {
  const { setTheme } = useTheme();
  const [studyState, setStudyState] = useState<UserStudyState>(() => loadStudyState());
  const [hubTab, setHubTab] = useState<HubTab>('practice');
  const [screen, setScreen] = useState<ActiveScreen>('hub');
  const [backupOpen, setBackupOpen] = useState(false);
  const [removeOnCorrect, setRemoveOnCorrect] = useState(true);

  const [filterConfig, setFilterConfig] = useState<QuizFilterConfig>({
    topicId: 'all',
    type: 'all',
    limit: 10,
    shuffle: true,
  });

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [isWrongNoteSession, setIsWrongNoteSession] = useState(false);
  const [sessionResults, setSessionResults] = useState<QuizSessionAnswer[]>([]);
  const [sessionKey, setSessionKey] = useState(0);

  const matchedQuestions = useMemo(
    () => filterQuizzes({ topicId: filterConfig.topicId, type: filterConfig.type }),
    [filterConfig.topicId, filterConfig.type],
  );

  const wrongAnswerIds = useMemo(
    () => new Set(Object.keys(studyState.wrongAnswers)),
    [studyState.wrongAnswers],
  );

  const persistState = (next: UserStudyState) => {
    setStudyState(next);
    saveStudyState(next);
  };

  const launchSession = (questions: QuizQuestion[], wrongNoteMode: boolean) => {
    if (questions.length === 0) return;
    setSessionQuestions(questions);
    setIsWrongNoteSession(wrongNoteMode);
    setSessionResults([]);
    setSessionKey((prev) => prev + 1);
    setScreen('running');
  };

  const handleStartPractice = () => {
    const ordered = filterConfig.shuffle ? shuffleArray(matchedQuestions) : matchedQuestions;
    const sliced =
      filterConfig.limit === 'all' ? ordered : ordered.slice(0, filterConfig.limit);
    launchSession(sliced, false);
  };

  const handleRecordAnswer = (questionId: string, selectedIndex: number, isCorrect: boolean) => {
    const next = recordQuizAnswer(studyState, {
      questionId,
      selectedIndex,
      isCorrect,
      removeOnCorrect: isWrongNoteSession && removeOnCorrect,
    });
    persistState(next);
  };

  const accuracyPct =
    studyState.quizStats.totalAttempted > 0
      ? Math.round((studyState.quizStats.totalCorrect / studyState.quizStats.totalAttempted) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                실전 퀴즈 &amp; 오답노트
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                총 {QUIZZES.length}개 문항(이론 객관식 + Python 결과표 해석) · 오답 자동 수집
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <span>
                누적 풀이 <strong>{studyState.quizStats.totalAttempted}회</strong>
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span>
                정답률 <strong>{accuracyPct}%</strong>
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span>
                오답노트 <strong className="text-rose-600 dark:text-rose-400">{wrongAnswerIds.size}</strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <HardDriveDownload className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>JSON 백업/복원</span>
            </button>
          </div>
        </div>
      </header>

      {screen === 'hub' && (
        <>
          <div
            role="tablist"
            aria-label="퀴즈 모드 전환"
            className="flex gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={hubTab === 'practice'}
              onClick={() => setHubTab('practice')}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                hubTab === 'practice'
                  ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>단원·유형별 퀴즈</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={hubTab === 'wrong-note'}
              onClick={() => setHubTab('wrong-note')}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                hubTab === 'wrong-note'
                  ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>오답노트 ({wrongAnswerIds.size})</span>
            </button>
          </div>

          {hubTab === 'practice' ? (
            <QuizSetupPanel
              config={filterConfig}
              matchedCount={matchedQuestions.length}
              onChangeConfig={setFilterConfig}
              onStart={handleStartPractice}
            />
          ) : (
            <WrongAnswerList
              wrongAnswers={studyState.wrongAnswers}
              removeOnCorrect={removeOnCorrect}
              onToggleRemoveOnCorrect={setRemoveOnCorrect}
              onStartWrongNoteQuiz={(questions) => launchSession(questions, true)}
              onRemoveWrongAnswer={(questionId) =>
                persistState(removeWrongAnswer(studyState, questionId))
              }
              onClearAll={() => persistState(clearAllWrongAnswers(studyState))}
            />
          )}
        </>
      )}

      {screen === 'running' && (
        <QuizRunner
          key={sessionKey}
          questions={sessionQuestions}
          isWrongNoteMode={isWrongNoteSession}
          wrongAnswerIds={wrongAnswerIds}
          onRecordAnswer={handleRecordAnswer}
          onRemoveWrongAnswer={(questionId) =>
            persistState(removeWrongAnswer(studyState, questionId))
          }
          onComplete={(results) => {
            setSessionResults(results);
            setScreen('summary');
          }}
          onExit={() => setScreen('hub')}
        />
      )}

      {screen === 'summary' && (
        <QuizSummary
          answers={sessionResults}
          onRetryAll={() => launchSession(sessionQuestions, isWrongNoteSession)}
          onRetryWrongOnly={(wrongOnly) => launchSession(wrongOnly, true)}
          onBackToHub={() => setScreen('hub')}
        />
      )}

      <BackupModal
        isOpen={backupOpen}
        studyState={studyState}
        onClose={() => setBackupOpen(false)}
        onImportState={(imported) => {
          persistState(imported);
          setTheme(imported.theme);
        }}
        onResetState={() => {
          const reset = resetStudyState(true);
          setStudyState(reset);
        }}
      />
    </div>
  );
}
