import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, LogOut, XCircle } from 'lucide-react';
import { CodeBlock } from '@/components/common/CodeBlock';
import { MathText } from '@/components/common/MathBlock';
import { OutputTable } from '@/components/common/OutputTable';
import { QuizExplanationBox } from '@/components/quiz/QuizExplanationBox';
import { getTopicById } from '@/data';
import type { QuizQuestion } from '@/types/content';

export interface QuizSessionAnswer {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

interface QuizRunnerProps {
  questions: QuizQuestion[];
  isWrongNoteMode: boolean;
  wrongAnswerIds: Set<string>;
  onRecordAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onRemoveWrongAnswer: (questionId: string) => void;
  onComplete: (results: QuizSessionAnswer[]) => void;
  onExit: () => void;
}

const DIFFICULTY_LABEL: Record<QuizQuestion['difficulty'], string> = {
  basic: '기초',
  intermediate: '중급',
  advanced: '심화',
};

export function QuizRunner({
  questions,
  isWrongNoteMode,
  wrongAnswerIds,
  onRecordAnswer,
  onRemoveWrongAnswer,
  onComplete,
  onExit,
}: QuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionAnswers, setSessionAnswers] = useState<QuizSessionAnswer[]>([]);

  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) {
    return null;
  }

  const isSubmitted = selectedOption !== null;
  const isCorrect = isSubmitted && selectedOption === currentQuestion.correctIndex;
  const topic = getTopicById(currentQuestion.topicId);
  const progressPct = Math.round(((currentIndex + (isSubmitted ? 1 : 0)) / questions.length) * 100);
  const isLast = currentIndex === questions.length - 1;

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    const correct = optionIndex === currentQuestion.correctIndex;
    setSelectedOption(optionIndex);
    setSessionAnswers((prev) => [
      ...prev,
      { question: currentQuestion, selectedIndex: optionIndex, isCorrect: correct },
    ]);
    onRecordAnswer(currentQuestion.id, optionIndex, correct);
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(sessionAnswers);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
            Q {currentIndex + 1} / {questions.length}
          </span>
          {isWrongNoteMode && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              오답노트 재응시
            </span>
          )}
        </div>

        <div className="flex max-w-xs flex-1 items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-600 transition-all dark:bg-sky-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {progressPct}%
          </span>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>나가기</span>
        </button>
      </div>

      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
              currentQuestion.subject === 'java'
                ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                : 'bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300'
            }`}
          >
            {currentQuestion.subject === 'java' ? 'Java' : '통계'}
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {currentQuestion.type === 'theory'
              ? '이론 객관식'
              : currentQuestion.subject === 'java'
                ? 'Java 실행결과 해석'
                : 'Python 결과표 해석'}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {DIFFICULTY_LABEL[currentQuestion.difficulty]}
          </span>
          {topic && (
            <Link
              to={`/wiki/${topic.id}`}
              className="text-xs font-medium text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
            >
              {topic.title}
            </Link>
          )}
        </div>

        <h2 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:text-slate-100">
          <MathText text={currentQuestion.question} />
        </h2>

        {currentQuestion.codeSnippet && (
          <CodeBlock
            title={currentQuestion.subject === 'java' ? 'Java 실행 코드' : 'Python 실행 코드'}
            language={currentQuestion.subject === 'java' ? 'java' : 'python'}
            code={currentQuestion.codeSnippet}
          />
        )}

        {currentQuestion.resultTable && (
          <OutputTable example={currentQuestion.resultTable} hideInterpretation={!isSubmitted} />
        )}

        <div className="space-y-2.5" role="radiogroup" aria-label="선지 목록">
          {currentQuestion.options.map((option, index) => {
            const isChosen = selectedOption === index;
            const isAnswer = index === currentQuestion.correctIndex;

            let optionClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-sky-700';

            if (isSubmitted) {
              if (isAnswer) {
                optionClasses =
                  'border-emerald-500 bg-emerald-50/80 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
              } else if (isChosen && !isAnswer) {
                optionClasses =
                  'border-rose-500 bg-rose-50/80 text-rose-950 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-100';
              } else {
                optionClasses =
                  'border-slate-200/70 bg-slate-50/60 text-slate-500 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-slate-400';
              }
            }

            return (
              <button
                key={index}
                type="button"
                disabled={isSubmitted}
                onClick={() => handleSelectOption(index)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all disabled:cursor-default ${optionClasses}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/25 font-mono text-xs font-bold">
                  {index + 1}
                </span>
                <span className="flex-1 leading-relaxed">
                  <MathText text={option} />
                </span>
                {isSubmitted && isAnswer && (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                )}
                {isSubmitted && isChosen && !isAnswer && (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {isSubmitted && (
          <QuizExplanationBox
            question={currentQuestion}
            selectedOption={selectedOption}
            isCorrect={isCorrect}
            isLast={isLast}
            canRemoveFromWrongNote={isCorrect && wrongAnswerIds.has(currentQuestion.id)}
            onRemoveWrongAnswer={onRemoveWrongAnswer}
            onNext={handleNext}
          />
        )}
      </article>
    </div>
  );
}
