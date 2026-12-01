/** Missing and non-finite value handling at the display boundary. */

import type { NumberFormatter } from '../spec/numberFormatSpec';

/** Default label when a value cannot be formatted. */
export const DEFAULT_MISSING_LABEL = '—';

/** Default label for a qualitative missing-data swatch in legends. */
export const DEFAULT_NA_LEGEND_LABEL = 'N/A';

/** True when value is a finite number suitable for formatting. */
export function isFormattableNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Formats a value when finite; otherwise returns the missing label.
 * Use at UI boundaries where null, undefined, NaN, or ±Infinity may appear.
 */
export function formatOrMissing(
  value: number | null | undefined,
  formatter: NumberFormatter,
  missing = DEFAULT_MISSING_LABEL,
): string {
  if (!isFormattableNumber(value)) {
    return missing;
  }

  return formatter(value);
}
