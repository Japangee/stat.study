import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MathBlock, MathText } from '@/components/common/MathBlock';

describe('MathBlock', () => {
  it('renders valid block and inline LaTeX using KaTeX', () => {
    const blockHtml = renderToStaticMarkup(
      <MathBlock latex="f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}" />,
    );
    expect(blockHtml).toContain('katex-display');
    expect(blockHtml).not.toContain('수식 렌더링 오류');

    const inlineHtml = renderToStaticMarkup(
      <MathBlock latex="\bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}" displayMode={false} />,
    );
    expect(inlineHtml).toContain('katex');
    expect(inlineHtml).not.toContain('katex-display');
  });

  it('renders fallback UI without throwing when LaTeX is invalid', () => {
    const invalidBlock = renderToStaticMarkup(
      <MathBlock latex="\frac{1}{" displayMode={true} />,
    );
    expect(invalidBlock).toContain('수식 렌더링 오류');
    expect(invalidBlock).toContain('\\frac{1}{');

    const invalidInline = renderToStaticMarkup(
      <MathBlock latex="\invalidcommand{" displayMode={false} />,
    );
    expect(invalidInline).toContain('\\invalidcommand{');
  });

  it('renders mixed prose and inline/block math via MathText', () => {
    const html = renderToStaticMarkup(
      <MathText text="표준정규분포 $Z \sim N(0, 1)$ 에서 **임계값**은 `norm.ppf(0.975)` 로 $z_{0.025} = 1.96$ 입니다." />,
    );
    expect(html).toContain('표준정규분포');
    expect(html).toContain('katex');
    expect(html).toContain('<strong');
    expect(html).toContain('<code');
  });
});
