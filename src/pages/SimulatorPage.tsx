import { useMemo, useState } from 'react';
import { Activity, GitBranch } from 'lucide-react';
import { DistributionChart } from '@/components/simulator/DistributionChart';
import { DistributionControls } from '@/components/simulator/DistributionControls';
import { DistributionMetrics } from '@/components/simulator/DistributionMetrics';
import { TestFlowchart } from '@/components/simulator/TestFlowchart';
import type { DistributionParams, DistributionType, TailType } from '@/utils/statsMath';
import {
  computePValue,
  getCriticalValues,
  isSymmetricDistribution,
} from '@/utils/statsMath';

type SimulatorTab = 'distribution' | 'flowchart';

export function SimulatorPage() {
  const [activeTab, setActiveTab] = useState<SimulatorTab>('distribution');
  const [params, setParams] = useState<DistributionParams>({
    type: 'normal',
    df1: 15,
    df2: 20,
  });
  const [alpha, setAlpha] = useState(0.05);
  const [tail, setTail] = useState<TailType>('two-sided');
  const [testStat, setTestStat] = useState(2.1);

  const handleChangeDistribution = (nextType: DistributionType) => {
    setParams((prev) => ({
      ...prev,
      type: nextType,
      df1: nextType === 'chisq' ? Math.min(prev.df1, 40) : nextType === 'f' ? Math.min(prev.df1, 30) : prev.df1,
    }));

    if (!isSymmetricDistribution(nextType)) {
      setTail('right');
      setTestStat(nextType === 'chisq' ? 12.0 : 3.5);
    } else {
      setTail('two-sided');
      setTestStat(2.1);
    }
  };

  const critical = useMemo(
    () => getCriticalValues(alpha, tail, params),
    [alpha, tail, params],
  );

  const pValue = useMemo(
    () => computePValue(testStat, tail, params),
    [testStat, tail, params],
  );

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              인터랙티브 통계 시뮬레이터
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              Z·t·χ²·F 분포의 기각역과 p-value를 실시간으로 탐색하고, 상황에 맞는 통계 검정법을 찾습니다.
            </p>
          </div>
        </div>
      </header>

      <div
        role="tablist"
        aria-label="시뮬레이터 도구 선택"
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'distribution'}
          onClick={() => setActiveTab('distribution')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'distribution'
              ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>분포 &amp; 기각역 시각화기</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'flowchart'}
          onClick={() => setActiveTab('flowchart')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'flowchart'
              ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>가설검정 선택 플로우차트</span>
        </button>
      </div>

      {activeTab === 'distribution' ? (
        <div className="space-y-5">
          <DistributionControls
            params={params}
            alpha={alpha}
            tail={tail}
            testStat={testStat}
            onChangeDistribution={handleChangeDistribution}
            onChangeDf1={(df1) => setParams((prev) => ({ ...prev, df1 }))}
            onChangeDf2={(df2) => setParams((prev) => ({ ...prev, df2 }))}
            onChangeAlpha={setAlpha}
            onChangeTail={setTail}
            onChangeTestStat={setTestStat}
          />

          <DistributionChart
            params={params}
            tail={tail}
            critical={critical}
            testStat={testStat}
          />

          <DistributionMetrics
            params={params}
            alpha={alpha}
            tail={tail}
            testStat={testStat}
            critical={critical}
            pValue={pValue}
          />
        </div>
      ) : (
        <TestFlowchart
          onOpenDistribution={(suggestion) => {
            setParams((prev) => ({
              type: suggestion.type,
              df1: suggestion.df1 ?? prev.df1,
              df2: suggestion.df2 ?? prev.df2,
            }));
            setTail(suggestion.tail);
            setTestStat(
              suggestion.type === 'chisq'
                ? 11.5
                : suggestion.type === 'f'
                  ? 3.6
                  : 2.1,
            );
            setActiveTab('distribution');
          }}
        />
      )}
    </div>
  );
}
