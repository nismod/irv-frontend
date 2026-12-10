import { chartSegmentColorForId } from '@/lib/playfair/legend/panel/chartLegendColors';

import { WEALTH_MIX_BANDS } from '@/pages/national/vulnerability/wealth-distribution/wealthDistributionCopy';

/**
 * Segment fill for a wealth quintile — same Mix ladder index as regions Mix
 * (`mixPartsByAdmId`). Keeps Bottom = first Mix colour whether the row sits
 * left on the doughnut or at the bottom of Compare bars.
 */
function wealthQuintileSegmentColor(id: string): string {
  return chartSegmentColorForId(id, WEALTH_MIX_BANDS);
}

/**
 * Paint order for place quintile composition.
 * Rows must already be poorest-first (`q1` … `q5`).
 * Doughnut / Share: keep Mix order. Compare bars: reverse so Top is at the top.
 */
export function wealthQuintileCompositionPaintOrder<T>(
  rowsPoorestFirst: readonly T[],
  showBars: boolean,
): readonly T[] {
  return showBars ? rowsPoorestFirst.toReversed() : rowsPoorestFirst;
}

type WithOptionalColor = { id: string; color?: string };

/**
 * Attach Mix-ladder colours so Share/Compare and Mix keep identity fills
 * when bar order is reversed relative to the doughnut.
 */
export function withWealthQuintileSegmentColors<T extends WithOptionalColor>(
  rows: readonly T[],
): T[] {
  return rows.map((row) => ({
    ...row,
    color: wealthQuintileSegmentColor(row.id),
  }));
}
