/** Uncolored magnitude bar fill. `--primary` follows light and dark. */
export const CHART_BAR_COLOR = 'var(--play-chart-bar)';
export const CHART_POSITIVE_DELTA_COLOR = 'var(--play-chart-positive-delta)';
export const CHART_NEGATIVE_DELTA_COLOR = 'var(--play-chart-negative-delta)';
export const CHART_GUIDE_LINE_COLOR = 'var(--play-chart-guide-line)';

/** Fill opacity when a bar or swatch has an explicit colour. */
export const CHART_COLORED_BAR_OPACITY = 0.85;
/** Fill opacity for uncolored magnitude bars and the Size: swatch. */
export const CHART_NEUTRAL_BAR_OPACITY = 0.62;

/**
 * Default part-to-whole segment fills (stacked, doughnut, Mix).
 * Tableau 10 via `--play-chart-segment-*` (d3 `schemeTableau10`). Override
 * per segment via `color`. Ten slots so six-band charts (e.g. wind) do not wrap.
 *
 * Use paint-order (`chartSegmentColor` / `chartSegmentColorForId`) for
 * identity ladders. For valenced or two-peer comparisons use the named
 * semantic aliases below — do not take index `1` (orange) for “good”.
 */
export const CHART_SEGMENT_COLORS = [
  'var(--play-chart-segment-1)',
  'var(--play-chart-segment-2)',
  'var(--play-chart-segment-3)',
  'var(--play-chart-segment-4)',
  'var(--play-chart-segment-5)',
  'var(--play-chart-segment-6)',
  'var(--play-chart-segment-7)',
  'var(--play-chart-segment-8)',
  'var(--play-chart-segment-9)',
  'var(--play-chart-segment-10)',
] as const;

/** Tableau blue — baseline / reference curves and first peer in a pair. */
export const CHART_BASELINE_COLOR = CHART_SEGMENT_COLORS[0];
/** Tableau green — benefit / adapted / avoided (“good”). */
export const CHART_BENEFIT_COLOR = CHART_SEGMENT_COLORS[4];
/** Tableau turquoise — second peer when the pair has no valence. */
export const CHART_PEER_COLOR = CHART_SEGMENT_COLORS[3];
/**
 * Tableau yellow — Sex composition peer (Female).
 * Prefer over Age paint-order slots 1–4 (blue/orange/red/teal) and Facility
 * Type blue/teal. Not for benefit valence.
 */
export const CHART_YELLOW_COLOR = CHART_SEGMENT_COLORS[5];
/**
 * Tableau purple — Sex composition peer (Male).
 * Pair with `CHART_YELLOW_COLOR`; not Facility Type or benefit valence.
 */
export const CHART_PURPLE_COLOR = CHART_SEGMENT_COLORS[6];

/** Default fill by paint order — Total Mix, doughnut wedges, identity ladders. */
export function chartSegmentColor(index: number): string {
  return CHART_SEGMENT_COLORS[index % CHART_SEGMENT_COLORS.length];
}

/**
 * Segment fill for a category id in a fixed ladder.
 * Use when the painted subset may be filtered (e.g. wind bands above a
 * threshold) or when place composition and Mix must share identity colors —
 * paint-order index would shift. Prefer `chartSegmentColor(index)` when the
 * painted list is always the full ladder in ladder order.
 */
export function chartSegmentColorForId(id: string, orderedIds: readonly string[]): string {
  const index = orderedIds.indexOf(id);
  return chartSegmentColor(index < 0 ? 0 : index);
}
