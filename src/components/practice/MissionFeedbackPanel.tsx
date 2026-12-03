import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import { CodeBlock } from '@/components/common/CodeBlock';
import { MathText } from '@/components/common/MathBlock';
import type { PracticeMission } from '@/types/content';
import type { MissionCheckReport } from '@/utils/missionEvaluator';

interface MissionFeedbackPanelProps {
  mission: PracticeMission;
  checkReport: MissionCheckReport | null;
  showSolution: boolean;
  onApplySolution: () => void;
}

export function MissionFeedbackPanel({
  mission,
  checkReport,
  showSolution,
  onApplySolution,
}: MissionFeedbackPanelProps) {
  return (
    <>
      {checkReport && (
        <section
          aria-live="polite"
          className={`space-y-3 rounded-xl border p-4 sm:p-5 ${
            checkReport.allPassed
              ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/30'
              : 'border-amber-300 bg-amber-50/60 dark:border-amber-800/70 dark:bg-amber-950/25'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              구현 패턴 점검 결과: {checkReport.passedCount} / {checkReport.totalCount} 항목 통과
            </h3>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                checkReport.allPassed
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-600 text-white'
              }`}
            >
              {checkReport.allPassed ? '핵심 요구사항 충족' : '보완 필요'}
            </span>
          </div>

          <ul className="space-y-2">
            {checkReport.results.map(({ rule, passed }) => (
              <li
                key={rule.id}
                className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white/90 p-3 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-900/80"
              >
                {passed ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    <span
                      className={
                        passed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }
                    >
                      [{passed ? '통과' : '미흡'}]
                    </span>{' '}
                    {rule.label}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    <MathText text={rule.feedback} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {showSolution && (
        <section className="space-y-4 rounded-xl border border-sky-200 bg-sky-50/40 p-5 dark:border-sky-900/60 dark:bg-sky-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-sky-900 dark:text-sky-200">
              <Lightbulb className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>모범 답안 및 핵심 설계 해설</span>
            </div>
            <button
              type="button"
              onClick={onApplySolution}
              className="rounded-lg border border-sky-300 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:border-sky-700 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-sky-950"
            >
              에디터에 답안 불러오기
            </button>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <MathText text={mission.solutionExplanation} />
          </p>

          <CodeBlock
            title={`${mission.title} — Solution (Main.java)`}
            language="java"
            code={mission.solutionCode}
          />
        </section>
      )}
    </>
  );
}
