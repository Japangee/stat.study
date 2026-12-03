import { Fragment, useMemo } from 'react';
import katex from 'katex';
import { AlertTriangle } from 'lucide-react';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  label?: string;
  className?: string;
}

interface KaTeXResult {
  ok: true;
  html: string;
}

interface KaTeXError {
  ok: false;
  errorMessage: string;
}

function renderKaTeX(latex: string, displayMode: boolean): KaTeXResult | KaTeXError {
  const trimmed = latex.trim();
  if (!trimmed) {
    return { ok: false, errorMessage: '빈 수식입니다.' };
  }

  try {
    const html = katex.renderToString(trimmed, {
      displayMode,
      throwOnError: true,
      strict: false,
      output: 'htmlAndMathml',
    });
    return { ok: true, html };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : '수식을 렌더링할 수 없습니다.';
    return { ok: false, errorMessage };
  }
}

export function MathBlock({
  latex,
  displayMode = true,
  label,
  className = '',
}: MathBlockProps) {
  const rendered = useMemo(() => renderKaTeX(latex, displayMode), [latex, displayMode]);

  if (!rendered.ok) {
    if (!displayMode) {
      return (
        <code
          title={rendered.errorMessage}
          className={`inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-mono text-xs text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200 ${className}`}
        >
          <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{latex}</span>
        </code>
      );
    }

    return (
      <div
        role="alert"
        className={`rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200 ${className}`}
      >
        <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>수식 렌더링 오류 (원본 LaTeX 표시)</span>
        </div>
        <pre className="overflow-x-auto font-mono text-xs">{latex}</pre>
      </div>
    );
  }

  if (!displayMode) {
    return (
      <span
        className={`inline-block align-middle ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    );
  }

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70 ${className}`}
    >
      {label && (
        <div className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </div>
      )}
      <div
        className="overflow-x-auto text-slate-900 dark:text-slate-100"
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    </div>
  );
}

const BLOCK_OR_CODE_REGEX = /(\$\$[\s\S]+?\$\$|`[^`\n]+?`)/g;
const BOLD_REGEX = /(\*\*[^*\n]+?\*\*)/g;
const INLINE_MATH_REGEX = /(\$[^$\n]+?\$)/g;

function renderInlineMath(segment: string, keyPrefix: string) {
  const parts = segment.split(INLINE_MATH_REGEX);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-m-${idx}`;
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return (
        <MathBlock
          key={key}
          latex={part.slice(1, -1)}
          displayMode={false}
          className="mx-0.5"
        />
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

function renderBoldAndMath(segment: string, keyPrefix: string) {
  const parts = segment.split(BOLD_REGEX);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-b-${idx}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-slate-900 dark:text-slate-100">
          {renderInlineMath(part.slice(2, -2), key)}
        </strong>
      );
    }
    return <Fragment key={key}>{renderInlineMath(part, key)}</Fragment>;
  });
}

export function MathText({ text, className = '' }: { text: string; className?: string }) {
  const parts = useMemo(() => text.split(BLOCK_OR_CODE_REGEX), [text]);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
          return (
            <MathBlock
              key={index}
              latex={part.slice(2, -2)}
              displayMode={true}
              className="my-2"
            />
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={index}
              className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={index}>{renderBoldAndMath(part, String(index))}</Fragment>;
      })}
    </span>
  );
}
