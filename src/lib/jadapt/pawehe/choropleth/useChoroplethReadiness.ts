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
 *
 * Live paint is memoized on query flags + join payloads so ephemeral flag
 * object identity from callers cannot churn the hold bag every render.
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
    () =>
      resolveChoroplethLiveReadiness(
        {
          fillActive,
          boundaries,
          geography: {
            isFetching: geography.isFetching,
            isPlaceholderData: geography.isPlaceholderData,
            isPending: geography.isPending,
            isError: geography.isError,
          },
          fill:
            fill == null
              ? null
              : {
                  data: fill.data,
                  scale: fill.scale,
                  formatValue: fill.formatValue,
                  noDataLabel: fill.noDataLabel,
                  isFetching: fill.isFetching,
                  isPlaceholderData: fill.isPlaceholderData,
                  isPending: fill.isPending,
                  isError: fill.isError,
                },
        },
        outlineRows,
      ),
    // Flag/payload fields only — not the `fill` / `geography` bag identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- see above
    [
      fillActive,
      boundaries,
      outlineRows,
      geography.isFetching,
      geography.isPlaceholderData,
      geography.isPending,
      geography.isError,
      fill?.data,
      fill?.scale,
      fill?.formatValue,
      fill?.noDataLabel,
      fill?.isFetching,
      fill?.isPlaceholderData,
      fill?.isPending,
      fill?.isError,
    ],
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
