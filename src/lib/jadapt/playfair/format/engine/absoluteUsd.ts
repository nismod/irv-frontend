/**
 * Absolute USD display — literal `$`, never Intl `US$` / `USD …`.
 *
 * Shared small-value rules for compact and long:
 * - `0` → `$0`
 * - `0 < |v| < 100` → two decimals (`$0.23`)
 * - `100 ≤ |v| < 1000` → whole dollars (`$505`)
 *
 * Compact adds K/M/B at `|v| ≥ 1000` (`$11.23M`). Long keeps full grouped
 * digits (`$505,538,816`). Negatives prefix `-$`.
 *
 * Same magnitude cutoffs as `formatCompact` (fraction below 100, then
 * integers, then K/M/B) — USD keeps **two** places under 100 for cents;
 * people/km compact uses one trimmed place.
 */

import { COMPACT_BAR_END_OPTIONS, formatCompact } from './compact';
import { formatDecimalLocale, formatInteger } from './localeFormat';

/** Cents under this magnitude; whole dollars from here until compact. */
const USD_CENTS_BELOW = 100;
/** Compact K/M/B from this magnitude upward. */
const USD_COMPACT_FROM = 1000;
const USD_LOCALE = 'en-US';

function withDollarSign(core: string, value: number): string {
  return value < 0 ? `-$${core}` : `$${core}`;
}

/** Core digits for `|v| < 1000` — cents below 100, else whole dollars. */
function formatAbsoluteUsdUnderThousand(abs: number): string {
  if (abs < USD_CENTS_BELOW) {
    return formatDecimalLocale(abs, 2, USD_LOCALE, false);
  }
  return formatInteger(abs, USD_LOCALE);
}

/**
 * Tip / tooltip / map hover / legend — compact Absolute USD ladder.
 */
export function formatAbsoluteUsdCompact(value: number): string {
  if (value === 0) {
    return '$0';
  }
  const abs = Math.abs(value);
  if (abs >= USD_COMPACT_FROM) {
    return withDollarSign(formatCompact(abs, COMPACT_BAR_END_OPTIONS), value);
  }
  return withDollarSign(formatAbsoluteUsdUnderThousand(abs), value);
}

/**
 * Map selection callout + profile/detail — long Absolute USD.
 * Same under-1000 rules as compact; full grouped dollars at `|v| ≥ 1000`.
 */
export function formatAbsoluteUsdLong(value: number): string {
  if (value === 0) {
    return '$0';
  }
  const abs = Math.abs(value);
  if (abs < USD_CENTS_BELOW) {
    return withDollarSign(formatDecimalLocale(abs, 2, USD_LOCALE, false), value);
  }
  return withDollarSign(formatInteger(abs, USD_LOCALE), value);
}
