import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

interface BackupImportSectionProps {
  onImportText: (rawJson: string) => void;
  onReadError: (message: string) => void;
}

export function BackupImportSection({ onImportText, onReadError }: BackupImportSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [rawJsonInput, setRawJsonInput] = useState('');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const content = await file.text();
      onImportText(content);
    } catch {
      onReadError('파일을 읽는 중 오류가 발생했습니다.');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
        2. JSON 불러오기 (Import)
      </h3>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFileUpload}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <Upload className="h-4 w-4" aria-hidden="true" />
        <span>JSON 파일 선택하여 복원</span>
      </button>

      <div className="space-y-2 pt-1">
        <label
          htmlFor="json-paste-input"
          className="block text-xs text-slate-500 dark:text-slate-400"
        >
          또는 JSON 텍스트 직접 붙여넣기
        </label>
        <textarea
          id="json-paste-input"
          rows={3}
          value={rawJsonInput}
          onChange={(event) => setRawJsonInput(event.target.value)}
          placeholder='{"schemaVersion": 1, ...}'
          className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 font-mono text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
        <button
          type="button"
          disabled={!rawJsonInput.trim()}
          onClick={() => {
            onImportText(rawJsonInput);
            setRawJsonInput('');
          }}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          텍스트로 복원 적용
        </button>
      </div>
    </div>
  );
}
