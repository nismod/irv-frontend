import type { BandChartItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

/** Pre-formatted `valueLabel` wins over the formatter — shared by bar-end labels and tooltip presets. */
export function resolveBandItemDisplayValue<T extends BandChartItem>(
  item: T,
  formatValue: (value: number, item: T) => string,
): string {
  return item.valueLabel ?? formatValue(item.value, item);
}
