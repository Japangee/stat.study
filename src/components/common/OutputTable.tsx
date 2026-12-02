import { useState } from 'react';
import { ChevronDown, ChevronUp, FileSpreadsheet, Lightbulb } from 'lucide-react';
import type { ResultTableExample } from '@/types/content';

interface OutputTableProps {
  example: ResultTableExample;
  hideInterpretation?: boolean;
  className?: string;
}

export function OutputTable({
  example,
  hideInterpretation = false,
  className = '',
}: OutputTableProps) {
  const [showRaw, setShowRaw] = useState(false);

  return (
    <article
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      <div className="border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileSpreadsheet
              className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400"
              aria-hidden="true"
            />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {example.title}
            </h3>
          </div>
          <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {example.sourceLibrary}
          </span>
        </div>
        {example.description && (
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {example.description}
          </p>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
              {example.columns.map((column) => (
                <th key={column} scope="col" className="whitespace-nowrap px-4 py-2.5">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {example.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              >
                {row.map((cell, cellIdx) => {
                  const isNumeric = typeof cell === 'number';
                  return (
                    <td
                      key={cellIdx}
                      className={`whitespace-nowrap px-4 py-2.5 ${
                        cellIdx === 0
                          ? 'font-medium text-slate-900 dark:text-slate-100'
                          : 'text-slate-700 dark:text-slate-300'
                      } ${isNumeric ? 'font-mono tabular-nums text-[13px]' : ''}`}
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {example.rawOutput && (
        <div className="border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setShowRaw((prev) => !prev)}
            className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60"
          >
            <span>원본 콘솔 출력 보기 (Raw Summary Output)</span>
            {showRaw ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          {showRaw && (
            <pre className="overflow-x-auto border-t border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800">
              {example.rawOutput}
            </pre>
          )}
        </div>
      )}

      {!hideInterpretation && example.interpretationPoints.length > 0 && (
        <div className="border-t border-slate-200 bg-sky-50/50 px-4 py-3.5 dark:border-slate-800 dark:bg-sky-950/20">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800 dark:text-sky-300">
            <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>결과표 해석 포인트 (Interpretation Points)</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
            {example.interpretationPoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
