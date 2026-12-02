/** Measured plot content width at which band charts switch to vertical columns (auto mode). */
export const CHART_PANEL_VERTICAL_MIN_WIDTH_PX = 720;

/** Reference gallery width above the vertical auto threshold. */
export const WIDE_CHART_EXAMPLE_MIN_WIDTH_PX = CHART_PANEL_VERTICAL_MIN_WIDTH_PX + 64;

export const BAND_CHART_VERTICAL_HEIGHT = 220;

export const BAND_CHART_BAND_PADDING = 0.2;

/**
 * Painted band thickness for horizontal rows (px). Plot height is derived so
 * `scaleBand` bandwidth equals this; vertical columns still size from width.
 */
export const BAND_CHART_BAND_SIZE = 20;

export const BAND_CHART_DEFAULT_LABEL_MAX_LENGTH = 18;

/**
 * Horizontal band name column (tick, gap, truncated labels).
 * Shared by ranked, context, and stacked so sibling chart types keep a stable
 * category axis — labels ellipsis to the remaining text width.
 */
export const BAND_CHART_HORIZONTAL_CATEGORY_COLUMN_PX = 96;

/**
 * Horizontal ranked bar-end value column.
 * Compact bar-end (`999.99K`, `156.30K`) — not grouped integers.
 */
export const RANKED_BAR_VALUE_LABEL_MAX_CHARS = 7;

export const BAND_CHART_AXIS_LABEL_CHARACTER_WIDTH = 7;

export const BAND_CHART_SUBLABEL_CHARACTER_WIDTH = 6;

/** Vertical band charts (wide panel): slanted category ticks at this angle (degrees). */
export const BAND_CHART_SLANTED_CATEGORY_LABEL_ANGLE = -35;

/** Minimal left/right inset for vertical band plots (no y-axis ticks). */
export const BAND_CHART_VERTICAL_PLOT_GUTTER = 8;

/** Gap below the category tick before the slanted label anchor (px). */
export const BAND_CHART_SLANTED_CATEGORY_LABEL_TOP_GAP = 6;

/**
 * With textAnchor="end", shift the anchor right so the last glyph (or truncation
 * period) centers on the tick rather than its trailing edge.
 */
export const BAND_CHART_SLANTED_CATEGORY_LABEL_ANCHOR_DX = 3.5;

export const BAND_CHART_SLANTED_CATEGORY_LABEL_MAX_LENGTH = 36;

export const BAND_CHART_SLANTED_CATEGORY_BOTTOM_RESERVE = 64;

export const BAND_CHART_VALUE_BASELINE_LABEL_TOP_OFFSET = 6;
