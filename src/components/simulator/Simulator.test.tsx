import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DistributionChart } from '@/components/simulator/DistributionChart';
import { TestFlowchart } from '@/components/simulator/TestFlowchart';
import { getCriticalValues } from '@/utils/statsMath';

describe('simulator components', () => {
  it('renders SVG distribution chart for all 4 distributions without NaN coordinates', () => {
    const cases = [
      { type: 'normal' as const, df1: 10, df2: 10, tail: 'two-sided' as const, stat: 2.0 },
      { type: 't' as const, df1: 5, df2: 10, tail: 'left' as const, stat: -1.8 },
      { type: 'chisq' as const, df1: 1, df2: 10, tail: 'right' as const, stat: 4.5 },
      { type: 'f' as const, df1: 3, df2: 20, tail: 'right' as const, stat: 3.4 },
    ];

    for (const c of cases) {
      const params = { type: c.type, df1: c.df1, df2: c.df2 };
      const critical = getCriticalValues(0.05, c.tail, params);
      const html = renderToStaticMarkup(
        <DistributionChart
          params={params}
          tail={c.tail}
          critical={critical}
          testStat={c.stat}
        />,
      );
      expect(html).toContain('<svg');
      expect(html).toContain('<path');
      expect(html).not.toContain('NaN');
    }
  });

  it('renders the initial question node of TestFlowchart', () => {
    const html = renderToStaticMarkup(<TestFlowchart />);
    expect(html).toContain('Step 1');
    expect(html).toContain('연속형');
    expect(html).toContain('범주형');
  });
});
