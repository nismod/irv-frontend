import { formatParenthetical } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';

const sharePercentFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
  trimZeros: true,
  suffix: '%',
});

/** Both sides are finite, part is non-negative, and total is positive. */
function usableCountPair(
  part: number | null | undefined,
  total: number | null | undefined,
): { part: number; total: number } | null {
  if (
    part == null ||
    total == null ||
    !Number.isFinite(part) ||
    !Number.isFinite(total) ||
    total <= 0 ||
    part < 0
  ) {
    return null;
  }
  return { part, total };
}

/**
 * 0–100 share of a population. Null when either side is missing, the
 * population is not positive, or the count is larger than that population.
 */
export function shareWithinPopulationPercent(
  count: number | null | undefined,
  population: number | null | undefined,
): number | null {
  if (
    count != null &&
    population != null &&
    Number.isFinite(count) &&
    Number.isFinite(population) &&
    count > population
  ) {
    return null;
  }
  return shareOfTotalPercent(count, population);
}

/**
 * Subset share of a total as 0–100. Null when either side is missing or total
 * is non-positive.
 */
export function shareOfTotalPercent(
  part: number | null | undefined,
  total: number | null | undefined,
): number | null {
  const pair = usableCountPair(part, total);
  if (pair == null) {
    return null;
  }
  return (pair.part / pair.total) * 100;
}

/** Format a 0–100 share for StatCell meta (one decimal + %). */
export function formatShareOfTotalPercent(share: number): string {
  return sharePercentFormatter(share);
}

export type CompositionValueSuffixOptions = {
  /** Percentage bars already show the share; the parenthesis is the count. */
  isPercentage: boolean;
  /** 0–100 share of the place total. Used when the bar is an absolute count. */
  share: number | null;
  /** Absolute count. Used when the bar is already a percent. */
  absoluteCount: number | null;
  /**
   * Compact count spelling for percentage bars.
   * Required when `isPercentage`; ignored otherwise.
   */
  formatCount?: (n: number) => string;
};

/**
 * Muted parenthesis for a composition-chart value row.
 * Absolute bars: `(12.4%)`. Percentage bars: the compact count, `(1.24M)`.
 * Null when that side is missing — the place total is not repeated.
 */
export function compositionValueSuffix({
  isPercentage,
  share,
  absoluteCount,
  formatCount,
}: CompositionValueSuffixOptions): string | null {
  if (isPercentage) {
    if (absoluteCount == null || !Number.isFinite(absoluteCount) || formatCount == null) {
      return null;
    }
    return formatParenthetical(formatCount(absoluteCount));
  }

  if (share == null || !Number.isFinite(share)) {
    return null;
  }
  return formatParenthetical(formatShareOfTotalPercent(share));
}
