import {
  COMPACT_BAR_END_OPTIONS,
  formatCompact,
  formatDecimal,
  formatSignedCompact,
} from '@/lib/playfair/format/engine/compact';
import { formatInteger } from '@/lib/playfair/format/engine/localeFormat';

/** Full-precision integer label for tooltip readouts — pair with compact chart axis formatters. */
export function defaultTableBarValueFormatter(value: number) {
  return formatInteger(value);
}

/**
 * Compact bar-end label (2 decimals, no trim).
 * Pair with `defaultTableBarValueFormatter` on tooltips.
 */
export function defaultBarValueFormatter(value: number) {
  return formatCompact(value, COMPACT_BAR_END_OPTIONS);
}

/** Full-precision signed label for diverging tooltip readouts. */
export function defaultTableSignedBarValueFormatter(value: number) {
  if (value === 0) {
    return '0';
  }

  return value > 0 ? `+${formatInteger(value)}` : formatInteger(value);
}

/**
 * Signed compact bar-end label (2 decimals, no trim).
 * Pair with `defaultTableSignedBarValueFormatter` on tooltips.
 */
export function defaultSignedBarValueFormatter(value: number) {
  return formatSignedCompact(value, COMPACT_BAR_END_OPTIONS);
}

/** Percent label with fixed decimal places. Expects 0–100, not 0–1. */
export function defaultPercentFormatter(value: number, decimals = 1) {
  return `${formatDecimal(value, decimals)}%`;
}
