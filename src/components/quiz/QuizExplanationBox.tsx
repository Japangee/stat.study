import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { MathBlock, MathText } from '@/components/common/MathBlock';
import type { QuizQuestion } from '@/types/content';

interface QuizExplanationBoxProps {
  question: QuizQuestion;
  selectedOption: number | null;
  isCorrect: boolean;
  isLast: boolean;
  canRemoveFromWrongNote: boolean;
  onRemoveWrongAnswer: (questionId: string) => void;
  onNext: () => void;
}

export function QuizExplanationBox({
  question,
  selectedOption,
  isCorrect,
  isLast,
  canRemoveFromWrongNote,
  onRemoveWrongAnswer,
  onNext,
}: QuizExplanationBoxProps) {
  return (
    <div
      className={`space-y-3.5 rounded-xl border p-4 ${
        isCorrect
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/25'
          : 'border-rose-200 bg-rose-50/60 dark:border-rose-900/60 dark:bg-rose-950/25'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold">
          {isCorrect ? (
            <>
              <CheckCircle2
                className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span className="text-emerald-800 dark:text-emerald-200">정답입니다!</span>
            </>
          ) : (
            <>
              <XCircle
                className="h-5 w-5 text-rose-600 dark:text-rose-400"
                aria-hidden="true"
              />
              <span className="text-rose-800 dark:text-rose-200">
                오답입니다 (정답: {question.correctIndex + 1}번 · 오답노트에 저장됨)
              </span>
            </>
          )}
        </div>

        {canRemoveFromWrongNote && (
          <button
            type="button"
            onClick={() => onRemoveWrongAnswer(question.id)}
            className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
          >
            오답노트에서 해제하기
          </button>
        )}
      </div>

      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        <MathText text={question.explanation} />
      </p>

      {question.optionExplanations.length > 0 && (
        <div className="space-y-2 rounded-lg border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            선지별 상세 해설 (1:1 분석)
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed">
            {question.optionExplanations.map((optExp, idx) => {
              const isAnswerOpt = idx === question.correctIndex;
              const isChosenOpt = idx === selectedOption;
              return (
                <li
                  key={idx}
                  className={`flex items-start gap-2 rounded-md px-2 py-1.5 ${
                    isAnswerOpt
                      ? 'bg-emerald-50/90 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : isChosenOpt
                        ? 'bg-rose-50/90 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100'
                        : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                      isAnswerOpt
                        ? 'bg-emerald-600 text-white'
                        : isChosenOpt
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="flex-1">
                    <MathText text={optExp} />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {question.formulaLatex && (
        <MathBlock label="관련 핵심 수식" latex={question.formulaLatex} />
      )}

      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
        >
          <span>{isLast ? '결과 요약 보기' : '다음 문항'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
