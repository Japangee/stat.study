import type { CriticalValues, DistributionParams, TailType } from '@/utils/statsMath';
import {
  distributionPdf,
  getPlotDomain,
  isSymmetricDistribution,
} from '@/utils/statsMath';

export const SVG_WIDTH = 720;
export const SVG_HEIGHT = 320;
export const CHART_PAD = { top: 28, right: 26, bottom: 44, left: 48 };
export const PLOT_W = SVG_WIDTH - CHART_PAD.left - CHART_PAD.right;
export const PLOT_H = SVG_HEIGHT - CHART_PAD.top - CHART_PAD.bottom;

export interface DistributionChartGeometry {
  minX: number;
  maxX: number;
  ticks: number[];
  baselineY: number;
  linePath: string;
  fullFillPath: string;
  rejectionPaths: string[];
  pValuePaths: string[];
  statSvgX: number;
  statSvgY: number;
  toSvgX: (x: number) => number;
}

function buildAreaPath(
  points: { x: number; y: number }[],
  fromX: number,
  toX: number,
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
  baselineY: number,
): string {
  if (toX <= fromX) return '';
  const subset = points.filter((p) => p.x >= fromX && p.x <= toX);
  if (subset.length < 2) return '';

  const first = subset[0];
  const last = subset[subset.length - 1];
  if (!first || !last) return '';

  return [
    `M ${toSvgX(first.x).toFixed(2)} ${baselineY.toFixed(2)}`,
    ...subset.map((p) => `L ${toSvgX(p.x).toFixed(2)} ${toSvgY(p.y).toFixed(2)}`),
    `L ${toSvgX(last.x).toFixed(2)} ${baselineY.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function buildTicks(minX: number, maxX: number, count = 7): number[] {
  const step = (maxX - minX) / (count - 1);
  return Array.from({ length: count }, (_, idx) => minX + idx * step);
}

export function buildDistributionChartGeometry(
  params: DistributionParams,
  tail: TailType,
  critical: CriticalValues,
  testStat: number,
): DistributionChartGeometry {
  const { minX, maxX } = getPlotDomain(params, testStat);
  const numSamples = 320;
  const rawPoints: { x: number; y: number }[] = [];

  for (let i = 0; i <= numSamples; i += 1) {
    const ratio = i / numSamples;
    const x = minX + ratio * (maxX - minX);
    const safeX = !isSymmetricDistribution(params.type) && x <= 0 ? 1e-4 : x;
    const y = distributionPdf(safeX, params);
    rawPoints.push({ x, y: Number.isFinite(y) ? y : 0 });
  }

  // Clamp extreme vertical spikes near x=0 (e.g., chi2 df=1 or F df1=1)
  const interiorYs = rawPoints
    .slice(6)
    .map((p) => p.y)
    .filter((y) => Number.isFinite(y));
  const maxInterior = interiorYs.length > 0 ? Math.max(...interiorYs) : 0.4;
  const yCeiling = Math.max(maxInterior * 1.15, 0.15);

  const points = rawPoints.map((p) => ({
    x: p.x,
    y: Math.min(p.y, yCeiling),
  }));

  const toSvgX = (x: number) => CHART_PAD.left + ((x - minX) / (maxX - minX)) * PLOT_W;
  const toSvgY = (y: number) => CHART_PAD.top + PLOT_H - (y / yCeiling) * PLOT_H;
  const baselineY = CHART_PAD.top + PLOT_H;

  const linePath = points
    .map(
      (p, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${toSvgX(p.x).toFixed(2)} ${toSvgY(p.y).toFixed(2)}`,
    )
    .join(' ');

  const fullFillPath = buildAreaPath(points, minX, maxX, toSvgX, toSvgY, baselineY);

  const rejectionPaths: string[] = [];
  if (critical.lower !== null && critical.lower > minX) {
    rejectionPaths.push(
      buildAreaPath(points, minX, Math.min(critical.lower, maxX), toSvgX, toSvgY, baselineY),
    );
  }
  if (critical.upper !== null && critical.upper < maxX) {
    rejectionPaths.push(
      buildAreaPath(points, Math.max(critical.upper, minX), maxX, toSvgX, toSvgY, baselineY),
    );
  }

  const pValuePaths: string[] = [];
  if (tail === 'left') {
    pValuePaths.push(
      buildAreaPath(points, minX, Math.min(testStat, maxX), toSvgX, toSvgY, baselineY),
    );
  } else if (tail === 'right') {
    pValuePaths.push(
      buildAreaPath(points, Math.max(testStat, minX), maxX, toSvgX, toSvgY, baselineY),
    );
  } else if (isSymmetricDistribution(params.type)) {
    const absStat = Math.abs(testStat);
    pValuePaths.push(
      buildAreaPath(points, minX, Math.min(-absStat, maxX), toSvgX, toSvgY, baselineY),
    );
    pValuePaths.push(
      buildAreaPath(points, Math.max(absStat, minX), maxX, toSvgX, toSvgY, baselineY),
    );
  } else {
    const clamped = Math.max(minX, Math.min(testStat, maxX));
    if (clamped - minX < maxX - clamped) {
      pValuePaths.push(buildAreaPath(points, minX, clamped, toSvgX, toSvgY, baselineY));
    } else {
      pValuePaths.push(buildAreaPath(points, clamped, maxX, toSvgX, toSvgY, baselineY));
    }
  }

  const clampedStat = Math.max(minX, Math.min(testStat, maxX));
  const statY = Math.min(
    distributionPdf(
      !isSymmetricDistribution(params.type) && clampedStat <= 0 ? 1e-4 : clampedStat,
      params,
    ),
    yCeiling,
  );

  return {
    minX,
    maxX,
    ticks: buildTicks(minX, maxX, 7),
    baselineY,
    linePath,
    fullFillPath,
    rejectionPaths: rejectionPaths.filter(Boolean),
    pValuePaths: pValuePaths.filter(Boolean),
    statSvgX: toSvgX(clampedStat),
    statSvgY: toSvgY(Number.isFinite(statY) ? statY : 0),
    toSvgX,
  };
}
