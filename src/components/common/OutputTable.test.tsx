import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { OutputTable } from '@/components/common/OutputTable';
import { correlationRegressionTopic } from '@/data/topics/correlationRegression';

describe('OutputTable', () => {
  it('renders columns, rows, and interpretation points for OLS result table', () => {
    const example = correlationRegressionTopic.python?.resultTables[0];
    expect(example).toBeDefined();
    if (!example) return;

    const html = renderToStaticMarkup(<OutputTable example={example} />);

    expect(html).toContain(example.title);
    expect(html).toContain('ad_spend');
    expect(html).toContain('1.825');
    expect(html).toContain('결과표 해석 포인트');
    expect(html).toContain('Adj. R-squared');
    expect(html).toContain('원본 콘솔 출력 보기');
  });
});
