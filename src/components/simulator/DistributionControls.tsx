import type { DistributionParams, DistributionType, TailType } from '@/utils/statsMath';
import { isSymmetricDistribution } from '@/utils/statsMath';

interface DistributionControlsProps {
  params: DistributionParams;
  alpha: number;
  tail: TailType;
  testStat: number;
  onChangeDistribution: (type: DistributionType) => void;
  onChangeDf1: (df1: number) => void;
  onChangeDf2: (df2: number) => void;
  onChangeAlpha: (alpha: number) => void;
  onChangeTail: (tail: TailType) => void;
  onChangeTestStat: (stat: number) => void;
}

const DISTRIBUTIONS: { id: DistributionType; label: string; notation: string }[] = [
  { id: 'normal', label: '표준정규', notation: 'Z ~ N(0, 1)' },
  { id: 't', label: '스튜던트 t', notation: 't(df)' },
  { id: 'chisq', label: '카이제곱', notation: 'χ²(df)' },
  { id: 'f', label: 'F 분포', notation: 'F(df₁, df₂)' },
];

const ALPHA_PRESETS = [0.1, 0.05, 0.01, 0.001];

const TAIL_OPTIONS: { id: TailType; label: string }[] = [
  { id: 'two-sided', label: '양측검정' },
  { id: 'left', label: '좌측검정' },
  { id: 'right', label: '우측검정' },
];

export function DistributionControls({
  params,
  alpha,
  tail,
  testStat,
  onChangeDistribution,
  onChangeDf1,
  onChangeDf2,
  onChangeAlpha,
  onChangeTail,
  onChangeTestStat,
}: DistributionControlsProps) {
  const symmetric = isSymmetricDistribution(params.type);
  const statMin = symmetric ? -5 : 0;
  const statMax = params.type === 'chisq' ? 35 : params.type === 'f' ? 12 : 5;

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="space-y-2">
        <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          1. 확률분포 선택 (Distribution)
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {DISTRIBUTIONS.map((dist) => {
            const active = params.type === dist.id;
            return (
              <button
                key={dist.id}
                type="button"
                onClick={() => onChangeDistribution(dist.id)}
                className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-bold">{dist.label}</div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {dist.notation}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Degrees of freedom sliders */}
        {params.type !== 'normal' && (
          <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="sim-df1">
                  {params.type === 'f' ? '분자 자유도 (df₁)' : '자유도 (df)'}
                </label>
                <span className="font-mono text-sky-700 dark:text-sky-300">{params.df1}</span>
              </div>
              <input
                id="sim-df1"
                type="range"
                min={1}
                max={params.type === 't' ? 60 : params.type === 'chisq' ? 40 : 30}
                step={1}
                value={params.df1}
                onChange={(e) => onChangeDf1(Number(e.target.value))}
                className="mt-2 w-full accent-sky-600"
              />
            </div>

            {params.type === 'f' && (
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <label htmlFor="sim-df2">분모 자유도 (df₂)</label>
                  <span className="font-mono text-sky-700 dark:text-sky-300">{params.df2}</span>
                </div>
                <input
                  id="sim-df2"
                  type="range"
                  min={2}
                  max={60}
                  step={1}
                  value={params.df2}
                  onChange={(e) => onChangeDf2(Number(e.target.value))}
                  className="mt-2 w-full accent-sky-600"
                />
              </div>
            )}
          </div>
        )}

        {/* Significance level & tail */}
        <div
          className={`space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50 ${
            params.type === 'normal' ? 'md:col-span-2' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="sim-alpha"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              유의수준 (α): <span className="font-mono text-rose-600 dark:text-rose-400">{alpha.toFixed(3)}</span>
            </label>
            <div className="flex flex-wrap gap-1">
              {ALPHA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChangeAlpha(preset)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                    Math.abs(alpha - preset) < 1e-6
                      ? 'bg-rose-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <input
            id="sim-alpha"
            type="range"
            min={0.005}
            max={0.2}
            step={0.005}
            value={Math.min(0.2, Math.max(0.005, alpha))}
            onChange={(e) => onChangeAlpha(Number(e.target.value))}
            className="w-full accent-rose-600"
          />

          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {TAIL_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onChangeTail(option.id)}
                className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                  tail === option.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Observed Test Statistic slider + numeric input */}
      <div className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="sim-stat-number"
            className="text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            관측된 검정통계량 (Test Statistic)
          </label>
          <input
            id="sim-stat-number"
            type="number"
            step={0.05}
            min={symmetric ? -15 : 0}
            max={60}
            value={Number.isFinite(testStat) ? testStat : 0}
            onChange={(e) => {
              const parsed = Number.parseFloat(e.target.value);
              if (Number.isFinite(parsed)) {
                onChangeTestStat(symmetric ? parsed : Math.max(0, parsed));
              }
            }}
            className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-right font-mono text-xs font-semibold text-emerald-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-300"
          />
        </div>
        <input
          aria-label="검정통계량 슬라이더"
          type="range"
          min={statMin}
          max={statMax}
          step={0.05}
          value={Math.min(statMax, Math.max(statMin, testStat))}
          onChange={(e) => onChangeTestStat(Number(e.target.value))}
          className="w-full accent-emerald-600"
        />
      </div>
    </section>
  );
}
