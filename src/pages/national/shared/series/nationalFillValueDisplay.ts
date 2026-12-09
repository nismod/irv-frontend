import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import { colorLegendUnit } from '@/lib/playfair/legend/panel/choroplethLegendUnits';
import { legendTitleWithUnit } from '@/lib/playfair/legend/panel/legendTitleWithUnit';

/**
 * Figure formatters shared by national choropleth fills.
 * Fill `sizeLegendLabel` is the map hover/callout unit token (may be human,
 * e.g. `% of region exposed`). Color-legend parens default from that token
 * via `colorLegendUnit`; layers may pass `mapLegendUnit` on the stage fill
 * when the legend must stay bare while hover still trails a unit.
 * Ranking Size tips / Mix End nouns use optional `sizeTipLabel` on the
 * ranking fill (Wealth Distribution). Unit helpers live in playfair
 * (`mapInlineUnit` / `colorLegendUnit`).
 */
export type NationalFillValueDisplay = {
  /** Legend ticks, map hover, ranking tooltip (before Size dual rewrite). */
  formatValue: NumberFormatter;
  /** Ranking bar-end marks. Absolute USD matches `formatValue` (same compact). */
  formatBarEnd: NumberFormatter;
  /**
   * Selection callout when denser than hover (Absolute USD long).
   * Omit to use `formatValue` on callout too.
   */
  formatCalloutValue?: NumberFormatter;
  noDataLabel: string;
};

/**
 * Map color-legend title from the shared fill measure + unit token.
 * Second arg is `mapLegendUnit ?? sizeLegendLabel` from the stage fill —
 * pass `""` for a bare slice title. Ranking and hover/callout keep the
 * bare `sliceLabel`; hover trails `mapInlineUnit(sizeLegendLabel)`.
 */
export function nationalChoroplethLegendTitle(sliceLabel: string, sizeLegendLabel: string): string {
  return legendTitleWithUnit(sliceLabel, colorLegendUnit(sizeLegendLabel));
}
