import { useRef, type KeyboardEvent, type UIEvent } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { RotateCcw, Save, Terminal } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { ensureJavaPrismLanguage } from '@/utils/prismJava';

interface JavaCodeEditorProps {
  value: string;
  onChange: (nextCode: string) => void;
  onReset: () => void;
  isSaved: boolean;
  isModified: boolean;
  title?: string;
}

export function JavaCodeEditor({
  value,
  onChange,
  onReset,
  isSaved,
  isModified,
  title = 'Main.java',
}: JavaCodeEditorProps) {
  const { theme } = useTheme();
  const highlightRef = useRef<HTMLPreElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  ensureJavaPrismLanguage();

  const prismTheme = theme === 'dark' ? themes.oneDark : themes.oneLight;
  const lineCount = Math.max(1, value.split('\n').length);

  const handleScroll = (event: UIEvent<HTMLTextAreaElement>) => {
    if (!highlightRef.current) return;
    highlightRef.current.scrollTop = event.currentTarget.scrollTop;
    highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Tab') return;
    event.preventDefault();

    const target = event.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const nextValue = `${value.slice(0, start)}    ${value.slice(end)}`;
    onChange(nextValue);

    window.requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = start + 4;
        textareaRef.current.selectionEnd = start + 4;
      }
    });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
            {title}
          </span>
          <span className="rounded bg-amber-100/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            Java 17+
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isSaved && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              <Save className="h-3 w-3" aria-hidden="true" />
              <span>로컬 임시 저장됨</span>
            </span>
          )}
          <button
            type="button"
            onClick={onReset}
            disabled={!isModified}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>초기화</span>
          </button>
        </div>
      </div>

      <div className="relative flex bg-white dark:bg-slate-950">
        <div
          aria-hidden="true"
          className="hidden select-none border-r border-slate-200 bg-slate-50/70 px-2.5 py-4 text-right font-mono text-[13px] leading-[1.6] text-slate-400 sm:block dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-600"
        >
          {Array.from({ length: lineCount }, (_, index) => (
            <div key={index}>{index + 1}</div>
          ))}
        </div>

        <div className="relative min-h-[340px] flex-1 overflow-hidden">
          <Highlight theme={prismTheme} code={value.endsWith('\n') ? `${value} ` : value} language="java">
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre
                ref={highlightRef}
                aria-hidden="true"
                className={`${className} pointer-events-none absolute inset-0 overflow-auto whitespace-pre p-4 font-mono text-[13px] leading-[1.6]`}
                style={{ ...style, margin: 0, backgroundColor: 'transparent' }}
              >
                {tokens.map((line, lineIndex) => (
                  <div key={lineIndex} {...getLineProps({ line })}>
                    {line.map((token, tokenIndex) => (
                      <span key={tokenIndex} {...getTokenProps({ token })} />
                    ))}
                  </div>
                ))}
              </pre>
            )}
          </Highlight>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label="Java 코드 편집기"
            className="relative z-10 h-full min-h-[340px] w-full resize-y whitespace-pre bg-transparent p-4 font-mono text-[13px] leading-[1.6] text-transparent caret-slate-900 focus:outline-none dark:caret-slate-100"
          />
        </div>
      </div>
    </div>
  );
}
