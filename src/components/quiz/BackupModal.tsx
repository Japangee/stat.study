import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, RotateCcw, X } from 'lucide-react';
import { BackupImportSection } from '@/components/quiz/BackupImportSection';
import type { UserStudyState } from '@/types/storage';
import { exportStudyStateJson, importStudyStateJson } from '@/utils/storage';

interface BackupModalProps {
  isOpen: boolean;
  studyState: UserStudyState;
  onClose: () => void;
  onImportState: (nextState: UserStudyState) => void;
  onResetState: () => void;
}

export function BackupModal({
  isOpen,
  studyState,
  onClose,
  onImportState,
  onResetState,
}: BackupModalProps) {
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setFeedback(null);
    setConfirmReset(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const wrongCount = Object.keys(studyState.wrongAnswers).length;

  const handleDownload = () => {
    const json = exportStudyStateJson(studyState);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const datePart = new Date().toISOString().slice(0, 10);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `stat-study-backup-${datePart}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    setFeedback({ type: 'success', message: '학습 데이터 JSON 파일을 다운로드했습니다.' });
  };

  const processImportText = (text: string) => {
    const outcome = importStudyStateJson(text);
    if (!outcome.ok) {
      setFeedback({ type: 'error', message: outcome.error });
      return;
    }

    onImportState(outcome.data);
    setFeedback({
      type: 'success',
      message: `백업을 복원했습니다. (오답노트 ${Object.keys(outcome.data.wrongAnswers).length}건, 누적 풀이 ${outcome.data.quizStats.totalAttempted}회)`,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <h2
            id="backup-modal-title"
            className="text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            학습 데이터 백업 및 복원 (JSON)
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="모달 닫기"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
            현재 저장된 데이터: 스키마 <code className="font-mono">v{studyState.schemaVersion}</code> · 누적 풀이{' '}
            <strong>{studyState.quizStats.totalAttempted}회</strong> · 오답노트{' '}
            <strong>{wrongCount}문항</strong>
          </div>

          {feedback && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-xl border p-3 text-xs font-medium ${
                feedback.type === 'success'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              1. JSON 내보내기 (Export)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              오답노트, 퀴즈 기록, 테마 설정을 JSON 파일로 저장해 다른 기기나 브라우저로 옮길 수 있습니다.
            </p>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>JSON 파일 다운로드</span>
            </button>
          </div>

          <BackupImportSection
            onImportText={processImportText}
            onReadError={(message) => setFeedback({ type: 'error', message })}
          />

          <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-rose-700 dark:text-rose-400">
              3. 학습 기록 초기화
            </h3>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>풀이 기록·오답노트 초기화</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
                  정말 초기화할까요?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetState();
                    setConfirmReset(false);
                    setFeedback({ type: 'success', message: '학습 기록을 초기화했습니다.' });
                  }}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  확인 (초기화)
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  취소
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
