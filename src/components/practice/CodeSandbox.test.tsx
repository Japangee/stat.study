import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CodeSandbox } from '@/components/practice/CodeSandbox';
import { JavaCodeTab } from '@/components/wiki/JavaCodeTab';
import { ThemeProvider } from '@/context/ThemeContext';
import { filterTopics } from '@/data';

describe('Java Track 1 CodeSandbox & JavaCodeTab rendering', () => {
  it('renders JavaCodeTab and CodeSandbox cleanly for all Java topics', () => {
    const javaTopics = filterTopics({ subject: 'java' });
    expect(javaTopics.length).toBeGreaterThanOrEqual(10);

    for (const topic of javaTopics) {
      if (topic.java) {
        const codeHtml = renderToStaticMarkup(
          <ThemeProvider>
            <JavaCodeTab java={topic.java} />
          </ThemeProvider>,
        );
        expect(codeHtml).toContain('Java 17+ 핵심 코드 패턴');
        expect(codeHtml).toContain('실행 결과표');
      }

      if (topic.practiceMissions && topic.practiceMissions.length > 0) {
        const sandboxHtml = renderToStaticMarkup(
          <ThemeProvider>
            <CodeSandbox topicId={topic.id} missions={topic.practiceMissions} />
          </ThemeProvider>,
        );
        expect(sandboxHtml).toContain('코드 점검 (Test Check)');
        expect(sandboxHtml).toContain('컴파일러에서 실제 실행');
        expect(sandboxHtml).toContain('모범 답안 보기');
        expect(sandboxHtml).not.toContain('수식 렌더링 오류');
      }
    }
  });
});
