import {
  finiteRowsByDescendingValue,
  rankByDescendingValue,
} from '@/lib/playfair/charts/band/bar/rankByDescendingValue';
import {
  resolveRankingPaintWindow,
  windowRankedRows,
  type RankingDirection,
  type RankingExpandKind,
} from '@/lib/playfair/charts/band/bar/rankingWindow';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

export type { RankingDirection, RankingExpandKind };

export type RankedBarSourceRow = {
  id: string;
  label: string;
  value: number | null;
};

export type RankedBarItems = {
  items: BarItem[];
  /**
   * True when more finite-value rows exist than the collapsed `limit`.
   * Drives the expand footer — independent of `expanded`.
   */
  overLimit: boolean;
  /**
   * True when the painted window is shorter than the full finite list.
   * Feeds `rankingSortCopy` (pass `paintLimit` as `limit`).
   */
  truncated: boolean;
  /** Current paint window size for sort caption Top/Bottom N. */
  paintLimit: number;
  /** Collapsed expand verb when `overLimit`. */
  expandKind: RankingExpandKind;
  /**
   * 1-based rank among every finite-value row (1 = highest).
   * Independent of the chart window — tooltip copy, not a bar field.
   */
  rankById: Map<string, number>;
};

export type RankingSortCopy = {
  label: string;
  /** Names the action taken on click — the other pole. */
  ariaLabel: string;
};

export type RankingSortCopyOptions = {
  truncated: boolean;
  direction: RankingDirection;
  /** Painted window size — collapsed limit or soft expand cap. */
  limit: number;
};

export type BuildRankedBarItemsOptions = {
  rows: readonly RankedBarSourceRow[];
  scale: ContinuousColorScale | null;
  direction?: RankingDirection;
  /** Collapsed Top/Bottom window size. */
  limit: number;
  /**
   * When true and `overLimit`, paint up to `expandLimit` (or the full list
   * when `expandLimit` is omitted). Independent of `direction`.
   */
  expanded?: boolean;
  /**
   * Soft cap on expanded paint. Omit for uncapped expand (Storybook).
   * National rankings pass a fixed expand limit (e.g. 100).
   */
  expandLimit?: number;
  /**
   * Session pin. When that row has a finite value and sits outside the painted
   * window, append it after the window. Not a second sort — `rankById` and
   * `overLimit` still describe the full unpinned list.
   */
  pinnedId?: string;
};

/**
 * Caption and next-action name for the ranking sort phrase.
 * Windowed lists use Top/Bottom N; full painted lists use Highest/Lowest first.
 * Pass `paintLimit` from `buildRankedBarItems` as `limit`.
 */
export function rankingSortCopy({
  truncated,
  direction,
  limit,
}: RankingSortCopyOptions): RankingSortCopy {
  if (!truncated) {
    return direction === 'highest'
      ? { label: 'Highest first', ariaLabel: 'Show lowest first' }
      : { label: 'Lowest first', ariaLabel: 'Show highest first' };
  }

  return direction === 'highest'
    ? { label: `Top ${limit}`, ariaLabel: `Show lowest ${limit}` }
    : { label: `Bottom ${limit}`, ariaLabel: `Show highest ${limit}` };
}

/** Colour + identity only — omit `valueLabel` so bar-end and tooltip formatters can differ. */
function toRankedBarItem(
  row: RankedBarSourceRow & { value: number },
  scale: ContinuousColorScale,
): BarItem {
  return {
    id: row.id,
    label: row.label,
    value: row.value,
    color: scale.getColor(row.value),
  };
}

function emptyRankedBarItems(): RankedBarItems {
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
 * Finite-value rows for a ranked bar chart, colored from a continuous scale.
 * `highest` takes the top of a descending sort; `lowest` takes the bottom and
 * reverses so the smallest is first. Scale domain is the full set either way.
 * `rankById` is that full descending order (1 = highest), not the painted window.
 * The chart does not sort — pass `items` through as returned.
 * `expanded` widens the paint window (optionally soft-capped by `expandLimit`);
 * `pinnedId` appends a session pin outside the window without changing rank or
 * `overLimit`.
 */
export function buildRankedBarItems({
  rows,
  scale,
  direction = 'highest',
  limit,
  expanded = false,
  expandLimit,
  pinnedId,
}: BuildRankedBarItemsOptions): RankedBarItems {
  if (scale == null) {
    return emptyRankedBarItems();
  }

  const ranked = finiteRowsByDescendingValue(rows);
  if (ranked.length === 0) {
    return emptyRankedBarItems();
  }

  const { overLimit, truncated, paintLimit, expandKind } = resolveRankingPaintWindow({
    finiteCount: ranked.length,
    limit,
    expanded,
    expandLimit,
  });
  const windowed = windowRankedRows(ranked, direction, paintLimit, truncated);
  const items = windowed.map((row) => toRankedBarItem(row, scale));
  const pinned = appendPinnedRankedBarItem(ranked, windowed, pinnedId, scale);
  if (pinned) {
    items.push(pinned);
  }

  return {
    overLimit,
    truncated,
    paintLimit,
    expandKind,
    rankById: rankByDescendingValue(ranked),
    items,
  };
}

function appendPinnedRankedBarItem(
  ranked: readonly (RankedBarSourceRow & { value: number })[],
  windowed: readonly (RankedBarSourceRow & { value: number })[],
  pinnedId: string | undefined,
  scale: ContinuousColorScale,
): BarItem | null {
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

  return toRankedBarItem(pinnedRow, scale);
}
