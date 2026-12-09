import {
  formatAbsoluteUsdCompact,
  formatAbsoluteUsdLong,
} from '@/lib/playfair/format/engine/absoluteUsd';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

/**
 * National currency chrome house rule:
 * - `$` prefixes the **value** only (`$1.2M`).
 * - `USD` / `USD/year` appear in **labels** (Size legend, axes, Mix End,
 *   color-legend paren). Never `$/year` or `Loss ($)` in chrome.
 */

/** Size-legend, axis, and color-legend unit for stock USD figures. */
export const USD_LABEL = 'USD';

/**
 * Size-legend / label token for annual USD flows (AAL, EAD, benefits).
 * Map / rank figures append `per year` via `mapInlineUnit` — `$` already
 * sits on the number, so the token itself is never trailed as `USD/year`.
 */
export const USD_PER_YEAR_LABEL = 'USD/year';

/**
 * Tip / tooltip / map hover / Mix Absolute — compact Absolute USD ladder
 * (`$11.23M`, `$505`, `$0.23`). Same formatter on tip and tooltip so tip is
 * never sharper than hover. Literal `$` on the value only (never `US$`).
 */
export const compactUsdFormatter: NumberFormatter = formatAbsoluteUsdCompact;

/**
 * Map selection callout + profile/detail — long Absolute USD
 * (`$505,538,816`, `$0.23`). Literal `$` + grouped digits; not Intl currency.
 */
export const longUsdFormatter: NumberFormatter = formatAbsoluteUsdLong;
