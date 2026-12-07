import type { ReactNode } from 'react';

/**
 * Column units when wide, or `"full"` for `1 / -1`.
 * Default when omitted on a tile: `STAGE_MOSAIC_SPAN_HALF`.
 * `6` is treated as full-row.
 */
export type StageMosaicSpan = 1 | 2 | 3 | 4 | 5 | 6 | 'full';

/**
 * Wide track count. Span integers are units of this grid.
 * Six tracks allow weighted pairs (`2`|`4`) as well as equal halves (`3`|`3`).
 * Must stay equal to `repeat(N, …)` in `stageMosaic.css`.
 */
export const STAGE_MOSAIC_COLUMNS = 6;

/** Half of `STAGE_MOSAIC_COLUMNS` — default omitted tile span when wide. */
export const STAGE_MOSAIC_SPAN_HALF = 3 satisfies StageMosaicSpan;

/** One cell in `StageMosaic`. */
export type StageMosaicTile = {
  id: string;
  /**
   * Wide column span in units of `STAGE_MOSAIC_COLUMNS`. Default half.
   * `"full"` (or `6`) spans the entire row. Narrow containers ignore the
   * numeric span and stack every tile full-width.
   */
  span?: StageMosaicSpan;
  children: ReactNode;
};

/**
 * Min mosaic inline size for the multi-column breakpoint.
 * Must stay equal to the hardcoded `@container … (min-width: 48rem)` in
 * `stageMosaic.css`. Container queries often ignore `var()` in the condition.
 */
export const STAGE_MOSAIC_WIDE_MIN = '48rem';
