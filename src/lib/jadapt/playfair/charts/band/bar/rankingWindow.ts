/** Sort pole for a ranking list. Not the visible caption. */
export type RankingDirection = 'highest' | 'lowest';

/** Footer expand verb — `more` when the soft expand cap applies. */
export type RankingExpandKind = 'all' | 'more';

export type RankingPaintWindow = {
  /** True when finite rows exceed the collapsed `limit` (show expand footer). */
  overLimit: boolean;
  /**
   * True when the painted window is shorter than the full finite list.
   * Feeds `rankingSortCopy` (Top/Bottom N vs Highest/Lowest first).
   */
  truncated: boolean;
  /** Window size passed to `windowRankedRows` when `truncated`. */
  paintLimit: number;
  /** Collapsed footer label: Show all vs Show more. */
  expandKind: RankingExpandKind;
};

/**
 * Collapsed vs expanded paint window for ranked bars.
 * `expandLimit` soft-caps expanded paint (omit for uncapped expand).
 */
export function resolveRankingPaintWindow({
  finiteCount,
  limit,
  expanded,
  expandLimit,
}: {
  finiteCount: number;
  limit: number;
  expanded: boolean;
  expandLimit?: number;
}): RankingPaintWindow {
  const softCap =
    expandLimit != null && Number.isFinite(expandLimit) ? expandLimit : Number.POSITIVE_INFINITY;
  const overLimit = finiteCount > limit;
  const paintLimit = expanded ? Math.min(finiteCount, softCap) : Math.min(finiteCount, limit);
  const truncated = finiteCount > paintLimit;
  const expandKind: RankingExpandKind =
    softCap !== Number.POSITIVE_INFINITY && finiteCount >= softCap ? 'more' : 'all';

  return { overLimit, truncated, paintLimit, expandKind };
}

/**
 * Slice of a descending-ranked list for one sort pole.
 * `highest` keeps the top; `lowest` takes the bottom and reverses so the
 * smallest is first. `truncated` is the Top/Bottom window; otherwise the
 * full list in that pole's paint order.
 */
export function windowRankedRows<T>(
  ranked: readonly T[],
  direction: RankingDirection,
  limit: number,
  truncated: boolean,
): T[] {
  if (direction === 'highest') {
    return truncated ? ranked.slice(0, limit) : ranked.slice();
  }

  return truncated ? ranked.slice(-limit).reverse() : ranked.slice().reverse();
}
