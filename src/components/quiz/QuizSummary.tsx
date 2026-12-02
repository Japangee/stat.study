import { Link } from 'react-router-dom';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MathText } from '@/components/common/MathBlock';
import { getTopicById } from '@/data';
import type { QuizQuestion } from '@/types/content';
import type { QuizSessionAnswer } from './QuizRunner';

interface QuizSummaryProps {
  answers: QuizSessionAnswer[];
  onRetryAll: () => void;
  onRetryWrongOnly: (wrongQuestions: QuizQuestion[]) => void;
  onBackToHub: () => void;
}

export function QuizSummary({
  answers,
  onRetryAll,
  onRetryWrongOnly,
  onBackToHub,
}: QuizSummaryProps) {
  const total = answers.length;
  const correctCount = answers.filter((item) => item.isCorrect).length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const wrongQuestions = answers.filter((item) => !item.isCorrect).map((item) => item.question);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
          <Award className="h-6 w-6" aria-hidden="true" />
        </span>

        <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
          퀴즈 세션 완료!
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          총 {total}문항 중 <strong className="text-slate-900 dark:text-slate-100">{correctCount}문항</strong> 정답 (정답률{' '}
          <strong className="text-sky-600 dark:text-sky-400">{accuracy}%</strong>)
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryWrongOnly(wrongQuestions)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rose-700"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>틀린 {wrongQuestions.length}문항만 다시 풀기</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRetryAll}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>동일 문제 다시 풀기</span>
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            퀴즈·오답노트 홈
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          문항별 결과 리뷰
        </h3>
        {answers.map((item, idx) => {
          const topic = getTopicById(item.question.topicId);
          return (
            <article
              key={item.question.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {item.isCorrect ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                    #{idx + 1}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      item.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {item.isCorrect
                      ? '정답'
                      : `오답 (선택: ${item.selectedIndex + 1}번 / 정답: ${item.question.correctIndex + 1}번)`}
                  </span>
                </div>

                {topic && (
                  <Link
                    to={`/wiki/${topic.id}`}
                    className="text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
                  >
                    {topic.title} 복습 →
                  </Link>
                )}
              </div>

              <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">
                <MathText text={item.question.question} />
              </p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
