import { CheckCircle2, XCircle } from 'lucide-react';
import { CodeBlock } from '@/components/common/CodeBlock';
import type { CriticalValues, DistributionParams, TailType } from '@/utils/statsMath';

interface DistributionMetricsProps {
  params: DistributionParams;
  alpha: number;
  tail: TailType;
  testStat: number;
  critical: CriticalValues;
  pValue: number;
}

function buildScipySnippet(
  params: DistributionParams,
  alpha: number,
  tail: TailType,
  testStat: number,
): string {
  const statStr = testStat.toFixed(2);
  const a = alpha.toFixed(3);
  const halfA = (alpha / 2).toFixed(4);

  const distExpr =
    params.type === 'normal'
      ? 'stats.norm'
      : params.type === 't'
        ? `stats.t(df=${params.df1})`
        : params.type === 'chisq'
          ? `stats.chi2(df=${params.df1})`
          : `stats.f(dfn=${params.df1}, dfd=${params.df2})`;

  const critLine =
    tail === 'two-sided'
      ? `crit_low, crit_high = dist.ppf(${halfA}), dist.ppf(${(1 - alpha / 2).toFixed(4)})`
      : tail === 'left'
        ? `crit_low = dist.ppf(${a})`
        : `crit_high = dist.ppf(${(1 - alpha).toFixed(3)})`;

  const pLine =
    tail === 'left'
      ? `p_val = dist.cdf(${statStr})`
      : tail === 'right'
        ? `p_val = dist.sf(${statStr})`
        : `p_val = 2 * min(dist.cdf(${statStr}), dist.sf(${statStr}))`;

  return `from scipy import stats

dist = ${distExpr}
${critLine}
${pLine}
print(f"p-value = {p_val:.6f}")`;
}

export function DistributionMetrics({
  params,
  alpha,
  tail,
  testStat,
  critical,
  pValue,
}: DistributionMetricsProps) {
  const isRejected = pValue < alpha;

  const formatCritical = () => {
    if (critical.lower !== null && critical.upper !== null) {
      return `${critical.lower.toFixed(4)} / ${critical.upper.toFixed(4)}`;
    }
    if (critical.lower !== null) {
      return `≤ ${critical.lower.toFixed(4)}`;
    }
    if (critical.upper !== null) {
      return `≥ ${critical.upper.toFixed(4)}`;
    }
    return '-';
  };

  const formattedPValue = pValue < 0.0001 ? pValue.toExponential(3) : pValue.toFixed(4);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            임계값 (Critical Value)
          </div>
          <div className="mt-1 font-mono text-base font-bold text-rose-600 dark:text-rose-400">
            {formatCritical()}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            계산된 p-value
          </div>
          <div className="mt-1 font-mono text-base font-bold text-amber-600 dark:text-amber-400">
            {formattedPValue}
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 shadow-sm ${
            isRejected
              ? 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
              : 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
          }`}
        >
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
            통계적 판정 (α = {alpha.toFixed(3)})
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-sm font-bold">
            {isRejected ? (
              <>
                <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                <span className="text-rose-800 dark:text-rose-200">H₀ 기각 (유의함)</span>
              </>
            ) : (
              <>
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span className="text-emerald-800 dark:text-emerald-200">H₀ 기각 불가</span>
              </>
            )}
          </div>
        </div>
      </div>

      <CodeBlock
        title="동일 조건의 Python scipy.stats 계산 코드"
        language="python"
        showLineNumbers={false}
        code={buildScipySnippet(params, alpha, tail, testStat)}
      />
    </div>
  );
}
