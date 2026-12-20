import { resolveDoughnutSegmentColor } from '@/lib/playfair/charts/doughnut/resolveDoughnutSegmentColor';
import type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartLegendSegmentItems } from '@/lib/playfair/legend/panel/ChartLegendSegmentItems';

type DoughnutChartLegendProps = {
  segments: readonly DoughnutSegment[];
  /** Selected segment — semibold + underline on that legend row. */
  selectedId?: string | null;
  /**
   * When set, each row is a control that selects that segment id.
   * Idle rows get provisional hover (foreground only). Needed so zero /
   * missing arcs stay reachable. Dismiss-to-whole lives on `ChartSelectedCaption`.
   */
  onItemSelect?: (id: string) => void;
  /**
   * Same controlled highlight setter as the doughnut plot. Pointer/focus on a
   * selectable row strokes the matching wedge; does not open tooltips.
   */
  onHighlightChange?: (id: string | null) => void;
};

/**
 * Doughnut adapter — resolves segment colours, then
 * `ChartLegendSegmentItems` (spacing stays on `ChartLegend` /
 * `ChartLegendItem`). No row dismiss (composition pin clear is on
 * `ChartSelectedCaption`). Mix / composition legends are read-only color keys.
 */
export function DoughnutChartLegend({
  segments,
  selectedId = null,
  onItemSelect,
  onHighlightChange,
}: DoughnutChartLegendProps) {
  return (
    <ChartLegendSegmentItems
      segments={segments.map((entry, index) => ({
        id: entry.id,
        label: entry.label,
        color: resolveDoughnutSegmentColor(entry, index),
      }))}
      selectedId={selectedId}
      onItemSelect={onItemSelect}
      onHighlightChange={onHighlightChange}
    />
  );
}
