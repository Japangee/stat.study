import type { SubjectFilter } from '@/types/content';

interface SubjectSwitcherProps {
  value: SubjectFilter;
  onChange: (next: SubjectFilter) => void;
  size?: 'sm' | 'md';
  counts?: Partial<Record<SubjectFilter, number>>;
}

const SUBJECT_OPTIONS: { value: SubjectFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'statistics', label: '통계' },
  { value: 'java', label: 'Java' },
];

export function SubjectSwitcher({
  value,
  onChange,
  size = 'md',
  counts,
}: SubjectSwitcherProps) {
  const padding = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-sm';

  return (
    <div
      role="tablist"
      aria-label="과목 전환 필터"
      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-900"
    >
      {SUBJECT_OPTIONS.map((option) => {
        const isActive = value === option.value;
        const count = counts?.[option.value];
        const activeColor =
          option.value === 'java'
            ? 'bg-amber-600 text-white shadow-sm dark:bg-amber-500'
            : 'bg-sky-600 text-white shadow-sm dark:bg-sky-500';

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg font-semibold transition-colors ${padding} ${
              isActive
                ? activeColor
                : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
            }`}
          >
            <span>{option.label}</span>
            {count !== undefined && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
