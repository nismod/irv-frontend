import type { ColorLegendEntry } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { QualitativeLegendLayout } from '../shared/qualitativeLegendLayout';
import { QualitativeLegendList } from '../shared/QualitativeLegendList';

type QualitativeLegendProps = {
  items: readonly ColorLegendEntry[];
  layout?: QualitativeLegendLayout;
  className?: string;
  itemClassName?: string;
  swatchClassName?: string;
};

/**
 * Map / stage swatch-row legend for categorical, threshold-bin, and linear-step
 * encodings. Lives under `playfair/legend`. Figure-panel Mix/doughnut keys
 * belong in `playfair/legend/panel` (`ChartLegend`).
 */
export function QualitativeLegend({
  items,
  layout = 'column',
  className,
  itemClassName,
  swatchClassName,
}: QualitativeLegendProps) {
  return (
    <QualitativeLegendList
      className={className}
      itemClassName={itemClassName}
      items={items}
      layout={layout}
      swatchClassName={swatchClassName}
    />
  );
}

export type { QualitativeLegendLayout };
