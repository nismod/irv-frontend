import type { ReactNode } from 'react';

import { StageMasonry } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StageMasonry';

import {
  NATIONAL_CHART_MAX_REM,
  NATIONAL_CHART_MIN_REM,
  NATIONAL_FIGURE_MOSAIC_MAX_COLUMNS,
} from '@/pages/national/shared/detail/nationalPanelSizes';

/** Layout role on a National figure mosaic tile. */
export type NationalFigureTileRole = 'controls' | 'profile' | 'chart' | 'ranking';

export type NationalFigureTile = {
  id: string;
  role: NationalFigureTileRole;
  node: ReactNode;
};

type NationalFigureMosaicProps = {
  /**
   * Authored chart / profile / ranking tiles in display order (no silent
   * reorder). Ranking — when present — must be the last tile and appear at
   * most once.
   *
   * Layout delegates to mukhda `StageMasonry`: N =
   * min(maxColumns, tileCount, floor(width / min)); tallest-first into the
   * shortest column; columns ordered by min authored index; tiles stay
   * stable siblings (absolute placement — local Share|Compare state survives
   * repack). Overview and Map Detail share this host. Ranking Top 10 vs
   * expand/pin stays on `useRankingInteraction`.
   */
  tiles: readonly NationalFigureTile[];
  /**
   * Overview-only leading controls tile (cell width). Prepended before
   * `tiles` as `role: "controls"`. Detail omits this — knobs stay on the
   * drawer card. Packs with other tiles (tallest-first densify).
   */
  controls?: ReactNode;
  /**
   * Cap on columns for this mosaic (default
   * `NATIONAL_FIGURE_MOSAIC_MAX_COLUMNS`). Still respects tileCount and
   * host width — never opens empty tracks or ignores a narrow host.
   */
  maxColumns?: number;
};

/**
 * Thin National wrapper over mukhda `StageMasonry`.
 * Ranking-last assert lives here; packing lives in mukhda. Profile tiles use
 * `StatBlockGrid` auto-fit inside the cell (no mosaic 1-col override).
 * Optional `controls` is the Overview figure-control tile — one prepend site
 * for every layer body.
 */
export function NationalFigureMosaic({
  tiles,
  controls,
  maxColumns = NATIONAL_FIGURE_MOSAIC_MAX_COLUMNS,
}: NationalFigureMosaicProps) {
  const mosaicTiles: NationalFigureTile[] =
    controls != null
      ? [{ id: 'controls', role: 'controls', node: controls }, ...tiles]
      : [...tiles];

  if (mosaicTiles.length === 0) {
    return null;
  }

  assertRankingLast(mosaicTiles);

  return (
    <StageMasonry
      minColumnRem={NATIONAL_CHART_MIN_REM}
      maxColumnRem={NATIONAL_CHART_MAX_REM}
      maxColumns={maxColumns}
      items={mosaicTiles.map((tile) => ({
        id: tile.id,
        node: tile.node,
      }))}
    />
  );
}

/**
 * Ranking must be last and unique. Fail loud — do not reorder authored tiles.
 */
function assertRankingLast(tiles: readonly NationalFigureTile[]): void {
  const rankingIndexes: number[] = [];
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i].role === 'ranking') {
      rankingIndexes.push(i);
    }
  }
  if (rankingIndexes.length === 0) {
    return;
  }
  if (rankingIndexes.length > 1) {
    throw new Error(
      `NationalFigureMosaic: at most one ranking tile allowed (found ${rankingIndexes.length}).`,
    );
  }
  if (rankingIndexes[0] !== tiles.length - 1) {
    throw new Error('NationalFigureMosaic: ranking tile must be last in the authored tile list.');
  }
}
