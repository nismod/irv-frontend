import type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import { resolveDoughnutSegmentColor } from './resolveDoughnutSegmentColor';

/** Segment with resolved fill — legend and tooltip always use this list. */
export type PreparedDoughnutSegment = DoughnutSegment & {
  color: string;
};

/**
 * Paint wedge — positive finite value only.
 * Null and zero stay on the prepared legend list without an arc.
 */
export type DoughnutPaintSegment = PreparedDoughnutSegment & {
  value: number;
};

/**
 * Resolve colors for every segment (caller order) and the positive subset
 * that draws arcs. Zero and null never contribute angle.
 */
export function prepareDoughnutArcs(segments: readonly DoughnutSegment[]): {
  prepared: PreparedDoughnutSegment[];
  paint: DoughnutPaintSegment[];
} {
  const prepared = segments.map((segment, index) => ({
    ...segment,
    color: resolveDoughnutSegmentColor(segment, index),
  }));

  const paint = prepared.filter(
    (segment): segment is DoughnutPaintSegment =>
      segment.value != null && Number.isFinite(segment.value) && segment.value > 0,
  );

  return { prepared, paint };
}
