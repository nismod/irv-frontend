import { ChartLegendKeyedItem } from '@/lib/playfair/charts/legend/ChartLegendKeyedItem';
import { ChartLegendBarSwatch } from '@/lib/playfair/charts/legend/chartLegendSwatches';

type ChartLegendSizeItemProps = {
  /**
   * Magnitude-channel tip (what size encodes — bar length, doughnut arc,
   * etc.). Prefer a sentence-case measure tip when the bare unit is cryptic
   * (`Travel time (min)`); short glyphs stay fine when the title already
   * names the measure.
   */
  sizeLabel: string;
  /**
   * Sequential fill from the first mark. When set, length and colour encode
   * the same metric and the key is `Size & color:` (sentence case — same
   * voice as `End label & order:`).
   */
  color?: string;
};

/**
 * Size-encoding legend row: mark swatch, `Size:` (or `Size & color:`), then
 * the magnitude tip. Omit `color` for the uncolored fill (same as the plot).
 * Same keyed-item family as `ChartLegendEndLabelItem`.
 */
export function ChartLegendSizeItem({ sizeLabel, color }: ChartLegendSizeItemProps) {
  return (
    <ChartLegendKeyedItem
      swatch={<ChartLegendBarSwatch color={color} />}
      keyLabel={color ? 'Size & color:' : 'Size:'}
      valueLabel={sizeLabel}
    />
  );
}
