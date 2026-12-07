import type { CSSProperties } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import type { ColorLegendEntry } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import {
  QUALITATIVE_LEGEND_GRID_COLUMNS,
  qualitativeLegendGridRowCount,
  type QualitativeLegendLayout,
} from './qualitativeLegendLayout';
import { QualitativeLegendRow } from './QualitativeLegendRow';

type QualitativeLegendListProps = {
  items: readonly ColorLegendEntry[];
  layout?: QualitativeLegendLayout;
  className?: string;
  itemClassName?: string;
  swatchClassName?: string;
};

function qualitativeLegendGridStyle(itemCount: number): CSSProperties {
  const rowCount = qualitativeLegendGridRowCount(itemCount);

  return {
    gridAutoFlow: 'column',
    gridTemplateColumns: `repeat(${QUALITATIVE_LEGEND_GRID_COLUMNS}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${rowCount}, auto)`,
  };
}

/**
 * Swatch + label list for qualitative color legends.
 * Grid layout fills the left column top-to-bottom, then the right column.
 */
export function QualitativeLegendList({
  items,
  layout = 'column',
  className,
  itemClassName,
  swatchClassName,
}: QualitativeLegendListProps) {
  if (layout === 'grid') {
    return (
      <div
        className={cn('grid w-full gap-x-2 gap-y-1', className)}
        style={qualitativeLegendGridStyle(items.length)}
      >
        {items.map((item) => (
          <QualitativeLegendRow
            key={item.id}
            className={itemClassName}
            item={item}
            swatchClassName={swatchClassName}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {items.map((item) => (
        <QualitativeLegendRow
          key={item.id}
          className={itemClassName}
          item={item}
          swatchClassName={swatchClassName}
        />
      ))}
    </div>
  );
}
