import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  GitBranch,
  RotateCcw,
} from 'lucide-react';
import { CodeBlock } from '@/components/common/CodeBlock';
import { MathText } from '@/components/common/MathBlock';
import { FLOWCHART_NODES, FLOWCHART_ROOT_ID, type FlowchartResultNode } from '@/data/flowchart';
import { getTopicById } from '@/data';

interface HistoryEntry {
  nodeId: string;
  chosenLabel: string;
}

interface TestFlowchartProps {
  onOpenDistribution?: (
    suggestion: NonNullable<FlowchartResultNode['suggestedDistribution']>,
  ) => void;
}

export function TestFlowchart({ onOpenDistribution }: TestFlowchartProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [currentNodeId, setCurrentNodeId] = useState<string>(FLOWCHART_ROOT_ID);

  const currentNode = FLOWCHART_NODES[currentNodeId];
  if (!currentNode) {
    return null;
  }

  const handleChoose = (nextNodeId: string, label: string) => {
    setHistory((prev) => [...prev, { nodeId: currentNodeId, chosenLabel: label }]);
    setCurrentNodeId(nextNodeId);
  };

  const handleGoBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((items) => items.slice(0, -1));
    setCurrentNodeId(prev.nodeId);
  };

  const handleJumpToStep = (stepIndex: number) => {
    const target = history[stepIndex];
    if (!target) return;
    setHistory((items) => items.slice(0, stepIndex));
    setCurrentNodeId(target.nodeId);
  };

  const handleReset = () => {
    setHistory([]);
    setCurrentNodeId(FLOWCHART_ROOT_ID);
  };

  return (
    <div className="space-y-5">
      {/* Decision path breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>처음</span>
          </button>

          {history.map((entry, idx) => (
            <span key={`${entry.nodeId}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <button
                type="button"
                onClick={() => handleJumpToStep(idx)}
                className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {entry.chosenLabel}
              </button>
            </span>
          ))}
        </div>

        {history.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleGoBack}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>이전 단계</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>다시 선택</span>
            </button>
          </div>
        )}
      </div>

      {currentNode.kind === 'question' ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-block rounded-md bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
            {currentNode.stepLabel}
          </span>

          <h2 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-100">
            {currentNode.prompt}
          </h2>
          {currentNode.helper && (
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              {currentNode.helper}
            </p>
          )}

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {currentNode.choices.map((choice) => (
              <button
                key={choice.nextNodeId}
                type="button"
                onClick={() => handleChoose(choice.nextNodeId, choice.label)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-left transition-all hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-sky-600 dark:hover:bg-sky-950/30"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                    {choice.label}
                  </span>
                  <ChevronRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-600"
                    aria-hidden="true"
                  />
                </div>
                {choice.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {choice.description}
                  </p>
                )}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-5 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6 dark:border-emerald-900/60 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                추천 통계 검정법
              </span>
              <h2 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
                {currentNode.title}
              </h2>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {currentNode.titleEn}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentNode.suggestedDistribution && onOpenDistribution && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenDistribution(
                      currentNode.suggestedDistribution as NonNullable<
                        FlowchartResultNode['suggestedDistribution']
                      >,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
                >
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>이 분포로 기각역 보기</span>
                </button>
              )}

              {currentNode.relatedTopicId && (
                <Link
                  to={`/wiki/${currentNode.relatedTopicId}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {getTopicById(currentNode.relatedTopicId)?.title ?? '관련 단원'} 복습
                  </span>
                </Link>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {currentNode.summary}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                귀무가설 (Null Hypothesis)
              </div>
              <div className="mt-2 text-sm text-slate-900 dark:text-slate-100">
                <MathText text={currentNode.nullHypothesis} />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                주요 가정 (Key Assumptions)
              </div>
              <ul className="mt-2 space-y-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
                {currentNode.assumptions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <CodeBlock
            title={`${currentNode.titleEn} — Python 실기 코드`}
            language="python"
            code={currentNode.pythonCode}
          />
        </section>
      )}
    </div>
  );
}
