import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { ScaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';

type ResolveNearestBandItemIdInput = {
  orientation: ResolvedBandChartOrientation;
  pointerX: number;
  pointerY: number;
  categoryScale: ScaleBand<string>;
  itemIds: string[];
};

export function resolveNearestBandItemId({
  orientation,
  pointerX,
  pointerY,
  categoryScale,
  itemIds,
}: ResolveNearestBandItemIdInput): string | null {
  if (itemIds.length === 0) {
    return null;
  }

  const pointerCoord = orientation === 'horizontal' ? pointerY : pointerX;
  let nearestId: string | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;

  for (const itemId of itemIds) {
    const bandStart = categoryScale(itemId);
    if (bandStart === undefined) {
      continue;
    }

    const bandCenter = bandStart + categoryScale.bandwidth() / 2;
    const distance = Math.abs(pointerCoord - bandCenter);

    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestId = itemId;
    }
  }

  return nearestId;
}
