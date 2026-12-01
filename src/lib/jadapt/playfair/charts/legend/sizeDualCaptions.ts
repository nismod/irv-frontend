import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';
import { formatParenthetical } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

/** Size dual figure — viz number + muted counterpart parenthesis. */
export type SizeDualReadoutParts = {
  /** Viz figure only — semibold callout / medium map & rank. */
  primary: string;
  /** Muted `(counterpart)` via `formatParenthetical`; null when missing. */
  valueSuffix: string | null;
};

/**
 * Absolute-only Size dual: active figure + muted share of a place total.
 * Used when the layer has no Percentage display mode.
 * Callers pass `formatShare` (e.g. national `peoplePercentFormatter`).
 */
export function absoluteShareSizeDualReadout({
  value,
  total,
  formatValue,
  formatShare,
}: {
  value: number;
  total: number | null | undefined;
  formatValue: NumberFormatter;
  /** Formats the 0–100 share for the muted parenthesis. */
  formatShare: NumberFormatter;
}): SizeDualReadoutParts | null {
  if (!Number.isFinite(value)) {
    return null;
  }

  const primary = formatValue(value);
  const sharePercent = shareOfTotalPercent(value, total);
  const valueSuffix = sharePercent != null ? formatParenthetical(formatShare(sharePercent)) : null;

  return { primary, valueSuffix };
}

/**
 * True Absolute/% Size dual — viz number emphasized; counterpart muted.
 * Dual `primary` is number-only (or `$` / `%`); trailing physical units come
 * from `mapInlineUnit(sizeLegendLabel)` on map and ranking tooltips.
 *
 * | Mode       | primary | valueSuffix        |
 * |------------|---------|--------------------|
 * | Percentage | `{%}`   | `({abs compact})`  |
 * | Absolute   | `{abs}` | `({%})`            |
 *
 * Use `formatAbsoluteInSuffix` when the muted Absolute side needs a unit
 * (`5.34K km²`) while Absolute primary stays number-only (`5.34K`).
 */
export function countPercentSizeDualReadout({
  isPercentage,
  value,
  counterpart,
  formatAbsolute,
  formatAbsoluteInSuffix,
  formatPercent,
}: {
  isPercentage: boolean;
  value: number;
  /** Opposite-mode magnitude for this admin unit. */
  counterpart: number | null | undefined;
  /** Absolute primary figure (number-only for unit-emphasis duals). */
  formatAbsolute: NumberFormatter;
  /**
   * Absolute text inside Percentage `valueSuffix`. Defaults to
   * `formatAbsolute`. Pass a unit-bearing spelling when muted needs `km²`.
   */
  formatAbsoluteInSuffix?: NumberFormatter;
  formatPercent: NumberFormatter;
}): SizeDualReadoutParts | null {
  if (!Number.isFinite(value)) {
    return null;
  }

  const absoluteInSuffix = formatAbsoluteInSuffix ?? formatAbsolute;
  const valueSuffix =
    counterpart != null && Number.isFinite(counterpart)
      ? formatParenthetical(
          isPercentage ? absoluteInSuffix(counterpart) : formatPercent(counterpart),
        )
      : null;

  const primary = isPercentage ? formatPercent(value) : formatAbsolute(value);

  return { primary, valueSuffix };
}

/**
 * Mix subcategory caption — absolute part magnitude emphatic, composition
 * share `%` always muted. Does **not** follow Absolute↔Percentage display
 * mode: stack share ≠ map / region `%` (e.g. Cat 3 share of Mix vs % of
 * place exposed). Layer helpers format the strings; this only assembles.
 *
 * | Value          | Muted suffix     |
 * |----------------|------------------|
 * | `absoluteText` | `(percentText)`  |
 *
 * When Absolute text is missing, falls back to the percent figure alone.
 */
export function mixSegmentDualCaption({
  percentText,
  absoluteText,
}: {
  percentText: string;
  absoluteText: string | null;
}): { value: string; suffix?: string } {
  if (absoluteText == null) {
    return { value: percentText };
  }
  return {
    value: absoluteText,
    suffix: formatParenthetical(percentText),
  };
}
