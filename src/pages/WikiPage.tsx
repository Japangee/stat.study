import { useMemo, useState } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { CategoryFilter } from '@/components/wiki/CategoryFilter';
import { TopicCard } from '@/components/wiki/TopicCard';
import { TOPICS, TOPIC_CATEGORIES, filterTopics } from '@/data';
import type { TopicCategory } from '@/types/content';

export function WikiPage() {
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const topic of TOPICS) {
      counts[topic.category] = (counts[topic.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredTopics = useMemo(
    () => filterTopics({ query: searchQuery, category: selectedCategory }),
    [searchQuery, selectedCategory],
  );

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                개념·수식 위키 &amp; Python 치트시트
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                단원별 핵심 이론·수식과 scipy/statsmodels 실기 코드 및 결과표 해석 포인트를 학습합니다.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            총 {filteredTopics.length} / {TOPICS.length}개 단원
          </span>
        </div>
      </header>

      <CategoryFilter
        categories={TOPIC_CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryCounts={categoryCounts}
        totalCount={TOPICS.length}
      />

      {filteredTopics.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            검색 조건에 일치하는 단원이 없습니다.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            다른 키워드를 입력하거나 카테고리 필터를 초기화해 보세요.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>필터 초기화</span>
          </button>
        </div>
      )}
    </div>
  );
}
