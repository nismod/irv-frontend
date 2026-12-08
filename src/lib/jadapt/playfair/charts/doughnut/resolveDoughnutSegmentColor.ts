import type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { chartSegmentColor } from '@/lib/playfair/legend/panel/chartLegendColors';

/** Explicit segment color, else the shared segment palette by index. */
export function resolveDoughnutSegmentColor(
  segment: Pick<DoughnutSegment, 'color'>,
  segmentIndex: number,
): string {
  return segment.color ?? chartSegmentColor(segmentIndex);
}
