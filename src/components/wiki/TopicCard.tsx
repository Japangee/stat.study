import { Link } from 'react-router-dom';
import { ArrowRight, Code2, FileSpreadsheet, FlaskConical, Sigma } from 'lucide-react';
import { getCategoryMeta } from '@/data';
import type { Topic } from '@/types/content';

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  const categoryMeta = getCategoryMeta(topic.category);
  const orderLabel = String(topic.order).padStart(2, '0');
  const isJava = topic.subject === 'java';
  const snippetCount = isJava
    ? (topic.java?.snippets.length ?? 0)
    : (topic.python?.snippets.length ?? 0);
  const tableCount = isJava
    ? (topic.java?.resultTables.length ?? 0)
    : (topic.python?.resultTables.length ?? 0);
  const missionCount = topic.practiceMissions?.length ?? 0;

  return (
    <Link
      to={`/wiki/${topic.id}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                isJava
                  ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  : 'bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300'
              }`}
            >
              {isJava ? `Java · Unit ${orderLabel}` : `Unit ${orderLabel}`}
            </span>
          </div>
          {categoryMeta && (
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {categoryMeta.label}
            </span>
          )}
        </div>

        <h2 className="mt-3 text-lg font-bold tracking-tight text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-300">
          {topic.title}
        </h2>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {topic.titleEn}
        </p>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {topic.summary}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {topic.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-3">
          {!isJava && (
            <span className="inline-flex items-center gap-1">
              <Sigma className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              수식 {topic.theory.formulas.length}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Code2
              className={`h-3.5 w-3.5 ${
                isJava ? 'text-amber-600 dark:text-amber-400' : 'text-sky-600 dark:text-sky-400'
              }`}
              aria-hidden="true"
            />
            코드 {snippetCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <FileSpreadsheet
              className={`h-3.5 w-3.5 ${
                isJava ? 'text-amber-600 dark:text-amber-400' : 'text-sky-600 dark:text-sky-400'
              }`}
              aria-hidden="true"
            />
            결과표 {tableCount}
          </span>
          {missionCount > 0 && (
            <span className="inline-flex items-center gap-1">
              <FlaskConical
                className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              실습 {missionCount}
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400">
          <span>학습</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
