/**
 * Statistical distribution math utilities (PDF, CDF, inverse CDF, critical values, p-value).
 *
 * Numerical approximation methods & accuracy bounds:
 * - logGamma: Lanczos approximation (g = 7, n = 9), relative error < 1e-12 for z > 0.
 * - Normal CDF / Chi-Square CDF: Regularized incomplete gamma via power series (x < s + 1)
 *   and Lentz's modified continued fraction (x >= s + 1), max absolute error < 1e-8.
 * - Student's t CDF / F CDF: Regularized incomplete beta via Lentz's modified continued fraction
 *   with symmetry transform, max absolute error < 1e-8.
 * - Inverse CDF (quantiles): Bracketed bisection over monotonic CDF, tolerance < 1e-7.
 */

export type DistributionType = 'normal' | 't' | 'chisq' | 'f';
export type TailType = 'two-sided' | 'left' | 'right';

export interface DistributionParams {
  type: DistributionType;
  df1: number;
  df2: number;
}

export interface CriticalValues {
  lower: number | null;
  upper: number | null;
}

const SQRT_2PI = Math.sqrt(2 * Math.PI);
const LANCZOS_G = 7;
const LANCZOS_COEFFS = [
  0.99999999999980993,
  676.5203681218851,
  -1259.1392167224028,
  771.32342877765313,
  -176.61502916214059,
  12.507343278686905,
  -0.13857109526572012,
  9.9843695780195716e-6,
  1.5056327351493116e-7,
];

export function logGamma(z: number): number {
  if (z <= 0 || !Number.isFinite(z)) {
    return Number.NaN;
  }

  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }

  const shifted = z - 1;
  let sum = LANCZOS_COEFFS[0] ?? 1;
  for (let i = 1; i < LANCZOS_COEFFS.length; i += 1) {
    sum += (LANCZOS_COEFFS[i] ?? 0) / (shifted + i);
  }
  const t = shifted + LANCZOS_G + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (shifted + 0.5) * Math.log(t) - t + Math.log(sum);
}

function logBeta(a: number, b: number): number {
  return logGamma(a) + logGamma(b) - logGamma(a + b);
}

function lowerRegularizedGamma(s: number, x: number): number {
  if (x <= 0) return 0;
  if (!Number.isFinite(x)) return 1;

  const eps = 1e-12;
  const maxIter = 500;
  const gln = logGamma(s);

  if (x < s + 1) {
    let ap = s;
    let term = 1 / s;
    let sum = term;
    for (let n = 1; n <= maxIter; n += 1) {
      ap += 1;
      term *= x / ap;
      sum += term;
      if (Math.abs(term) < Math.abs(sum) * eps) {
        break;
      }
    }
    const result = sum * Math.exp(-x + s * Math.log(x) - gln);
    return Math.min(1, Math.max(0, result));
  }

  // Lentz's modified continued fraction for upper regularized gamma Q(s, x)
  const tiny = 1e-30;
  let b = x + 1 - s;
  let c = 1 / tiny;
  let d = 1 / b;
  let h = d;

  for (let i = 1; i <= maxIter; i += 1) {
    const an = -i * (i - s);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < tiny) d = tiny;
    c = b + an / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const delta = d * c;
    h *= delta;
    if (Math.abs(delta - 1) < eps) {
      break;
    }
  }

  const q = Math.exp(-x + s * Math.log(x) - gln) * h;
  return Math.min(1, Math.max(0, 1 - q));
}

function betaContinuedFraction(x: number, a: number, b: number): number {
  const maxIter = 300;
  const eps = 1e-12;
  const tiny = 1e-30;

  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;

  for (let m = 1; m <= maxIter; m += 1) {
    const m2 = 2 * m;

    // Even step
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    h *= d * c;

    // Odd step
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const delta = d * c;
    h *= delta;

    if (Math.abs(delta - 1) < eps) {
      break;
    }
  }

  return h;
}

function regularizedIncompleteBeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  const bt = Math.exp(a * Math.log(x) + b * Math.log(1 - x) - logBeta(a, b));
  if (x < (a + 1) / (a + b + 2)) {
    return Math.min(1, Math.max(0, (bt * betaContinuedFraction(x, a, b)) / a));
  }
  return Math.min(1, Math.max(0, 1 - (bt * betaContinuedFraction(1 - x, b, a)) / b));
}

export function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / SQRT_2PI;
}

export function normalCdf(z: number): number {
  if (!Number.isFinite(z)) return z > 0 ? 1 : 0;
  if (z === 0) return 0.5;
  const erfAbs = lowerRegularizedGamma(0.5, (z * z) / 2);
  const erfSigned = z >= 0 ? erfAbs : -erfAbs;
  return 0.5 * (1 + erfSigned);
}

export function tPdf(x: number, df: number): number {
  if (df <= 0) return Number.NaN;
  const logCoeff =
    logGamma((df + 1) / 2) - 0.5 * Math.log(df * Math.PI) - logGamma(df / 2);
  return Math.exp(logCoeff - ((df + 1) / 2) * Math.log(1 + (x * x) / df));
}

export function tCdf(x: number, df: number): number {
  if (df <= 0) return Number.NaN;
  if (!Number.isFinite(x)) return x > 0 ? 1 : 0;
  if (x === 0) return 0.5;
  const xb = df / (df + x * x);
  const ib = regularizedIncompleteBeta(xb, df / 2, 0.5);
  return x > 0 ? 1 - 0.5 * ib : 0.5 * ib;
}

export function chiSquarePdf(x: number, df: number): number {
  if (df <= 0) return Number.NaN;
  if (x < 0) return 0;
  if (x === 0) {
    if (df < 2) return Number.POSITIVE_INFINITY;
    if (df === 2) return 0.5;
    return 0;
  }
  const halfDf = df / 2;
  const logVal =
    (halfDf - 1) * Math.log(x) - x / 2 - halfDf * Math.LN2 - logGamma(halfDf);
  return Math.exp(logVal);
}

export function chiSquareCdf(x: number, df: number): number {
  if (df <= 0) return Number.NaN;
  if (x <= 0) return 0;
  return lowerRegularizedGamma(df / 2, x / 2);
}

export function fPdf(x: number, df1: number, df2: number): number {
  if (df1 <= 0 || df2 <= 0) return Number.NaN;
  if (x < 0) return 0;
  if (x === 0) {
    if (df1 < 2) return Number.POSITIVE_INFINITY;
    if (df1 === 2) return 1;
    return 0;
  }
  const a = df1 / 2;
  const b = df2 / 2;
  const logVal =
    a * Math.log(df1) +
    b * Math.log(df2) +
    (a - 1) * Math.log(x) -
    (a + b) * Math.log(df1 * x + df2) -
    logBeta(a, b);
  return Math.exp(logVal);
}

export function fCdf(x: number, df1: number, df2: number): number {
  if (df1 <= 0 || df2 <= 0) return Number.NaN;
  if (x <= 0) return 0;
  const u = (df1 * x) / (df1 * x + df2);
  return regularizedIncompleteBeta(u, df1 / 2, df2 / 2);
}

function invertMonotonicCdf(
  cdfFn: (x: number) => number,
  p: number,
  initialLow: number,
  initialHigh: number,
  nonNegative: boolean,
): number {
  if (p <= 0) return nonNegative ? 0 : Number.NEGATIVE_INFINITY;
  if (p >= 1) return Number.POSITIVE_INFINITY;

  let low = initialLow;
  let high = initialHigh;

  while (!nonNegative && cdfFn(low) > p) {
    low *= 2;
    if (low < -1e6) break;
  }
  while (cdfFn(high) < p) {
    high *= 2;
    if (high > 1e6) break;
  }

  for (let i = 0; i < 80; i += 1) {
    const mid = 0.5 * (low + high);
    const val = cdfFn(mid);
    if (Math.abs(high - low) < 1e-8) {
      return mid;
    }
    if (val < p) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return 0.5 * (low + high);
}

export function normalInvCdf(p: number): number {
  return invertMonotonicCdf(normalCdf, p, -8, 8, false);
}

export function tInvCdf(p: number, df: number): number {
  return invertMonotonicCdf((x) => tCdf(x, df), p, -10, 10, false);
}

export function chiSquareInvCdf(p: number, df: number): number {
  return invertMonotonicCdf((x) => chiSquareCdf(x, df), p, 0, Math.max(10, df + 8 * Math.sqrt(df)), true);
}

export function fInvCdf(p: number, df1: number, df2: number): number {
  return invertMonotonicCdf((x) => fCdf(x, df1, df2), p, 0, 10, true);
}

export function isSymmetricDistribution(type: DistributionType): boolean {
  return type === 'normal' || type === 't';
}

export function distributionPdf(x: number, params: DistributionParams): number {
  switch (params.type) {
    case 'normal':
      return normalPdf(x);
    case 't':
      return tPdf(x, params.df1);
    case 'chisq':
      return chiSquarePdf(x, params.df1);
    case 'f':
      return fPdf(x, params.df1, params.df2);
  }
}

export function distributionCdf(x: number, params: DistributionParams): number {
  switch (params.type) {
    case 'normal':
      return normalCdf(x);
    case 't':
      return tCdf(x, params.df1);
    case 'chisq':
      return chiSquareCdf(x, params.df1);
    case 'f':
      return fCdf(x, params.df1, params.df2);
  }
}

export function distributionInvCdf(p: number, params: DistributionParams): number {
  switch (params.type) {
    case 'normal':
      return normalInvCdf(p);
    case 't':
      return tInvCdf(p, params.df1);
    case 'chisq':
      return chiSquareInvCdf(p, params.df1);
    case 'f':
      return fInvCdf(p, params.df1, params.df2);
  }
}

export function getCriticalValues(
  alpha: number,
  tail: TailType,
  params: DistributionParams,
): CriticalValues {
  const safeAlpha = Math.min(0.5, Math.max(0.0001, alpha));
  if (tail === 'left') {
    return { lower: distributionInvCdf(safeAlpha, params), upper: null };
  }
  if (tail === 'right') {
    return { lower: null, upper: distributionInvCdf(1 - safeAlpha, params) };
  }
  return {
    lower: distributionInvCdf(safeAlpha / 2, params),
    upper: distributionInvCdf(1 - safeAlpha / 2, params),
  };
}

export function computePValue(
  stat: number,
  tail: TailType,
  params: DistributionParams,
): number {
  const cdfVal = distributionCdf(stat, params);
  if (tail === 'left') {
    return Math.min(1, Math.max(0, cdfVal));
  }
  if (tail === 'right') {
    return Math.min(1, Math.max(0, 1 - cdfVal));
  }
  if (isSymmetricDistribution(params.type)) {
    const absCdf = distributionCdf(Math.abs(stat), params);
    return Math.min(1, Math.max(0, 2 * (1 - absCdf)));
  }
  // Equal-tail two-sided p-value for asymmetric distributions (χ², F)
  return Math.min(1, Math.max(0, 2 * Math.min(cdfVal, 1 - cdfVal)));
}

export function getPlotDomain(
  params: DistributionParams,
  testStat: number,
): { minX: number; maxX: number } {
  if (isSymmetricDistribution(params.type)) {
    const baseBound = params.type === 't' && params.df1 <= 4 ? 5.5 : 4.2;
    const bound = Math.min(12, Math.max(baseBound, Math.abs(testStat) + 0.8));
    return { minX: -bound, maxX: bound };
  }

  const upperQuantile = distributionInvCdf(0.995, params);
  const clampedUpper = Number.isFinite(upperQuantile) ? Math.min(upperQuantile * 1.15, 60) : 15;
  const maxX = Math.max(clampedUpper, Math.max(0, testStat) + 1, 5);
  return { minX: 0, maxX: Math.min(maxX, 70) };
}
