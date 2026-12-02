import { rankByDescendingValue } from '@/lib/playfair/charts/band/bar/rankByDescendingValue';
import {
  resolveRankingPaintWindow,
  windowRankedRows,
  type RankingDirection,
  type RankingExpandKind,
} from '@/lib/playfair/charts/band/bar/rankingWindow';
import { chartSegmentColor } from '@/lib/playfair/charts/legend/chartLegendColors';
import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import { sharePartsToHundred } from './sharePartsToHundred';

export type RankedStackPart = {
  id: string;
  label: string;
  value: number | null;
  /**
   * Stable categorical fill (e.g. band ladder index). When omitted, paint
   * order uses `chartSegmentColor(index)`.
   */
  color?: string;
};

export type RankedStackSourceRow = {
  id: string;
  label: string;
  /** Map metric — sort key only. Not the stack length. */
  rankValue: number | null;
  /** Absolute partition counts, in paint order. */
  parts: readonly RankedStackPart[];
};

export type RankedStackedBarItems = {
  items: StackedBarItem[];
  overLimit: boolean;
  truncated: boolean;
  paintLimit: number;
  expandKind: RankingExpandKind;
  rankById: Map<string, number>;
};

export type BuildRankedStackedBarItemsOptions = {
  rows: readonly RankedStackSourceRow[];
  direction?: RankingDirection;
  /** Collapsed Top/Bottom window size. */
  limit: number;
  /**
   * When true and `overLimit`, paint up to `expandLimit` (or the full list
   * when `expandLimit` is omitted).
   */
  expanded?: boolean;
  /** Soft cap on expanded paint. Omit for uncapped expand. */
  expandLimit?: number;
  pinnedId?: string;
};

type FiniteRankedStackRow = Omit<RankedStackSourceRow, 'rankValue' | 'parts'> & {
  rankValue: number;
  parts: readonly (RankedStackPart & { value: number })[];
};

/** Empty Mix ranking — use when Mix is not allowed. */
export function emptyRankedStackedBarItems(): RankedStackedBarItems {
  return {
    items: [],
    overLimit: false,
    truncated: false,
    paintLimit: 0,
    expandKind: 'all',
    rankById: new Map(),
  };
}

/**
 * Keep rows with finite rank and finite non-negative parts — including an
 * all-zero part sum (Size parity: published zeros stay in the list; tip is
 * the map metric via `rankedMixEndLabel`). Drop missing / non-finite /
 * negative parts or an empty partition.
 */
function isFiniteRankedStackRow(row: RankedStackSourceRow): row is FiniteRankedStackRow {
  if (row.rankValue == null || !Number.isFinite(row.rankValue)) {
    return false;
  }
  if (row.parts.length === 0) {
    return false;
  }

  for (const part of row.parts) {
    if (part.value == null || !Number.isFinite(part.value) || part.value < 0) {
      return false;
    }
  }

  return true;
}

/** Categorical Mix row — each part uses `part.color` or the shared palette. */
function toRankedStackedBarItem(row: FiniteRankedStackRow): StackedBarItem {
  const shares = sharePartsToHundred(row.parts.map((part) => part.value));

  return {
    id: row.id,
    label: row.label,
    segments: row.parts.map((part, index) => ({
      id: part.id,
      label: part.label,
      value: shares[index],
      color: part.color ?? chartSegmentColor(index),
    })),
  };
}

function appendPinnedRankedStackedBarItem(
  ranked: readonly FiniteRankedStackRow[],
  windowed: readonly FiniteRankedStackRow[],
  pinnedId: string | undefined,
): StackedBarItem | null {
  if (pinnedId == null) {
    return null;
  }
  if (windowed.some((row) => row.id === pinnedId)) {
    return null;
  }

  const pinnedRow = ranked.find((row) => row.id === pinnedId);
  if (pinnedRow == null) {
    return null;
  }

  return toRankedStackedBarItem(pinnedRow);
}

/**
 * Finite Mix rows for a categorical stacked ranking. Sort follows
 * `rankValue` (the map Size metric). Segment lengths are shares of `parts`,
 * summing to 100; each part uses `part.color` or the shared segment palette
 * by paint order (same ladder as doughnut).
 *
 * The chart must not re-sort — pass `items` through as returned. Drop a row
 * when `rankValue` is not finite, parts are empty, or any part is missing /
 * non-finite / negative. All-zero finite parts stay (Size parity — e.g.
 * Kenya STORM wind); `sharePartsToHundred` yields a zero-length stack and
 * the tip stays the map metric. `expanded` widens the paint window
 * (optionally soft-capped).
 */
export function buildRankedStackedBarItems({
  rows,
  direction = 'highest',
  limit,
  expanded = false,
  expandLimit,
  pinnedId,
}: BuildRankedStackedBarItemsOptions): RankedStackedBarItems {
  const ranked = rows
    .filter(isFiniteRankedStackRow)
    .slice()
    .sort((left, right) => right.rankValue - left.rankValue);
  if (ranked.length === 0) {
    return emptyRankedStackedBarItems();
  }

  const { overLimit, truncated, paintLimit, expandKind } = resolveRankingPaintWindow({
    finiteCount: ranked.length,
    limit,
    expanded,
    expandLimit,
  });
  const windowed = windowRankedRows(ranked, direction, paintLimit, truncated);
  const items = windowed.map(toRankedStackedBarItem);
  const pinned = appendPinnedRankedStackedBarItem(ranked, windowed, pinnedId);
  if (pinned) {
    items.push(pinned);
  }

  return {
    overLimit,
    truncated,
    paintLimit,
    expandKind,
    rankById: rankByDescendingValue(ranked.map((row) => ({ id: row.id, value: row.rankValue }))),
    items,
  };
}
