import { scaleBand, type ScaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';

/** Small gap between year bars — histogram-like continuous layout. */
export const DEFAULT_BAR_PADDING = 0.05;

export function resolveBandYears(fullRange: [number, number]) {
  const years: number[] = [];
  const start = Math.ceil(fullRange[0]);
  const end = Math.floor(fullRange[1]);

  for (let year = start; year <= end; year += 1) {
    years.push(year);
  }

  return years;
}

export function createBandScale(
  bandYears: number[],
  innerWidth: number,
  padding = DEFAULT_BAR_PADDING,
) {
  return scaleBand<string>().domain(bandYears.map(String)).range([0, innerWidth]).padding(padding);
}

export function bandRangeToPixels(range: [number, number], xBand: ScaleBand<string>) {
  const startX = xBand(String(range[0])) ?? 0;
  const endX = (xBand(String(range[1])) ?? 0) + xBand.bandwidth();

  return { startX, endX };
}

export function bandEdgeX(year: number, xBand: ScaleBand<string>, edge: 'start' | 'end') {
  const startX = xBand(String(year)) ?? 0;

  return edge === 'start' ? startX : startX + xBand.bandwidth();
}

export function yearAtPixel(pixelX: number, bandYears: number[], xBand: ScaleBand<string>) {
  for (const year of bandYears) {
    const startX = xBand(String(year)) ?? 0;
    const endX = startX + xBand.bandwidth();

    if (pixelX >= startX && pixelX <= endX) {
      return year;
    }
  }

  if (bandYears.length === 0) {
    return null;
  }

  return bandYears.reduce((best, year) => {
    const center = (xBand(String(year)) ?? 0) + xBand.bandwidth() / 2;
    const bestCenter = (xBand(String(best)) ?? 0) + xBand.bandwidth() / 2;

    return Math.abs(center - pixelX) < Math.abs(bestCenter - pixelX) ? year : best;
  });
}
