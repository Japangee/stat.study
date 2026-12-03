import { AlertCircle, AlertTriangle, BookOpenCheck, CheckCircle2, GitCompareArrows, Sigma } from 'lucide-react';
import { MathBlock, MathText } from '@/components/common/MathBlock';
import type { TopicTheorySection } from '@/types/content';

interface TheoryTabProps {
  theory: TopicTheorySection;
}

export function TheoryTab({ theory }: TheoryTabProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          <BookOpenCheck className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <h2>개념 개요 (Overview)</h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
          <MathText text={theory.overview} />
        </p>

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          핵심 포인트 (Key Points)
        </h3>
        <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {theory.keyPoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>
                <MathText text={point} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {theory.formulas.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <Sigma className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <h2>핵심 수식 (Core Formulas)</h2>
          </div>

          <div className="space-y-4">
            {theory.formulas.map((formula) => (
              <article
                key={formula.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                  {formula.label}
                </h3>

                <div className="mt-3">
                  <MathBlock latex={formula.latex} />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <MathText text={formula.description} />
                </p>

                {formula.variables && formula.variables.length > 0 && (
                  <div className="mt-3 rounded-lg border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      기호 설명
                    </div>
                    <dl className="mt-1.5 grid gap-1.5 text-xs sm:grid-cols-2">
                      {formula.variables.map((variable) => (
                        <div key={variable.symbol} className="flex items-center gap-2">
                          <dt className="shrink-0 font-semibold text-slate-900 dark:text-slate-100">
                            <MathBlock latex={variable.symbol} displayMode={false} />
                          </dt>
                          <dd className="text-slate-600 dark:text-slate-300">{variable.meaning}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/25">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2>가정 및 주의사항 (Assumptions &amp; Caveats)</h2>
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
          {theory.assumptions.map((assumption) => (
            <li key={assumption} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>
                <MathText text={assumption} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {theory.examTraps.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <h2>시험 단골 함정 (Exam Traps)</h2>
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {theory.examTraps.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4 shadow-sm dark:border-rose-900/50 dark:bg-rose-950/20"
              >
                <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                  <MathText text={item.title} />
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-rose-900/90 sm:text-sm dark:text-rose-100/85">
                  <strong className="font-semibold">흔한 오해:</strong>{' '}
                  <MathText text={item.trap} />
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                  <strong className="font-semibold text-emerald-700 dark:text-emerald-300">
                    올바른 판단:
                  </strong>{' '}
                  <MathText text={item.correction} />
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {theory.nuanceComparisons.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <GitCompareArrows className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <h2>유사 개념 비교 (Nuance Comparisons)</h2>
          </div>

          <div className="space-y-3">
            {theory.nuanceComparisons.map((pair) => (
              <article
                key={pair.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                  <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                    <MathText text={pair.leftLabel} />
                  </span>
                  <span className="text-xs font-semibold text-slate-400">vs</span>
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                    <MathText text={pair.rightLabel} />
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    핵심 차이:
                  </strong>{' '}
                  <MathText text={pair.difference} />
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    선택 기준:
                  </strong>{' '}
                  <MathText text={pair.whenToUse} />
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
