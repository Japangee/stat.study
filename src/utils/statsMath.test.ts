import { describe, expect, it } from 'vitest';
import {
  chiSquareCdf,
  chiSquareInvCdf,
  chiSquarePdf,
  computePValue,
  fCdf,
  fInvCdf,
  fPdf,
  getCriticalValues,
  normalCdf,
  normalInvCdf,
  normalPdf,
  tCdf,
  tInvCdf,
  tPdf,
} from '@/utils/statsMath';

describe('statsMath distribution accuracy', () => {
  it('computes standard normal PDF, CDF, and inverse CDF against scipy reference values', () => {
    expect(normalPdf(0)).toBeCloseTo(0.39894228, 6);
    expect(normalPdf(1.96)).toBeCloseTo(0.05844094, 6);

    expect(normalCdf(0)).toBeCloseTo(0.5, 6);
    expect(normalCdf(1.959964)).toBeCloseTo(0.975, 5);
    expect(normalCdf(-1.644854)).toBeCloseTo(0.05, 5);

    expect(normalInvCdf(0.975)).toBeCloseTo(1.959964, 5);
    expect(normalInvCdf(0.95)).toBeCloseTo(1.644854, 5);
    expect(normalInvCdf(0.005)).toBeCloseTo(-2.575829, 5);
  });

  it('computes Student t PDF, CDF, and inverse CDF accurately across degrees of freedom', () => {
    expect(tPdf(0, 10)).toBeCloseTo(0.38910838, 6);
    expect(tCdf(0, 10)).toBeCloseTo(0.5, 6);
    expect(tCdf(2.228139, 10)).toBeCloseTo(0.975, 5);
    expect(tCdf(-2.228139, 10)).toBeCloseTo(0.025, 5);

    expect(tInvCdf(0.975, 10)).toBeCloseTo(2.228139, 4);
    expect(tInvCdf(0.975, 1)).toBeCloseTo(12.706205, 4);
    expect(tInvCdf(0.975, 30)).toBeCloseTo(2.042272, 4);
  });

  it('computes Chi-Square PDF, CDF, and inverse CDF accurately', () => {
    expect(chiSquarePdf(2, 2)).toBeCloseTo(0.5 * Math.exp(-1), 6);
    expect(chiSquarePdf(-1, 5)).toBe(0);
    expect(chiSquareCdf(0, 5)).toBe(0);

    // Reference: chi2.ppf(0.95, df=1)=3.841459, df=5=11.070498, df=10=18.307038
    expect(chiSquareCdf(3.841459, 1)).toBeCloseTo(0.95, 5);
    expect(chiSquareCdf(11.070498, 5)).toBeCloseTo(0.95, 5);
    expect(chiSquareInvCdf(0.95, 1)).toBeCloseTo(3.841459, 4);
    expect(chiSquareInvCdf(0.95, 5)).toBeCloseTo(11.070498, 4);
    expect(chiSquareInvCdf(0.95, 10)).toBeCloseTo(18.307038, 4);
  });

  it('computes F-distribution PDF, CDF, and inverse CDF accurately', () => {
    expect(fPdf(-0.5, 3, 20)).toBe(0);
    expect(fCdf(0, 3, 20)).toBe(0);

    // Reference: f.ppf(0.95, 3, 20) = 3.098391, f.ppf(0.95, 5, 10) = 3.325835
    expect(fCdf(3.098391, 3, 20)).toBeCloseTo(0.95, 5);
    expect(fInvCdf(0.95, 3, 20)).toBeCloseTo(3.098391, 4);
    expect(fInvCdf(0.95, 5, 10)).toBeCloseTo(3.325835, 4);
    expect(fPdf(1, 5, 10)).toBeCloseTo(0.49547978, 6);
  });

  it('computes critical values and p-values consistently for two-sided, left, and right tests', () => {
    const zParams = { type: 'normal' as const, df1: 10, df2: 10 };
    const critTwo = getCriticalValues(0.05, 'two-sided', zParams);
    expect(critTwo.lower).toBeCloseTo(-1.959964, 4);
    expect(critTwo.upper).toBeCloseTo(1.959964, 4);

    expect(computePValue(1.959964, 'two-sided', zParams)).toBeCloseTo(0.05, 4);
    expect(computePValue(1.644854, 'right', zParams)).toBeCloseTo(0.05, 4);
    expect(computePValue(-1.644854, 'left', zParams)).toBeCloseTo(0.05, 4);

    const fParams = { type: 'f' as const, df1: 3, df2: 20 };
    const critRightF = getCriticalValues(0.05, 'right', fParams);
    expect(critRightF.lower).toBeNull();
    expect(critRightF.upper).toBeCloseTo(3.098391, 4);
    expect(computePValue(3.098391, 'right', fParams)).toBeCloseTo(0.05, 4);
  });
});
