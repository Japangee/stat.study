import { useMemo, useState } from 'react';
import { Code2, FileSpreadsheet, Info } from 'lucide-react';
import { CodeBlock } from '@/components/common/CodeBlock';
import { OutputTable } from '@/components/common/OutputTable';
import type { JavaLibrary, TopicJavaSection } from '@/types/content';

interface JavaCodeTabProps {
  java: TopicJavaSection;
}

export function JavaCodeTab({ java }: JavaCodeTabProps) {
  const libraries = useMemo(() => {
    const set = new Set<JavaLibrary>();
    for (const snippet of java.snippets) {
      set.add(snippet.library);
    }
    return Array.from(set);
  }, [java.snippets]);

  const [selectedLibrary, setSelectedLibrary] = useState<JavaLibrary | 'all'>('all');

  const visibleSnippets = useMemo(() => {
    if (selectedLibrary === 'all') {
      return java.snippets;
    }
    return java.snippets.filter((snippet) => snippet.library === selectedLibrary);
  }, [java.snippets, selectedLibrary]);

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <Code2 className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h2>Java 17+ 핵심 코드 패턴 (Code Templates)</h2>
          </div>

          {libraries.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLibrary('all')}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedLibrary === 'all'
                    ? 'bg-amber-600 text-white dark:bg-amber-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                전체 ({java.snippets.length})
              </button>
              {libraries.map((lib) => (
                <button
                  key={lib}
                  type="button"
                  onClick={() => setSelectedLibrary(lib)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                    selectedLibrary === lib
                      ? 'bg-amber-600 text-white dark:bg-amber-500'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {lib}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          {visibleSnippets.map((snippet) => (
            <article key={snippet.id} className="space-y-2.5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                    {snippet.title}
                  </h3>
                  <span className="rounded bg-amber-100/80 px-1.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    {snippet.library}
                  </span>
                </div>
                {snippet.description && (
                  <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                    {snippet.description}
                  </p>
                )}
              </div>

              <CodeBlock title={snippet.title} language="java" code={snippet.code} />

              {snippet.notes && snippet.notes.length > 0 && (
                <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <ul className="space-y-1">
                    {snippet.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          <FileSpreadsheet
            className="h-5 w-5 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <h2>실행 결과표 및 메모리·설계 해석 (Execution Trace)</h2>
        </div>

        <div className="space-y-5">
          {java.resultTables.map((tableExample) => (
            <OutputTable key={tableExample.id} example={tableExample} />
          ))}
        </div>
      </section>
    </div>
  );
}
