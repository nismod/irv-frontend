/** Legend and scale endpoint label formatting. */

import { formatCompact } from '../engine/compact';
import type { NumberFormatter } from '../spec/numberFormatSpec';
import { formatLowerBound, formatUpperBound } from './boundNotation';

/** Domain endpoint being labeled. */
export type ScaleBoundSide = 'min' | 'max';

/** Inclusive-clamp flags — when true, prefixes ≤ / ≥ on the formatted value. */
export type ScaleBoundLabels = {
  minInclusive?: boolean;
  maxInclusive?: boolean;
};

/**
 * Legend endpoint label for one domain side.
 * Inclusive prefixes (≤, ≥) indicate clamp saturation at fixed endpoints.
 */
export function formatScaleBound(
  value: number,
  side: ScaleBoundSide,
  labels: ScaleBoundLabels,
  formatValue: NumberFormatter = formatCompact,
): string {
  const inclusive = side === 'min' ? Boolean(labels.minInclusive) : Boolean(labels.maxInclusive);

  if (side === 'min') {
    return formatLowerBound(value, formatValue, inclusive);
  }

  return formatUpperBound(value, formatValue, inclusive);
}

/** Formats both domain endpoints with the same label policy. */
export function formatLegendDomainBounds(
  domain: [number, number],
  labels: ScaleBoundLabels,
  formatValue: NumberFormatter = formatCompact,
): { minLabel: string; maxLabel: string } {
  return {
    minLabel: formatScaleBound(domain[0], 'min', labels, formatValue),
    maxLabel: formatScaleBound(domain[1], 'max', labels, formatValue),
  };
}
