import { chartSegmentColor } from '@/lib/playfair/charts/legend/chartLegendColors';
import type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';

/** Explicit segment color, else the shared segment palette by index. */
export function resolveDoughnutSegmentColor(
  segment: Pick<DoughnutSegment, 'color'>,
  segmentIndex: number,
): string {
  return segment.color ?? chartSegmentColor(segmentIndex);
}
