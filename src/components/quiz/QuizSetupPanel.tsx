import { Play, Shuffle } from 'lucide-react';
import { filterTopics } from '@/data';
import type { QuizQuestionType, SubjectFilter } from '@/types/content';

export interface QuizFilterConfig {
  topicId: string | 'all';
  type: QuizQuestionType | 'all';
  limit: number | 'all';
  shuffle: boolean;
}

interface QuizSetupPanelProps {
  subject: SubjectFilter;
  config: QuizFilterConfig;
  matchedCount: number;
  onChangeConfig: (next: QuizFilterConfig) => void;
  onStart: () => void;
}

export function QuizSetupPanel({
  subject,
  config,
  matchedCount,
  onChangeConfig,
  onStart,
}: QuizSetupPanelProps) {
  const availableTopics = filterTopics({ subject });
  const subjectLabel =
    subject === 'java' ? 'Java' : subject === 'statistics' ? '통계' : '전체 과목';

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            출제 범위 및 유형 선택 ({subjectLabel})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            단원별 핵심 이론 객관식과 {subject === 'java' ? 'Java 실행결과' : '결과표·실행결과'} 해석 문항을 조합해 연습할 수 있습니다.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="quiz-topic-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              단원 선택
            </label>
            <select
              id="quiz-topic-select"
              value={config.topicId}
              onChange={(event) =>
                onChangeConfig({ ...config, topicId: event.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="all">
                {subjectLabel} 전체 단원 ({availableTopics.length}개 단원)
              </option>
              {availableTopics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  [{topic.subject === 'java' ? 'Java' : '통계'} Unit {String(topic.order).padStart(2, '0')}] {topic.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              문항 유형
            </span>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
              {(
                [
                  { value: 'all', label: '전체' },
                  { value: 'theory', label: '이론 객관식' },
                  {
                    value: 'output-interpretation',
                    label: subject === 'java' ? '실행결과 해석' : '결과·출력 해석',
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onChangeConfig({ ...config, type: item.value })}
                  className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                    config.type === item.value
                      ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
                      : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                문항 수:
              </span>
              {([5, 10, 'all'] as const).map((limitOption) => (
                <button
                  key={String(limitOption)}
                  type="button"
                  onClick={() => onChangeConfig({ ...config, limit: limitOption })}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    config.limit === limitOption
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {limitOption === 'all' ? '전체' : `${limitOption}문제`}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onChangeConfig({ ...config, shuffle: !config.shuffle })}
              aria-pressed={config.shuffle}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                config.shuffle
                  ? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>순서 섞기</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              매칭 문항: <strong className="text-slate-900 dark:text-slate-100">{matchedCount}개</strong>
            </span>
            <button
              type="button"
              disabled={matchedCount === 0}
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sky-500 dark:hover:bg-sky-600"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>퀴즈 시작</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
