import type { BarReferenceLine } from '@/lib/playfair/charts/shared/interaction/chartTypes';

/**
 * Value axis for a 0–100 ranked-bar share scale.
 * Callers pass values already on that scale — this does not clamp.
 */
export const RANKED_BAR_PERCENT_DOMAIN: [number, number] = [0, 100];

const RANKED_BAR_PERCENT_TICKS = [0, 25, 50, 75, 100] as const;

/**
 * Quartile guides for a 0–100 ranked-bar scale.
 * Labels are whole percents (`25%`), not `25.0%` — tick marks, not measured values.
 * A line at 0 replaces the extra numeric baseline tick with `0%`.
 */
export function rankedBarPercentReferenceLines(): BarReferenceLine[] {
  return RANKED_BAR_PERCENT_TICKS.map((value) => ({
    value,
    label: `${value}%`,
  }));
}

const RANKED_BAR_PERCENT_AXIS = {
  xDomain: RANKED_BAR_PERCENT_DOMAIN,
  referenceLines: rankedBarPercentReferenceLines(),
} as const;

const RANKED_BAR_MAGNITUDE_AXIS = {} as const;

/**
 * Atomic value-axis props for ranked bars.
 * When `enabled`, fixed 0–100 domain + quartile guides; otherwise empty so the
 * chart auto-scales magnitude values. Prefer spreading this over setting
 * `xDomain` / `referenceLines` separately (avoids percent domain without guides).
 */
export function rankedBarPercentAxis(enabled: boolean): {
  xDomain?: [number, number];
  referenceLines?: BarReferenceLine[];
} {
  return enabled ? RANKED_BAR_PERCENT_AXIS : RANKED_BAR_MAGNITUDE_AXIS;
}
