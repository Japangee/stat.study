import { useEffect, useMemo, useState } from 'react';
import { BookMarked, ClipboardCheck } from 'lucide-react';
import { BackupModal } from '@/components/quiz/BackupModal';
import { QuizHeader } from '@/components/quiz/QuizHeader';
import { QuizRunner, type QuizSessionAnswer } from '@/components/quiz/QuizRunner';
import { QuizSetupPanel, type QuizFilterConfig } from '@/components/quiz/QuizSetupPanel';
import { QuizSummary } from '@/components/quiz/QuizSummary';
import { WrongAnswerList } from '@/components/quiz/WrongAnswerList';
import { useSubject } from '@/context/SubjectContext';
import { useTheme } from '@/context/ThemeContext';
import { QUIZZES, filterQuizzes, filterTopics, getQuizById } from '@/data';
import type { QuizQuestion } from '@/types/content';
import type { UserStudyState } from '@/types/storage';
import {
  clearWrongAnswersByIds,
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
  const { subject, setSubject } = useSubject();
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

  useEffect(() => {
    if (filterConfig.topicId === 'all') return;
    const validTopicIds = new Set(filterTopics({ subject }).map((t) => t.id));
    if (!validTopicIds.has(filterConfig.topicId)) {
      setFilterConfig((prev) => ({ ...prev, topicId: 'all' }));
    }
  }, [subject, filterConfig.topicId]);

  const subjectQuizCounts = useMemo(
    () => ({
      all: QUIZZES.length,
      statistics: QUIZZES.filter((q) => q.subject === 'statistics').length,
      java: QUIZZES.filter((q) => q.subject === 'java').length,
    }),
    [],
  );

  const matchedQuestions = useMemo(
    () => filterQuizzes({ subject, topicId: filterConfig.topicId, type: filterConfig.type }),
    [subject, filterConfig.topicId, filterConfig.type],
  );

  const wrongAnswerIds = useMemo(
    () => new Set(Object.keys(studyState.wrongAnswers)),
    [studyState.wrongAnswers],
  );

  const subjectWrongCount = useMemo(
    () =>
      Object.keys(studyState.wrongAnswers).filter((qId) => {
        const q = getQuizById(qId);
        return q !== undefined && (subject === 'all' || q.subject === subject);
      }).length,
    [studyState.wrongAnswers, subject],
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
      <QuizHeader
        totalQuizzes={QUIZZES.length}
        subject={subject}
        onChangeSubject={setSubject}
        subjectCounts={subjectQuizCounts}
        totalAttempted={studyState.quizStats.totalAttempted}
        accuracyPct={accuracyPct}
        subjectWrongCount={subjectWrongCount}
        onOpenBackup={() => setBackupOpen(true)}
      />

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
              <span>오답노트 ({subjectWrongCount})</span>
            </button>
          </div>

          {hubTab === 'practice' ? (
            <QuizSetupPanel
              subject={subject}
              config={filterConfig}
              matchedCount={matchedQuestions.length}
              onChangeConfig={setFilterConfig}
              onStart={handleStartPractice}
            />
          ) : (
            <WrongAnswerList
              subject={subject}
              wrongAnswers={studyState.wrongAnswers}
              removeOnCorrect={removeOnCorrect}
              onToggleRemoveOnCorrect={setRemoveOnCorrect}
              onStartWrongNoteQuiz={(questions) => launchSession(questions, true)}
              onRemoveWrongAnswer={(questionId) =>
                persistState(removeWrongAnswer(studyState, questionId))
              }
              onClearFiltered={(questionIds) =>
                persistState(clearWrongAnswersByIds(studyState, questionIds))
              }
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
