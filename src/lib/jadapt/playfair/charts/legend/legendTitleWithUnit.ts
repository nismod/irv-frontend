/**
 * Measure noun plus an optional parenthetical unit.
 *
 * Choropleth color legends typically compose this with `colorLegendUnit`.
 * Ranking titles often stay on the bare measure — they already show a
 * size-legend row.
 *
 * When the measure already ends with `%` and the unit is `%` (e.g. cohort
 * `Poorest 40%` in percentage mode), the paren is `share` so the title
 * stays `Poorest 40% (share)` instead of a duplicate `Poorest 40% (%)`.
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
