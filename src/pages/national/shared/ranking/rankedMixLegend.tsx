import type { ReactNode } from 'react';

import { chartSegmentColor } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSegmentItems } from '@/lib/playfair/legend/panel/ChartLegendSegmentItems';

/**
 * Mix ranking category legend in stack paint order — same left-to-right as
 * the bars. Data helper only: resolves colours then emits
 * `ChartLegendSegmentItems` (no flex / gap shell — `ChartFigure` owns wrap).
 * Prefer colours from the first painted row so ladder identity (e.g. wind
 * bands) matches the stacks; otherwise use the shared segment palette by
 * index. Read-only color key (no select / dismiss). Pair with
 * `ChartLegendEndLabelItem` for the **tip** map-metric unit only; Mix
 * subcategory absolute units live in tooltips.
 */
export function rankedMixLegend(
  segments: readonly { id: string; label: string }[],
  sampleSegments?: readonly { id: string; color?: string }[],
): ReactNode {
  const colorById = new Map<string, string>();
  for (const segment of sampleSegments ?? []) {
    if (segment.color) {
      colorById.set(segment.id, segment.color);
    }
  }

  return (
    <ChartLegendSegmentItems
      segments={segments.map((segment, index) => ({
        id: segment.id,
        label: segment.label,
        color: colorById.get(segment.id) ?? chartSegmentColor(index),
      }))}
    />
  );
}
