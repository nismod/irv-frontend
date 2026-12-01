/** Branded compact notation (K/M/B) and raw fixed-point helpers — no locale grouping. */

export type CompactFormatOptions = {
  /**
   * Decimal places on K/M/B tiers only — not under 1000.
   * Under 100 uses a fixed one-place trimmed ladder (see `formatCompact`).
   */
  decimals?: number;
  /**
   * When false, keep trailing zeros up to `decimals` on K/M/B so 1.40M vs
   * 1.43M compare. Default true (legends: 2K, 1.5K). Ignored under 1000.
   */
  trimZeros?: boolean;
};

/**
 * K/M/B precision for bar-end marks — two decimals, no trim.
 * Does not change the under-1000 ladder (one trimmed place below 100).
 */
export const COMPACT_BAR_END_OPTIONS = {
  decimals: 2,
  trimZeros: false,
} as const satisfies CompactFormatOptions;

/** One trimmed decimal below this; integers from here until K/M/B. */
const COMPACT_FRACTION_BELOW = 100;
/** Places for `|v| < COMPACT_FRACTION_BELOW` (always trimmed). */
const COMPACT_FRACTION_PLACES = 1;
/** Magnitude at which compact switches to K/M/B — shared with axis ticks. */
export const COMPACT_SCALE_FROM = 1_000;

/** Drop trailing zeros after a fixed-point string (`1.50` → `1.5`, `2.0` → `2`). */
export function trimTrailingZeros(fixed: string): string {
  return fixed.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}

function formatCompactScaled(
  value: number,
  divisor: number,
  suffix: string,
  decimals: number,
  trimZeros: boolean,
): string {
  const fixed = (value / divisor).toFixed(decimals);
  const core = decimals > 0 && trimZeros ? trimTrailingZeros(fixed) : fixed;
  return `${core}${suffix}`;
}

/**
 * Compact K/M/B notation with a small-value ladder under 1000.
 *
 * - `0` → `"0"`
 * - `0 < |v| < 100` → one decimal, trailing zeros trimmed (`0.1`, `50`)
 * - `100 ≤ |v| < 1000` → whole number (`505`)
 * - `|v| ≥ 1000` → K/M/B using `options.decimals` / `trimZeros`
 *
 * `decimals` / `trimZeros` apply only to scaled K/M/B tiers. Absolute USD uses
 * the same magnitude cutoffs with two places under 100 — see `absoluteUsd`.
 */
export function formatCompact(value: number, options: CompactFormatOptions = {}): string {
  const decimals = options.decimals ?? 1;
  const trimZeros = options.trimZeros ?? true;
  const abs = Math.abs(value);

  if (abs >= 1_000_000_000) {
    return formatCompactScaled(value, 1_000_000_000, 'B', decimals, trimZeros);
  }
  if (abs >= 1_000_000) {
    return formatCompactScaled(value, 1_000_000, 'M', decimals, trimZeros);
  }
  if (abs >= COMPACT_SCALE_FROM) {
    return formatCompactScaled(value, COMPACT_SCALE_FROM, 'K', decimals, trimZeros);
  }
  if (abs === 0) {
    return '0';
  }
  if (abs < COMPACT_FRACTION_BELOW) {
    return trimTrailingZeros(formatDecimal(value, COMPACT_FRACTION_PLACES));
  }
  return Math.round(value).toString();
}

/**
 * Fixed decimal places without locale grouping.
 * e.g. formatDecimal(3.14159, 2) → "3.14"
 */
export function formatDecimal(value: number, places: number): string {
  return value.toFixed(places);
}

/**
 * Compact notation with an explicit sign for diverging scales.
 * e.g. formatSignedCompact(1500) → "+1.5K", formatSignedCompact(-200) → "-200"
 */
export function formatSignedCompact(value: number, options: CompactFormatOptions = {}): string {
  if (value === 0) {
    return formatCompact(0, options);
  }

  const prefix = value > 0 ? '+' : '-';
  return `${prefix}${formatCompact(Math.abs(value), options)}`;
}
