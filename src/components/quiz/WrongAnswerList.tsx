import { Link } from 'react-router-dom';
import { CheckCircle2, Play, Trash2 } from 'lucide-react';
import { MathText } from '@/components/common/MathBlock';
import { getQuizById, getTopicById } from '@/data';
import type { QuizQuestion, SubjectFilter } from '@/types/content';
import type { WrongAnswerEntry } from '@/types/storage';

interface WrongAnswerListProps {
  subject: SubjectFilter;
  wrongAnswers: Record<string, WrongAnswerEntry>;
  removeOnCorrect: boolean;
  onToggleRemoveOnCorrect: (next: boolean) => void;
  onStartWrongNoteQuiz: (questions: QuizQuestion[]) => void;
  onRemoveWrongAnswer: (questionId: string) => void;
  onClearFiltered: (questionIds: string[]) => void;
}

export function WrongAnswerList({
  subject,
  wrongAnswers,
  removeOnCorrect,
  onToggleRemoveOnCorrect,
  onStartWrongNoteQuiz,
  onRemoveWrongAnswer,
  onClearFiltered,
}: WrongAnswerListProps) {
  const entries = Object.values(wrongAnswers)
    .sort((a, b) => b.lastAttemptAt.localeCompare(a.lastAttemptAt))
    .map((entry) => ({
      entry,
      question: getQuizById(entry.questionId),
    }))
    .filter(
      (item): item is { entry: WrongAnswerEntry; question: QuizQuestion } =>
        item.question !== undefined && (subject === 'all' || item.question.subject === subject),
    );

  const allQuestions = entries.map((item) => item.question);
  const subjectName = subject === 'java' ? 'Java' : subject === 'statistics' ? '통계' : '전체';

  if (entries.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
        <CheckCircle2
          className="mx-auto h-9 w-9 text-emerald-500 dark:text-emerald-400"
          aria-hidden="true"
        />
        <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
          {subject === 'all' ? '오답노트가 비어 있습니다' : `${subjectName} 오답노트가 비어 있습니다`}
        </h2>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
          퀴즈에서 틀린 문항이 생기면 과목별로 이곳에 자동 수집되어 반복 학습할 수 있습니다.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
          <input
            type="checkbox"
            checked={removeOnCorrect}
            onChange={(event) => onToggleRemoveOnCorrect(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
          <span>재응시에서 정답 시 오답노트 자동 해제</span>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onClearFiltered(allQuestions.map((q) => q.id))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{subject === 'all' ? '전체 비우기' : `${subjectName} 비우기`}</span>
          </button>

          <button
            type="button"
            onClick={() => onStartWrongNoteQuiz(allQuestions)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{subjectName} 오답 재응시 ({entries.length}문항)</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {entries.map(({ entry, question }) => {
          const topic = getTopicById(question.topicId);
          const isJava = question.subject === 'java';
          return (
            <article
              key={question.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                      isJava
                        ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                    }`}
                  >
                    {isJava ? 'Java' : '통계'}
                  </span>
                  <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                    {entry.wrongCount}회 오답
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {question.type === 'theory'
                      ? '이론 객관식'
                      : isJava
                        ? '실행결과 해석'
                        : '결과표 해석'}
                  </span>
                  {topic && (
                    <Link
                      to={`/wiki/${topic.id}`}
                      className="text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
                    >
                      {topic.title}
                    </Link>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onStartWrongNoteQuiz([question])}
                    className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
                  >
                    다시 풀기
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveWrongAnswer(question.id)}
                    aria-label="오답노트에서 해제"
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    해제
                  </button>
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                <MathText text={question.question} />
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
