import { useEffect, useMemo, useState } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { SubjectSwitcher } from '@/components/common/SubjectSwitcher';
import { CategoryFilter } from '@/components/wiki/CategoryFilter';
import { TopicCard } from '@/components/wiki/TopicCard';
import { useSubject } from '@/context/SubjectContext';
import { TOPICS, TOPIC_CATEGORIES, filterTopics } from '@/data';
import type { TopicCategory } from '@/types/content';

export function WikiPage() {
  const { subject, setSubject } = useSubject();
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const subjectTopics = useMemo(
    () => filterTopics({ subject }),
    [subject],
  );

  const visibleCategories = useMemo(
    () =>
      subject === 'all'
        ? TOPIC_CATEGORIES
        : TOPIC_CATEGORIES.filter((cat) => cat.subject === subject),
    [subject],
  );

  useEffect(() => {
    if (
      selectedCategory !== 'all' &&
      !visibleCategories.some((cat) => cat.id === selectedCategory)
    ) {
      setSelectedCategory('all');
    }
  }, [selectedCategory, visibleCategories]);

  const subjectCounts = useMemo(
    () => ({
      all: TOPICS.length,
      statistics: TOPICS.filter((t) => t.subject === 'statistics').length,
      java: TOPICS.filter((t) => t.subject === 'java').length,
    }),
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const topic of subjectTopics) {
      counts[topic.category] = (counts[topic.category] ?? 0) + 1;
    }
    return counts;
  }, [subjectTopics]);

  const filteredTopics = useMemo(
    () => filterTopics({ subject, query: searchQuery, category: selectedCategory }),
    [subject, searchQuery, selectedCategory],
  );

  const handleResetFilters = () => {
    setSubject('all');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                개념·코드 위키 &amp; 실습 허브
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                {subject === 'java'
                  ? 'Java 17+ 핵심 이론, 메모리·설계 패턴 및 CodeSandbox 실습 미션을 학습합니다.'
                  : subject === 'statistics'
                    ? '통계 이론·수식과 scipy/statsmodels 실기 코드 및 결과표 해석 포인트를 학습합니다.'
                    : '통계(이론·Python 실기)와 Java 17+(메모리·OOP·예외 + 코드 실습) 단원을 통합 학습합니다.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <SubjectSwitcher
              value={subject}
              onChange={setSubject}
              size="sm"
              counts={subjectCounts}
            />
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              총 {filteredTopics.length} / {subjectTopics.length}개 단원
            </span>
          </div>
        </div>
      </header>

      <CategoryFilter
        categories={visibleCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryCounts={categoryCounts}
        totalCount={subjectTopics.length}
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
            다른 키워드를 입력하거나 과목·카테고리 필터를 초기화해 보세요.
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
