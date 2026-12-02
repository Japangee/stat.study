import { useMemo } from 'react';
import {
  CHART_PAD,
  PLOT_H,
  SVG_HEIGHT,
  SVG_WIDTH,
  buildDistributionChartGeometry,
} from '@/components/simulator/chartGeometry';
import type { CriticalValues, DistributionParams, TailType } from '@/utils/statsMath';

interface DistributionChartProps {
  params: DistributionParams;
  tail: TailType;
  critical: CriticalValues;
  testStat: number;
}

export function DistributionChart({
  params,
  tail,
  critical,
  testStat,
}: DistributionChartProps) {
  const chart = useMemo(
    () => buildDistributionChartGeometry(params, tail, critical, testStat),
    [params, tail, critical, testStat],
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          확률밀도함수(PDF) · 기각역 &amp; p-value 영역
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500/45 ring-1 ring-rose-500" />
            기각역 (α)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400/50 ring-1 ring-amber-500" />
            p-value 영역
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-emerald-600 dark:bg-emerald-400" />
            검정통계량
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          role="img"
          aria-label="확률분포 곡선과 기각역 및 p-value 시각화 그래프"
          className="h-auto w-full min-w-[320px]"
        >
          {[0.25, 0.5, 0.75, 1].map((fraction) => {
            const y = CHART_PAD.top + PLOT_H * (1 - fraction);
            return (
              <line
                key={fraction}
                x1={CHART_PAD.left}
                x2={SVG_WIDTH - CHART_PAD.right}
                y1={y}
                y2={y}
                className="stroke-slate-200/70 dark:stroke-slate-800"
                strokeDasharray="3 3"
              />
            );
          })}

          <path d={chart.fullFillPath} className="fill-sky-500/10 dark:fill-sky-400/10" />

          {chart.rejectionPaths.map((d, idx) => (
            <path key={`rej-${idx}`} d={d} className="fill-rose-500/30 dark:fill-rose-500/35" />
          ))}

          {chart.pValuePaths.map((d, idx) => (
            <path key={`pval-${idx}`} d={d} className="fill-amber-400/40 dark:fill-amber-400/35" />
          ))}

          <path
            d={chart.linePath}
            fill="none"
            strokeWidth={2.5}
            className="stroke-sky-600 dark:stroke-sky-400"
          />

          {[critical.lower, critical.upper].map((cv, idx) => {
            if (cv === null || cv < chart.minX || cv > chart.maxX) return null;
            const xPos = chart.toSvgX(cv);
            return (
              <g key={`crit-${idx}`}>
                <line
                  x1={xPos}
                  x2={xPos}
                  y1={CHART_PAD.top}
                  y2={chart.baselineY}
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                  className="stroke-rose-600 dark:stroke-rose-400"
                />
                <text
                  x={xPos}
                  y={CHART_PAD.top - 8}
                  textAnchor="middle"
                  className="fill-rose-700 font-mono text-[11px] font-semibold dark:fill-rose-300"
                >
                  {cv.toFixed(2)}
                </text>
              </g>
            );
          })}

          <g>
            <line
              x1={chart.statSvgX}
              x2={chart.statSvgX}
              y1={CHART_PAD.top + 8}
              y2={chart.baselineY}
              strokeWidth={2.2}
              className="stroke-emerald-600 dark:stroke-emerald-400"
            />
            <circle
              cx={chart.statSvgX}
              cy={chart.statSvgY}
              r={4.5}
              className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900"
              strokeWidth={1.5}
            />
          </g>

          <line
            x1={CHART_PAD.left}
            x2={SVG_WIDTH - CHART_PAD.right}
            y1={chart.baselineY}
            y2={chart.baselineY}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.2}
          />
          {chart.ticks.map((tick, idx) => {
            const xPos = chart.toSvgX(tick);
            return (
              <g key={idx}>
                <line
                  x1={xPos}
                  x2={xPos}
                  y1={chart.baselineY}
                  y2={chart.baselineY + 5}
                  className="stroke-slate-400 dark:stroke-slate-600"
                />
                <text
                  x={xPos}
                  y={chart.baselineY + 20}
                  textAnchor="middle"
                  className="fill-slate-600 font-mono text-[11px] dark:fill-slate-400"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}

          <text
            x={16}
            y={CHART_PAD.top + PLOT_H / 2}
            transform={`rotate(-90 16 ${CHART_PAD.top + PLOT_H / 2})`}
            textAnchor="middle"
            className="fill-slate-500 text-[11px] dark:fill-slate-400"
          >
            Density f(x)
          </text>
        </svg>
      </div>
    </div>
  );
}
