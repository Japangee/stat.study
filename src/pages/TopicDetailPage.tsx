import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Code2, Sigma } from 'lucide-react';
import { PythonTab } from '@/components/wiki/PythonTab';
import { TheoryTab } from '@/components/wiki/TheoryTab';
import { TOPICS, getCategoryMeta, getTopicById } from '@/data';

type DetailTab = 'theory' | 'python';

export function TopicDetailPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab: DetailTab = searchParams.get('tab') === 'python' ? 'python' : 'theory';
  const topic = topicId ? getTopicById(topicId) : undefined;

  if (!topic) {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          단원을 찾을 수 없습니다
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          요청하신 단원 ID(<code className="font-mono">{topicId}</code>)에 해당하는 학습 콘텐츠가 없습니다.
        </p>
        <Link
          to="/wiki"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>개념 위키 목록으로</span>
        </Link>
      </section>
    );
  }

  const categoryMeta = getCategoryMeta(topic.category);
  const currentIndex = TOPICS.findIndex((item) => item.id === topic.id);
  const prevTopic = currentIndex > 0 ? TOPICS[currentIndex - 1] : undefined;
  const nextTopic =
    currentIndex >= 0 && currentIndex < TOPICS.length - 1 ? TOPICS[currentIndex + 1] : undefined;

  const setTab = (tab: DetailTab) => {
    setSearchParams({ tab }, { replace: true });
  };

  return (
    <div className="space-y-6">
      <nav aria-label="경로 탐색" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link
          to="/wiki"
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>개념 위키</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-slate-900 dark:text-slate-100">
          {topic.title}
        </span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-50 px-2 py-0.5 font-mono text-xs font-semibold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
            Unit {String(topic.order).padStart(2, '0')}
          </span>
          {categoryMeta && (
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {categoryMeta.label} ({categoryMeta.labelEn})
            </span>
          )}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
          {topic.title}
        </h1>
        <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
          {topic.titleEn}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {topic.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {topic.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div
        role="tablist"
        aria-label="단원 학습 탭"
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'theory'}
          onClick={() => setTab('theory')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'theory'
              ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
          }`}
        >
          <Sigma className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>이론 요약 &amp; 수식</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'python'}
          onClick={() => setTab('python')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'python'
              ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
          }`}
        >
          <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Python 실기 치트시트 &amp; 결과표 해석</span>
        </button>
      </div>

      {activeTab === 'theory' ? (
        <TheoryTab theory={topic.theory} />
      ) : (
        <PythonTab python={topic.python} />
      )}

      <footer className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        {prevTopic ? (
          <Link
            to={`/wiki/${prevTopic.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-300"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="text-left">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">이전 단원</div>
              <div>{prevTopic.title}</div>
            </div>
          </Link>
        ) : (
          <Link
            to="/wiki"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>전체 목록으로</span>
          </Link>
        )}

        {nextTopic && (
          <Link
            to={`/wiki/${nextTopic.id}`}
            className="inline-flex items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right text-sm font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-300"
          >
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">다음 단원</div>
              <div>{nextTopic.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </footer>
    </div>
  );
}
