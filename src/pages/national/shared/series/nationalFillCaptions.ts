import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

/**
 * Size dual readout from the layer domain builder.
 *
 * Viz `primary` + muted inline `valueSuffix` (`formatParenthetical`).
 * Mix band captions stay ranking-only and do not use this.
 */
export type NationalFillSizeDualReadout = {
  readoutForAdmId: (
    admId: string,
    value: number,
  ) => {
    primary: string;
    /**
     * Muted counterpart on the same line as the figure — already wrapped by
     * `formatParenthetical` (e.g. ` (5.34K km²)`).
     */
    valueSuffix?: string | null;
  } | null;
};

/** Minimal fill shape for Size dual figure resolution. */
export type NationalFillCaptionSource = {
  sizeDualReadout?: NationalFillSizeDualReadout;
};

/** Fill shape for assembling Size figures across surfaces. */
export type NationalFillFigureSource = NationalFillCaptionSource &
  Pick<NationalFillValueDisplay, 'formatValue'>;

export type NationalFillFigure = {
  /** Active-mode figure (may include Size dual rewrites). */
  primary: string;
  /**
   * Muted inline counterpart parenthesis for callout / map.
   * Already includes leading space + parens from `formatParenthetical`.
   * Size ranking drops this — rank stays on the value row.
   */
  valueSuffix?: string;
};

/**
 * Active figure + optional muted counterpart for Size dual surfaces.
 * Absolute/% rewrites live in layer domain builders
 * (`windSizeDualReadout`, `populationSizeDualReadout`, shared helpers);
 * map hover/callout go through `resolveNationalChoroplethMapReadout`, which
 * calls this for dual layers. Ranking uses it directly. Returns null when
 * `value` is missing or non-finite — callers keep their own no-data path.
 *
 * Dual `primary` is number-only (or `$` / `%`); trailing physical units come
 * from `mapInlineUnit(sizeLegendLabel)` on map and ranking tooltips.
 */
export function resolveNationalFillFigure(
  fill: NationalFillFigureSource,
  admId: string,
  value: number | null | undefined,
): NationalFillFigure | null {
  if (value == null || !Number.isFinite(value)) {
    return null;
  }

  const dual = fill.sizeDualReadout?.readoutForAdmId(admId, value) ?? null;
  const valueSuffix =
    dual?.valueSuffix != null && dual.valueSuffix !== '' ? dual.valueSuffix : undefined;

  return {
    primary: dual?.primary ?? fill.formatValue(value),
    valueSuffix,
  };
}
