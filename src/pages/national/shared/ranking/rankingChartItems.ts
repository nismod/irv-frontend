import type { BarItem, StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import { NATIONAL_RANKING_LIMIT } from '@/pages/national/shared/ranking/nationalRankingLimit';

/**
 * How many blank rows to reserve while a ranking is in cold pending.
 * A null count means the admin boundaries are still loading, so reserve the
 * full cap. A ready grain uses the smaller of that cap and its unit count.
 */
export function rankingPendingCount(regionCount: number | null): number {
  if (regionCount == null) {
    return NATIONAL_RANKING_LIMIT;
  }
  return Math.min(NATIONAL_RANKING_LIMIT, Math.max(0, regionCount));
}

/**
 * Cold ranking paint only — true when fetching with no rows yet.
 * Prefer {@link useHeldRankingPaint} for charts: same-domain refetches hold
 * last coherent rows and keep `busy` true even when `itemCount > 0`.
 * Profile StatCells that only need a dash can still use this helper.
 */
export function rankingPaintPending({
  isFetching,
  itemCount,
  isError,
}: {
  isFetching: boolean;
  itemCount: number;
  isError: boolean;
}): boolean {
  return !isError && isFetching && itemCount === 0;
}

/**
 * Rows for a ranking chart.
 * Cold pending (`busy` + empty `items`) uses blank ticks to hold height.
 * When `busy` but items already exist (held frame from
 * {@link useHeldRankingPaint}), keep them — do not wipe to stubs.
 * An error draws nothing. A settled list is shallow-copied so callers can
 * pass a mutable `BarItem[]`.
 */
export function rankingChartItems({
  busy,
  error,
  items,
  regionCount,
}: {
  busy: boolean;
  error: boolean;
  items: readonly BarItem[];
  /** Admin units at this grain. Null while boundaries are still loading. */
  regionCount: number | null;
}): BarItem[] {
  if (error) {
    return [];
  }
  if (!busy || items.length > 0) {
    return [...items];
  }

  const count = rankingPendingCount(regionCount);
  return Array.from({ length: count }, (_, index) => ({
    id: `pending-${index}`,
    label: '',
    value: null,
  }));
}

/**
 * Rows for a Mix ranking.
 * Cold pending uses blank ticks; segment ids stay so the stack shape is
 * stable and values are null. Held pending keeps real stacks under the
 * spinner. An error draws nothing.
 */
export function rankingStackedChartItems({
  busy,
  error,
  items,
  regionCount,
  segments,
}: {
  busy: boolean;
  error: boolean;
  items: readonly StackedBarItem[];
  /** Admin units at this grain. Null while boundaries are still loading. */
  regionCount: number | null;
  segments: readonly { id: string; label: string }[];
}): StackedBarItem[] {
  if (error) {
    return [];
  }
  if (!busy || items.length > 0) {
    return [...items];
  }

  const count = rankingPendingCount(regionCount);
  return Array.from({ length: count }, (_, index) => ({
    id: `pending-${index}`,
    label: '',
    segments: segments.map((segment) => ({
      id: segment.id,
      label: segment.label,
      value: null,
    })),
  }));
}
