/**
 * National figure mosaic sizing tokens — Overview and Map Detail share one
 * host (`NationalFigureMosaic` → mukhda `StageMasonry`). Column count and
 * height-aware packing live in `stageMasonryPack` / `StageMasonry`; these
 * constants are the National defaults passed in.
 */

/**
 * Ideal minimum column width as a CSS length (docs / comment coupling).
 * Prefer `NATIONAL_CHART_MIN_REM` for pixel math.
 */
export const NATIONAL_CHART_MIN = '28rem';

/** Numeric rem for `NATIONAL_CHART_MIN` — used with root font-size → px. */
export const NATIONAL_CHART_MIN_REM = 28;

/**
 * Max width per masonry column (docs / comment coupling).
 * Prefer `NATIONAL_CHART_MAX_REM` for the StageMasonry prop.
 */
export const NATIONAL_CHART_MAX = '48rem';

/** Numeric rem for `NATIONAL_CHART_MAX` — caps column stretch on wide hosts. */
export const NATIONAL_CHART_MAX_REM = 48;

/** Hard cap on mosaic columns. */
export const NATIONAL_FIGURE_MOSAIC_MAX_COLUMNS = 3;
