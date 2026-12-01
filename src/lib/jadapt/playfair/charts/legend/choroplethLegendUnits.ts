/**
 * Currency **label** tokens for choropleth Size / color-legend chrome.
 * `$` prefixes values only — never appear in these unit strings.
 * Match national `USD_LABEL` / `USD_PER_YEAR_LABEL` house rules.
 */
export const CHOROPLETH_USD_LABEL = 'USD';
export const CHOROPLETH_USD_PER_YEAR_LABEL = 'USD/year';

/**
 * Trailing unit for a figure from the size-legend token.
 *
 * Figure shape: `{value}[ {unit}][ (counterpart)]`. The unit is never wrapped
 * in parentheses — muted parens are Size dual counterparts only.
 *
 * | `sizeLegendLabel` | Returns |
 * |-------------------|---------|
 * | `USD` or starts with `%` | `""` (`$` / `%` already on the figure) |
 * | `USD/year` | `"per year"` |
 * | anything else | the token itself (`km²`, `people`, `facilities`, …) |
 *
 * Human percent phrases (`% of region exposed`) still start with `%`.
 */
export function mapInlineUnit(sizeLegendLabel: string): string {
  if (sizeLegendLabel === CHOROPLETH_USD_LABEL || sizeLegendLabel.startsWith('%')) {
    return '';
  }
  if (sizeLegendLabel === CHOROPLETH_USD_PER_YEAR_LABEL) {
    return 'per year';
  }
  return sizeLegendLabel;
}

/**
 * Parenthetical unit for a choropleth color-legend title.
 * Ticks are too small to carry the unit alone, so currency and percent
 * still appear in the title:
 *
 * | `sizeLegendLabel` | Returns |
 * |-------------------|---------|
 * | `USD` | `USD` |
 * | `USD/year` | `USD/year` |
 * | starts with `%` (incl. human phrases) | `%` |
 * | empty | `""` (omit paren) |
 * | anything else | the token (`people`, `km²`, …) |
 *
 * Differs from `mapInlineUnit`: figures already embed `$`/`%` on the value;
 * annual USD trails `per year` after the number. Label chrome uses `USD`,
 * never `$` / `$/year`.
 */
export function colorLegendUnit(sizeLegendLabel: string): string {
  if (sizeLegendLabel === '') {
    return '';
  }
  if (sizeLegendLabel === CHOROPLETH_USD_LABEL) {
    return CHOROPLETH_USD_LABEL;
  }
  if (sizeLegendLabel === CHOROPLETH_USD_PER_YEAR_LABEL) {
    return CHOROPLETH_USD_PER_YEAR_LABEL;
  }
  if (sizeLegendLabel.startsWith('%')) {
    return '%';
  }
  return sizeLegendLabel;
}
