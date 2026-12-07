import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import {
  CHART_AXIS_TICK_FONT_SIZE,
  CHART_AXIS_TICK_LENGTH,
} from '@/lib/playfair/charts/theme/chartThemeTokens';

/**
 * Fixed gutters for continuous curve charts (return-period, Lorenz) that paint
 * both axis titles.
 *
 * Layout from the plot origin toward the SVG edge:
 *   tick column (mark + short tick text) → title gap → axis title → outer pad
 *
 * Y tick defaults are step-aware with branded compact at `|v| ≥ 1000` (see
 * `createContinuousAxisTickFormatter`). Keep labels within the character
 * budget. No live measurement — metric switches do not resize the plot.
 */

/** Per-character estimate for continuous axis ticks. */
export const CONTINUOUS_AXIS_LABEL_CHARACTER_WIDTH = 7;

/**
 * Compact / decimal axis ticks we budget for (`100K`, `1.2M`, `0.5`).
 * Longer paints are a formatter bug, not a gutter concern.
 */
export const CONTINUOUS_Y_TICK_CHARS = 4;

/** Shared gap between tick labels and the axis title (X and Y). */
export const CONTINUOUS_AXIS_TITLE_GAP = 8;

/** Pad beyond the axis title’s outer edge to the SVG edge. */
export const CONTINUOUS_AXIS_OUTER_PAD = 4;

/** Tick mark + reserved text column for left-axis numbers. */
export const CONTINUOUS_Y_TICK_COLUMN =
  CHART_AXIS_TICK_LENGTH + CONTINUOUS_Y_TICK_CHARS * CONTINUOUS_AXIS_LABEL_CHARACTER_WIDTH;

/**
 * Distance from the plot origin to the rotated y-axis title centre.
 * The title’s near edge clears the tick column by `CONTINUOUS_AXIS_TITLE_GAP`.
 */
export const CONTINUOUS_Y_AXIS_LABEL_OFFSET =
  CONTINUOUS_Y_TICK_COLUMN + CONTINUOUS_AXIS_TITLE_GAP + CHART_AXIS_TICK_FONT_SIZE / 2;

/** Left margin: hugs the rotated title (no dead strip outside it). */
export const CONTINUOUS_CURVE_MARGIN_LEFT =
  CONTINUOUS_Y_AXIS_LABEL_OFFSET + CHART_AXIS_TICK_FONT_SIZE / 2 + CONTINUOUS_AXIS_OUTER_PAD;

/** Bottom tick row: mark + label font (dy is optical, not a second reserve). */
const CONTINUOUS_X_TICK_ROW = CHART_AXIS_TICK_LENGTH + CHART_AXIS_TICK_FONT_SIZE;

/**
 * Distance from the plot bottom to the x-axis title baseline.
 * Same rhythm as Y: tick row → title gap → title. The extra fontSize puts the
 * title *top* at tickRow + titleGap (baseline anchoring), so the gap is not
 * eaten by the title’s ink the way a bare tickRow + gap would be.
 */
export const CONTINUOUS_X_AXIS_LABEL_OFFSET =
  CONTINUOUS_X_TICK_ROW + CONTINUOUS_AXIS_TITLE_GAP + CHART_AXIS_TICK_FONT_SIZE;

/** Bottom margin: baseline + descender room + outer pad. */
export const CONTINUOUS_CURVE_MARGIN_BOTTOM =
  CONTINUOUS_X_AXIS_LABEL_OFFSET + CHART_AXIS_TICK_FONT_SIZE / 4 + CONTINUOUS_AXIS_OUTER_PAD;

/** Default return-period / continuous-curve frame margins. */
export function continuousCurveChartMargin(overrides?: Partial<ChartMargin>): ChartMargin {
  return {
    top: 16,
    right: 20,
    bottom: CONTINUOUS_CURVE_MARGIN_BOTTOM,
    left: CONTINUOUS_CURVE_MARGIN_LEFT,
    ...overrides,
  };
}
