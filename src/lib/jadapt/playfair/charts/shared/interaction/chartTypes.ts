export type ChartItemId = string;

export type BandChartOrientation = 'horizontal' | 'vertical' | 'auto';

/**
 * Controlled highlight — outline chrome, axis tick, and tooltip read
 * `highlightedId`. Wire `onHighlightChange` to the same state setter so hover
 * updates appearance.
 */
export type ChartHoverProps = {
  highlightedId?: ChartItemId | null;
  onHighlightChange?: (id: ChartItemId | null) => void;
};

/**
 * Controlled highlight plus optional click selection.
 * `selectedId` drives persistent selection outline + tick underline;
 * `onItemSelect` updates caller state. Hover and selection are independent —
 * wire only the loops the caller needs.
 */
export type ChartHighlightProps = ChartHoverProps & {
  selectedId?: ChartItemId | null;
  onItemSelect?: (id: ChartItemId) => void;
  /**
   * When false, clears local tooltip and highlight (inactive plot that stays
   * mounted under `pointer-events-none`, e.g. Magnitude/Mix ranking).
   */
  interactionActive?: boolean;
};

/** Band chart family interaction surface — same props on every band recipe. */
export type BandChartInteractionProps = ChartHighlightProps;

/** Shared band row — category label + numeric bar value. */
export type BandChartItem = {
  id: ChartItemId;
  label: string;
  value: number;
  color?: string;
  valueLabel?: string;
};

/** Minimum row shape for band chart category axis preparation. */
export type BandChartRowBase = {
  id: ChartItemId;
  label: string;
  sublabel?: string;
};

/**
 * One bar per category. Order is the caller's.
 * `value: null` keeps the category tick and draws no bar and no end number.
 * Zero is a real length. `emphasized` and `underlined` mark the category tick.
 */
export type BarItem = Omit<BandChartItem, 'value'> & {
  value: number | null;
  sublabel?: string;
  emphasized?: boolean;
  underlined?: boolean;
};

/** Dashed value-axis guide. A line at 0 replaces the numeric zero tick. */
export type BarReferenceLine = {
  value: number;
  label?: string;
  sublabel?: string;
  /** Draw the dashed stroke. Defaults to true. */
  showLine?: boolean;
};

/** Part-to-whole — fill width within a full context track per category. */
export type ContextBarItem = BandChartItem & {
  contextValue: number;
  /** Fill width when it differs from `value` (e.g. per-capita bar vs absolute label). Defaults to `value`. */
  barValue?: number;
  /** Pre-formatted share line; defaults to percent-of-`contextValue` (e.g. `"35% of 120"`). */
  sublabel?: string;
};

/**
 * One stack segment. `value: null` skips the segment fill (pending).
 * Zero is a real length of zero and is not drawn. Positive values stack.
 */
export type StackedBarSegment = {
  id: string;
  label: string;
  value: number | null;
  color?: string;
};

/**
 * Composite magnitude — ordered segments sum to the row total.
 * A row with only null segment values keeps the category tick and draws no bar.
 */
export type StackedBarItem = {
  id: string;
  label: string;
  segments: StackedBarSegment[];
  totalLabel?: string;
};

/**
 * One doughnut wedge. Caller order is paint order.
 * `value: null` skips the arc (pending/missing). Zero skips the arc but stays
 * in the legend and remains selectable. Positive values draw wedges.
 * Color falls back to chart segment defaults when omitted.
 */
export type DoughnutSegment = {
  id: ChartItemId;
  label: string;
  value: number | null;
  color?: string;
};

export type YearSeriesPoint = {
  year: number;
  value: number | null;
};

/** One finite (x, y) sample on a continuous line. */
export type ContinuousPoint = {
  x: number;
  y: number;
};

/**
 * One path on a continuous-line chart (Lorenz, return-period, …).
 * Points are ordered by ascending `x` after normalization.
 */
export type ContinuousSeries = {
  id: ChartItemId;
  label: string;
  points: ContinuousPoint[];
  stroke?: string;
  strokeDasharray?: string;
};

/** Nearest-point hover payload for continuous-line charts. */
export type ContinuousSeriesHoverPayload = {
  seriesId: ChartItemId;
  label: string;
  x: number;
  y: number;
  stroke: string;
  seriesIndex: number;
};

/**
 * Continuous-line selection from a tick or nearest-point plot click.
 * Axis ticks pass `x` only; plot hits also pass `seriesId` so dual-peer
 * charts (e.g. Healthcare / Schools) can write facility + X together.
 */
export type ContinuousLineSelection = {
  x: number;
  /** Present for nearest-point plot hits; omitted for axis tick clicks. */
  seriesId?: ChartItemId;
};
