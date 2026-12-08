/**
 * Measure noun plus an optional parenthetical unit.
 *
 * Color legends typically compose this with `colorLegendUnit`. Ranking titles
 * often stay on the bare measure — they already show a size-legend row.
 *
 * When the measure already ends with `%` and the unit is `%` (e.g. a cohort
 * label that already includes a percent), the paren is `share` so the title
 * stays `Cohort 40% (share)` instead of a duplicate `Cohort 40% (%)`.
 *
 * Also used for return-period curve axis titles (sentence-case measure +
 * unit). Do not glue card-control dimensions (RP, thresholds) into this
 * string. Axis titles never use Title Case; X and Y on one chart must match.
 */
export function legendTitleWithUnit(measure: string, unit?: string): string {
  if (unit == null || unit === '') {
    return measure;
  }
  const paren = unit === '%' && measure.endsWith('%') ? 'share' : unit;
  return `${measure} (${paren})`;
}
