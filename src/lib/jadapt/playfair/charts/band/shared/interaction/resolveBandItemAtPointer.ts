import type { MouseEvent, PointerEvent } from 'react';

import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { resolveNearestBandItemId } from '@/lib/playfair/charts/band/shared/resolveNearestBandItemId';
import type { ScaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';
import { localPoint } from '@/lib/playfair/charts/shared/visxComposedExports';

type ResolveBandItemAtPointerInput<T extends { id: string }> = {
  event: PointerEvent<Element> | MouseEvent<Element>;
  orientation: ResolvedBandChartOrientation;
  plotMargin: { top: number; left: number };
  categoryScale: ScaleBand<string>;
  itemIds: string[];
  items: T[];
};

export function resolveBandItemAtPointer<T extends { id: string }>({
  event,
  orientation,
  plotMargin,
  categoryScale,
  itemIds,
  items,
}: ResolveBandItemAtPointerInput<T>): {
  item: T | null;
  point: { x: number; y: number } | null;
} {
  const point = localPoint(event);
  if (!point) {
    return { item: null, point: null };
  }

  const itemId = resolveNearestBandItemId({
    orientation,
    pointerX: point.x - plotMargin.left,
    pointerY: point.y - plotMargin.top,
    categoryScale,
    itemIds,
  });

  if (!itemId) {
    return { item: null, point };
  }

  return {
    item: items.find((entry) => entry.id === itemId) ?? null,
    point,
  };
}
