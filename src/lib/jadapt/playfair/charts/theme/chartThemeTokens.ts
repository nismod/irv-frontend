export const CHART_MUTED_FOREGROUND_VAR = 'var(--muted-foreground)';
export const CHART_GUIDE_LINE_VAR = 'var(--play-chart-guide-line)';

/** Foreground outline width for selected / highlighted marks (band + doughnut). */
export const CHART_SELECTION_STROKE_WIDTH = 2;

/**
 * Axis tick / title opacity. Resting axis **lines** and tick marks are also
 * opaque — quietness comes from muted color (`CHART_MUTED_FOREGROUND_VAR`),
 * not alpha. Do not stack fades (matches idle StatCell meta labels).
 */
export const CHART_AXIS_TICK_LABEL_OPACITY = 1;
/**
 * Layout math only (band reserves). Painted size uses
 * `CHART_AXIS_TICK_FONT_SIZE_CSS` → `--play-chart-axis-label-size`.
 */
export const CHART_AXIS_TICK_FONT_SIZE = 12;
export const CHART_AXIS_TICK_FONT_SIZE_CSS = 'var(--play-chart-axis-label-size)';
export const CHART_AXIS_TICK_LENGTH = 4;
export const CHART_AXIS_BOTTOM_TICK_LABEL_DY = '0.125em';
export const CHART_AXIS_LEFT_TICK_LABEL_DX = '-0.25em';
export const CHART_AXIS_LEFT_TICK_LABEL_DY = '0.25em';
/** Bottom margin reserve for x-axis tick labels on continuous / year series. */
export const CHART_AXIS_BOTTOM_RESERVE = 34;

/**
 * Brush selection washes (single-year box / range fill / outline / handle).
 * Translucent on purpose — not resting axis chrome (axes stay opaque muted).
 */
export const CHART_BRUSH_SELECTION_FILL_OPACITY = 0.15;
export const CHART_BRUSH_SELECTION_RANGE_FILL_OPACITY = 0.12;
export const CHART_BRUSH_SELECTION_STROKE_OPACITY = 0.5;
export const CHART_BRUSH_HANDLE_STROKE_OPACITY = 0.45;
