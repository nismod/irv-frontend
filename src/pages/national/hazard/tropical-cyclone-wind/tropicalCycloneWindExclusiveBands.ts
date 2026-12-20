import type {
  WindBand,
  WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';

/** Nested thresholds in ladder order — same as API `WIND_THRESHOLDS`. */
export const WIND_THRESHOLD_LADDER = [
  'tropical_storm_plus',
  'cat1plus',
  'cat2plus',
  'cat3plus',
  'cat4plus',
  'cat5plus',
] as const satisfies readonly WindThreshold[];

/** Exclusive bands in the same order as `WIND_THRESHOLD_LADDER`. */
export const WIND_BAND_LADDER = [
  'tropical_storm',
  'cat1',
  'cat2',
  'cat3',
  'cat4',
  'cat5',
] as const satisfies readonly WindBand[];

/**
 * Exclusive bands that compose a cumulative threshold (same ladder index).
 * `cat3plus` → cat3…cat5; `cat5plus` → cat5 only.
 */
export function windBandsForThreshold(threshold: WindThreshold): readonly WindBand[] {
  const index = WIND_THRESHOLD_LADDER.indexOf(threshold);
  if (index < 0) {
    return WIND_BAND_LADDER;
  }
  return WIND_BAND_LADDER.slice(index);
}

/**
 * Exclusive storm-category values from nested `*plus` thresholds.
 * Mirrors API `exclusive_wind_bands`: TS+ − cat1+, …; cat5 copies cat5plus.
 * Missing operand → null; negative diffs clamp at 0.
 */
export function exclusiveWindBandsFromThresholds(
  byThreshold: Readonly<Partial<Record<WindThreshold, number | null>>>,
): Record<WindBand, number | null> {
  const nested = WIND_THRESHOLD_LADDER.map((threshold) => byThreshold[threshold] ?? null);
  const head = WIND_BAND_LADDER.slice(0, -1);
  const cat5 = WIND_BAND_LADDER[WIND_BAND_LADDER.length - 1];
  const out = {} as Record<WindBand, number | null>;

  for (let i = 0; i < head.length; i += 1) {
    const band = head[i];
    const lower = nested[i];
    const higher = nested[i + 1];
    if (lower == null || higher == null || !Number.isFinite(lower) || !Number.isFinite(higher)) {
      out[band] = null;
    } else {
      out[band] = Math.max(0, lower - higher);
    }
  }

  const top = nested[nested.length - 1];
  out[cat5] = top == null || !Number.isFinite(top) ? null : top;

  return out;
}
