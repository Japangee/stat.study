import { useEffect, useMemo, useState } from 'react';
import { ClipboardCheck, ExternalLink, Eye, EyeOff, FlaskConical } from 'lucide-react';
import { MathText } from '@/components/common/MathBlock';
import { JavaCodeEditor } from '@/components/practice/JavaCodeEditor';
import { MissionFeedbackPanel } from '@/components/practice/MissionFeedbackPanel';
import type { PracticeMission } from '@/types/content';
import { copyTextToClipboard } from '@/utils/clipboard';
import { evaluateMissionCode, type MissionCheckReport } from '@/utils/missionEvaluator';
import { clearSandboxDraft, loadSandboxDraft, saveSandboxDraft } from '@/utils/sandboxStorage';

const ONECOMPILER_JAVA_URL = 'https://onecompiler.com/java';

interface CodeSandboxProps {
  topicId: string;
  missions: PracticeMission[];
}

export function CodeSandbox({ topicId, missions }: CodeSandboxProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMission = missions[activeIndex] ?? missions[0];

  const [code, setCode] = useState(() => {
    if (!activeMission) return '';
    return loadSandboxDraft(topicId, activeMission.id) ?? activeMission.starterCode;
  });
  const [isSaved, setIsSaved] = useState(false);
  const [checkReport, setCheckReport] = useState<MissionCheckReport | null>(null);
  const [compilerNotice, setCompilerNotice] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    if (!activeMission) return;
    const savedDraft = loadSandboxDraft(topicId, activeMission.id);
    setCode(savedDraft ?? activeMission.starterCode);
    setIsSaved(savedDraft !== null);
    setCheckReport(null);
    setCompilerNotice(null);
    setShowSolution(false);
  }, [topicId, activeMission]);

  useEffect(() => {
    if (!compilerNotice) return;
    const timer = window.setTimeout(() => setCompilerNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [compilerNotice]);

  const isModified = useMemo(
    () => Boolean(activeMission && code !== activeMission.starterCode),
    [activeMission, code],
  );

  if (!activeMission) {
    return null;
  }

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    const saved = saveSandboxDraft(topicId, activeMission.id, nextCode);
    setIsSaved(saved);
  };

  const handleReset = () => {
    clearSandboxDraft(topicId, activeMission.id);
    setCode(activeMission.starterCode);
    setIsSaved(false);
    setCheckReport(null);
  };

  const handleRunTestCheck = () => {
    setCheckReport(evaluateMissionCode(code, activeMission.validationRules));
  };

  const handleOpenExternalCompiler = async () => {
    const copied = await copyTextToClipboard(code);
    if (typeof window !== 'undefined') {
      window.open(ONECOMPILER_JAVA_URL, '_blank', 'noopener,noreferrer');
    }
    setCompilerNotice(
      copied
        ? '작성한 코드가 클립보드에 복사되었습니다. OneCompiler 창에 붙여넣기(Ctrl+V / Cmd+V)하여 실행하세요.'
        : 'OneCompiler Java 창을 열었습니다. 아래 에디터 코드를 복사해 실행해 보세요.',
    );
  };

  const handleApplySolution = () => {
    handleCodeChange(activeMission.solutionCode);
    setCheckReport(evaluateMissionCode(activeMission.solutionCode, activeMission.validationRules));
  };

  return (
    <div className="space-y-6">
      {missions.length > 1 && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="실습 미션 선택">
          {missions.map((mission, idx) => (
            <button
              key={mission.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                idx === activeIndex
                  ? 'bg-amber-600 text-white shadow-sm dark:bg-amber-500'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              미션 {idx + 1}. {mission.title}
            </button>
          ))}
        </div>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
              {activeMission.title}
            </h2>
          </div>
          {activeMission.difficulty && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              {activeMission.difficulty === 'basic'
                ? '기초'
                : activeMission.difficulty === 'intermediate'
                  ? '중급'
                  : '심화'}
            </span>
          )}
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <MathText text={activeMission.description} />
        </p>

        <div className="mt-4 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            단위 테스트 시나리오 &amp; 기대 출력 (Test Cases)
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {activeMission.testCases.map((tc) => (
              <article
                key={tc.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="font-semibold text-slate-900 dark:text-slate-100">{tc.name}</div>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{tc.scenario}</p>
                <div className="mt-2 space-y-1 font-mono text-[11px]">
                  <div className="text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">입력: </span>
                    {tc.input}
                  </div>
                  <div className="text-emerald-700 dark:text-emerald-400">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">기대 출력: </span>
                    {tc.expectedOutput}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <JavaCodeEditor
        value={code}
        onChange={handleCodeChange}
        onReset={handleReset}
        isSaved={isSaved}
        isModified={isModified}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRunTestCheck}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>코드 점검 (Test Check)</span>
          </button>

          <button
            type="button"
            onClick={handleOpenExternalCompiler}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>컴파일러에서 실제 실행</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowSolution((prev) => !prev)}
          aria-expanded={showSolution}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {showSolution ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              <span>모범 답안 숨기기</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>모범 답안 보기</span>
            </>
          )}
        </button>
      </div>

      {compilerNotice && (
        <div
          role="status"
          className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900 sm:text-sm dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200"
        >
          {compilerNotice}
        </div>
      )}

      <MissionFeedbackPanel
        mission={activeMission}
        checkReport={checkReport}
        showSolution={showSolution}
        onApplySolution={handleApplySolution}
      />
    </div>
  );
}
