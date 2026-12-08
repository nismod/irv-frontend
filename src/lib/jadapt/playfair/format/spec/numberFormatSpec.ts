/**
 * Declarative rules for turning numbers into display strings.
 * Compile with createNumberFormatter; prefer resolveFormatter for surface-aware policy.
 */

/** Compiled formatter: finite number in, display string out. Assumes finite input. */
export type NumberFormatter = (value: number) => string;

export type NumberFormatSpec =
  | {
      kind: 'compact';
      /** K/M/B decimal places only — under 1000 uses the shared compact ladder. */
      decimals?: number;
      /**
       * K/M/B trailing zeros only (bar-end: 1.40M vs 1.43M). Under 1000 uses
       * the shared compact ladder — one trimmed place below 100. Default true.
       */
      trimZeros?: boolean;
      prefix?: string;
      suffix?: string;
    }
  | { kind: 'integer'; locale?: string }
  | {
      kind: 'decimal';
      places: number;
      /**
       * When true, drop trailing zeros (`100%` not `100.0%`). Still rounds to
       * at most `places`. Default false — fixed places (e.g. km `1.0`).
       */
      trimZeros?: boolean;
      /** Literal prefix, e.g. "$" — not an ISO currency code. */
      prefix?: string;
      suffix?: string;
      locale?: string;
      /** At or above this magnitude, render with compact notation instead. */
      compactFrom?: number;
      compactDecimals?: number;
    }
  | { kind: 'full'; locale?: string }
  /** Ratio input (0.123 → 12.3%), not whole-number percent. */
  | { kind: 'percent'; decimals?: number; locale?: string }
  /** Vega/Superset-style d3-format pattern — e.g. ".3s", ",.2f". */
  | { kind: 'd3'; pattern: string }
  | { kind: 'signed'; of: NumberFormatSpec };
