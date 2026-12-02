import { ChartLegendKeyedItem } from '@/lib/playfair/charts/legend/ChartLegendKeyedItem';

type ChartLegendEndLabelItemProps = {
  /**
   * Map-metric tip noun for the End label row — set only when Mix should
   * name a selection-aware measure (Wealth Distribution
   * `people in poorest wealth quintile`). Sentence case (same voice as
   * curve axes); Mix categories stay Title Case. Currency labels use
   * `USD` / `USD/year` — `$` only prefixes the tip figure. Does not unit
   * Mix subcategory rows (those spell units in the tooltip). Tip numbers
   * are map-metric annotations; bar length stays composition (0–100%).
   */
  sizeLabel: string;
};

/**
 * Mix tip end-label legend row — text only (`End label & order:` + tip noun).
 * Rendered only when `PartitionRankingChart` passes `sizeTipLabel` (Wealth
 * Distribution). Ordinary Mix legends are segment swatches alone.
 * Not a size encoding; do not use `ChartLegendSizeItem` / bar swatches.
 * Segment absolute units live in Mix tooltips, not here.
 */
export function ChartLegendEndLabelItem({ sizeLabel }: ChartLegendEndLabelItemProps) {
  return <ChartLegendKeyedItem keyLabel="End label & order:" valueLabel={sizeLabel} />;
}
