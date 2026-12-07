/** Shared comparison glyphs for legend bounds and interval labels. */

import type { NumberFormatter } from '../spec/numberFormatSpec';

/** Single source of truth — change glyphs here to switch notation globally. */
export const BOUND_NOTATION = {
  lessThan: '<',
  lessThanOrEqual: '≤',
  greaterThanOrEqual: '≥',
  intervalSeparator: ' – ',
  prefixSeparator: ' ',
} as const;

export type IntervalEndpoint = 'unbounded' | 'open' | 'closed';

export type IntervalBound =
  { kind: 'unbounded' } | { kind: 'bounded'; value: number; endpoint: IntervalEndpoint };

function formatBoundedValue(
  value: number,
  endpoint: IntervalEndpoint,
  formatValue: NumberFormatter,
): string {
  const formatted = formatValue(value);

  if (endpoint === 'open') {
    return `${BOUND_NOTATION.lessThan}${BOUND_NOTATION.prefixSeparator}${formatted}`;
  }

  if (endpoint === 'closed') {
    return `${BOUND_NOTATION.lessThanOrEqual}${BOUND_NOTATION.prefixSeparator}${formatted}`;
  }

  return formatted;
}

/** Lower domain endpoint with optional inclusive saturation prefix. */
export function formatLowerBound(
  value: number,
  formatValue: NumberFormatter,
  inclusive: boolean,
): string {
  if (!inclusive) {
    return formatValue(value);
  }

  return `${BOUND_NOTATION.lessThanOrEqual}${BOUND_NOTATION.prefixSeparator}${formatValue(value)}`;
}

/** Upper domain endpoint with optional inclusive saturation prefix. */
export function formatUpperBound(
  value: number,
  formatValue: NumberFormatter,
  inclusive: boolean,
): string {
  if (!inclusive) {
    return formatValue(value);
  }

  return `${BOUND_NOTATION.greaterThanOrEqual}${BOUND_NOTATION.prefixSeparator}${formatValue(value)}`;
}

/** Joins two formatted endpoint strings into an interval label. */
export function joinInterval(lower: string, upper: string): string {
  return `${lower}${BOUND_NOTATION.intervalSeparator}${upper}`;
}

/** Formats one threshold bin interval from lower/upper bound specs. */
export function formatIntervalBoundPair(
  lower: IntervalBound,
  upper: IntervalBound,
  formatValue: NumberFormatter,
): string {
  if (lower.kind === 'unbounded' && upper.kind === 'bounded') {
    return formatBoundedValue(upper.value, 'open', formatValue);
  }

  if (lower.kind === 'bounded' && upper.kind === 'unbounded') {
    return `${BOUND_NOTATION.greaterThanOrEqual}${BOUND_NOTATION.prefixSeparator}${formatValue(lower.value)}`;
  }

  if (lower.kind === 'bounded' && upper.kind === 'bounded') {
    return joinInterval(formatValue(lower.value), formatValue(upper.value));
  }

  return '';
}
