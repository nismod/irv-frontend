import type { DoughnutPaintSegment } from './prepareDoughnutArcs';

const TAU = Math.PI * 2;

/**
 * One laid-out wedge for {@link DoughnutArcLayer}.
 * Matches the d3-pie / visx `Pie` arc datum shape: `endAngle - startAngle`
 * includes `padAngle`, and the path generator insets the pad when drawing.
 * `value` stays the segment’s true measure (tooltip / legend), not the
 * painted span.
 */
export type DoughnutArcDatum = {
  data: DoughnutPaintSegment;
  startAngle: number;
  endAngle: number;
  padAngle: number;
  value: number;
  index: number;
};

export type LayoutDoughnutArcsOptions = {
  /** Radians of gap carved from each wedge (d3-style). Clamped ≥ 0. */
  padAngle: number;
  /**
   * Minimum **painted** span (radians) after pad. Each wedge reserves this
   * floor first; the leftover circle is split by true value share. When
   * `n · minAngle` exceeds the available span, the floor is scaled down so
   * the ring can still close.
   */
  minAngle: number;
};

/**
 * Assign start/end angles for positive doughnut segments.
 * Each painted span is at least `minAngle` (when the circle allows), then
 * remaining angle is split by true `value` so the ring still sums to
 * `2π − n·pad`. Caller order is preserved (same as visx `pieSort={null}`).
 */
export function layoutDoughnutArcs(
  paint: readonly DoughnutPaintSegment[],
  { padAngle, minAngle }: LayoutDoughnutArcsOptions,
): DoughnutArcDatum[] {
  const n = paint.length;
  if (n === 0) {
    return [];
  }

  const pad = Math.max(0, padAngle);
  // d3.pie caps pad so n·pad cannot exceed the full circle.
  const padEffective = Math.min(pad, TAU / n);
  const available = TAU - n * padEffective;

  const total = paint.reduce((sum, segment) => sum + segment.value, 0);
  if (!(total > 0) || !(available > 0)) {
    return [];
  }

  // Reserve a visible floor per wedge, then split the leftover by value.
  // (Floor-then-renormalize would shrink tiny wedges back under minAngle.)
  let floor = Math.max(0, minAngle);
  if (n * floor > available) {
    floor = available / n;
  }
  const remaining = available - n * floor;
  const painted = paint.map((segment) => floor + (remaining * segment.value) / total);

  const arcs: DoughnutArcDatum[] = [];
  let start = 0;
  for (let i = 0; i < n; i += 1) {
    const segment = paint[i]!;
    const span = painted[i]!;
    const end = start + span + padEffective;
    arcs.push({
      data: segment,
      startAngle: start,
      endAngle: end,
      padAngle: padEffective,
      value: segment.value,
      index: i,
    });
    start = end;
  }

  return arcs;
}
