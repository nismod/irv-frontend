import type { FeatureCollection } from 'geojson';
import { useMemo } from 'react';

import type { ChoroplethQueryFlags } from '@/lib/pawehe/choropleth/choroplethQueryFlags';
import {
  applyChoroplethPaintHold,
  resolveChoroplethLiveReadiness,
  type ChoroplethLiveFill,
  type ChoroplethPaint,
  type ChoroplethReadiness,
} from '@/lib/pawehe/choropleth/choroplethReadiness';
import { useHeldWhilePending } from '@/lib/pawehe/loading/useHeldWhilePending';

export type UseChoroplethReadinessArgs<T> = {
  fillActive: boolean;
  boundaries: FeatureCollection | null;
  geography: ChoroplethQueryFlags;
  fill: ChoroplethLiveFill<T> | null;
  outlineRows: readonly T[];
  /**
   * Encoding-domain identity for the paint hold (e.g. region + boundary level).
   * Changing it clears the hold so the previous join is not kept while a new
   * geography loads. Same-domain metric pending still holds so the legend
   * slot does not collapse.
   */
  holdKey: string;
};

/**
 * Holds last coherent choropleth paint across pending geography/metric fetches.
 *
 * Uses {@link useHeldWhilePending}: ready/empty capture the live paint;
 * pending and error prefer that hold when present; outline clears. Callers
 * build `holdKey` from dims that change the join identity — not from dims
 * that only swap rows under the same encoding (e.g. a time slice).
 */
export function useChoroplethReadiness<T>({
  fillActive,
  boundaries,
  geography,
  fill,
  outlineRows,
  holdKey,
}: UseChoroplethReadinessArgs<T>): ChoroplethReadiness<T> {
  const live = useMemo(
    () => resolveChoroplethLiveReadiness({ fillActive, boundaries, geography, fill }, outlineRows),
    [fillActive, boundaries, geography, fill, outlineRows],
  );

  const preferHold = live.status === 'pending' || live.status === 'error';
  const held = useHeldWhilePending<ChoroplethPaint<T>>({
    holdKey,
    pending: preferHold,
    value: live.paint,
    isCoherent: () => live.status === 'ready' || live.status === 'empty',
  });

  return applyChoroplethPaintHold(live, held);
}
