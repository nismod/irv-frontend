import {
  stackedBarRowTotal,
  stackedBarSegmentRects,
} from '@/lib/playfair/charts/band/shared/bandBarGeometry';
import { BAND_VALUE_LABEL_TYPOGRAPHY } from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { BandValueLabelLayer } from '@/lib/playfair/charts/band/shared/BandValueLabelLayer';
import type { PreparedBandChartRow } from '@/lib/playfair/charts/band/shared/prepareBandChartRows';
import type { BandChartScales } from '@/lib/playfair/charts/band/shared/useBandChartScales';
import {
  CHART_COLORED_BAR_OPACITY,
  CHART_SEGMENT_COLORS,
} from '@/lib/playfair/charts/legend/chartLegendColors';
import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { Bar } from '@/lib/playfair/charts/shared/visxComposedExports';

import type { StackedBarEndLabel } from './stackedBarEndLabel';

/** A null callback result omits the label. It does not fall back to the row total. */
function resolveEndLabel(
  item: StackedBarItem,
  total: number,
  formatTotal: (total: number, item: StackedBarItem) => string,
  formatEndLabel?: (item: StackedBarItem) => StackedBarEndLabel | null,
): StackedBarEndLabel | null {
  if (formatEndLabel) {
    return formatEndLabel(item);
  }
  if (total <= 0) {
    return null;
  }
  return { text: item.totalLabel ?? formatTotal(total, item) };
}

type StackedBarLayerProps = {
  orientation: ResolvedBandChartOrientation;
  chartData: PreparedBandChartRow<StackedBarItem>[];
  scales: BandChartScales;
  formatTotal: (total: number, item: StackedBarItem) => string;
  formatEndLabel?: (item: StackedBarItem) => StackedBarEndLabel | null;
  segmentColors?: readonly string[];
};

/** Segment fills + optional end labels. Outline chrome is `BandRowOutlineLayer`. */
export function StackedBarLayer({
  orientation,
  chartData,
  scales,
  formatTotal,
  formatEndLabel,
  segmentColors = CHART_SEGMENT_COLORS,
}: StackedBarLayerProps) {
  return (
    <>
      {chartData.map((item) => {
        const categoryPosition = scales.categoryScale(item.id) ?? 0;
        const segmentRects = stackedBarSegmentRects(orientation, scales, item.id, item.segments);
        const total = stackedBarRowTotal(item.segments);
        const totalRect =
          segmentRects.length > 0 ? segmentRects[segmentRects.length - 1].rect : null;
        // All-zero stacks paint no segments — still pin the end label at the
        // value baseline (same as Size magnitude 0), not at categoryPosition as x.
        const valueBaseline = scales.valueScale(0);
        const labelX =
          orientation === 'horizontal'
            ? (totalRect?.x ?? valueBaseline) +
              (totalRect?.width ?? 0) +
              BAND_VALUE_LABEL_TYPOGRAPHY.horizontal.endGap
            : (totalRect?.x ?? categoryPosition);
        const labelY =
          orientation === 'horizontal'
            ? (totalRect?.y ?? categoryPosition)
            : (totalRect?.y ?? valueBaseline);
        const endLabel = resolveEndLabel(item, total, formatTotal, formatEndLabel);

        return (
          <g key={item.id} pointerEvents="none">
            {segmentRects.map(({ segmentId, rect }, index) => {
              const segment = item.segments.find((entry) => entry.id === segmentId);
              const fillColor = segment?.color ?? segmentColors[index % segmentColors.length];

              return (
                <Bar
                  key={segmentId}
                  x={rect.x}
                  y={rect.y}
                  width={rect.width}
                  height={rect.height}
                  fill={fillColor}
                  fillOpacity={CHART_COLORED_BAR_OPACITY}
                />
              );
            })}

            {endLabel ? (
              <BandValueLabelLayer
                orientation={orientation}
                x={labelX}
                y={labelY}
                bandwidth={scales.bandwidth}
                primary={endLabel.text}
                fill={endLabel.fill}
              />
            ) : null}
          </g>
        );
      })}
    </>
  );
}
