import { AlertCircle, BookOpenCheck, CheckCircle2, Sigma } from 'lucide-react';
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
                {formula.description}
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

      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/25">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2>가정 및 시험 주의사항 (Assumptions &amp; Caveats)</h2>
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
          {theory.assumptions.map((assumption) => (
            <li key={assumption} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>{assumption}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
