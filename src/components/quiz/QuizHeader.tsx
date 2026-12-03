import { ClipboardCheck, HardDriveDownload } from 'lucide-react';
import { SubjectSwitcher } from '@/components/common/SubjectSwitcher';
import type { SubjectFilter } from '@/types/content';

interface QuizHeaderProps {
  totalQuizzes: number;
  subject: SubjectFilter;
  onChangeSubject: (next: SubjectFilter) => void;
  subjectCounts: Partial<Record<SubjectFilter, number>>;
  totalAttempted: number;
  accuracyPct: number;
  subjectWrongCount: number;
  onOpenBackup: () => void;
}

export function QuizHeader({
  totalQuizzes,
  subject,
  onChangeSubject,
  subjectCounts,
  totalAttempted,
  accuracyPct,
  subjectWrongCount,
  onOpenBackup,
}: QuizHeaderProps) {
  return (
    <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              실전 퀴즈 &amp; 오답노트
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              통계·Java 총 {totalQuizzes}개 문항 (이론 객관식 + 결과표·실행결과 해석) · 과목별 오답 자동 수집
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SubjectSwitcher
            value={subject}
            onChange={onChangeSubject}
            size="sm"
            counts={subjectCounts}
          />

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
            <span>
              누적 풀이 <strong>{totalAttempted}회</strong>
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              정답률 <strong>{accuracyPct}%</strong>
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              오답노트 <strong className="text-rose-600 dark:text-rose-400">{subjectWrongCount}</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenBackup}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <HardDriveDownload className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>JSON 백업/복원</span>
          </button>
        </div>
      </div>
    </header>
  );
}
