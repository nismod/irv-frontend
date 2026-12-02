import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import {
  divergingBarRectProps,
  rankedBarRectProps,
} from '@/lib/playfair/charts/band/shared/bandBarGeometry';
import {
  BAND_VALUE_LABEL_TYPOGRAPHY,
  resolveDivergingValueLabelStyle,
} from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { BandValueLabelLayer } from '@/lib/playfair/charts/band/shared/BandValueLabelLayer';
import type { PreparedBandChartRow } from '@/lib/playfair/charts/band/shared/prepareBandChartRows';
import type { BandChartScales } from '@/lib/playfair/charts/band/shared/useBandChartScales';
import {
  CHART_BAR_COLOR,
  CHART_COLORED_BAR_OPACITY,
  CHART_NEGATIVE_DELTA_COLOR,
  CHART_NEUTRAL_BAR_OPACITY,
  CHART_POSITIVE_DELTA_COLOR,
} from '@/lib/playfair/charts/legend/chartLegendColors';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { Bar } from '@/lib/playfair/charts/shared/visxComposedExports';

type BarLayerProps = {
  orientation: ResolvedBandChartOrientation;
  baseline: 'zero' | 'center';
  chartData: PreparedBandChartRow<BarItem>[];
  scales: BandChartScales;
  formatValue: (value: number, item: BarItem) => string;
  defaultBarColor?: string;
  coloredBarOpacity?: number;
  neutralBarOpacity?: number;
};

function barFill(
  item: BarItem,
  value: number,
  baseline: 'zero' | 'center',
  defaultBarColor: string,
) {
  if (item.color) {
    return item.color;
  }

  if (baseline === 'center') {
    return value >= 0 ? CHART_POSITIVE_DELTA_COLOR : CHART_NEGATIVE_DELTA_COLOR;
  }

  return defaultBarColor;
}

/** Fills + end labels for prepared rows. Outline chrome is `BandRowOutlineLayer`. */
export function BarLayer({
  orientation,
  baseline,
  chartData,
  scales,
  formatValue,
  defaultBarColor = CHART_BAR_COLOR,
  coloredBarOpacity = CHART_COLORED_BAR_OPACITY,
  neutralBarOpacity = CHART_NEUTRAL_BAR_OPACITY,
}: BarLayerProps) {
  const center = baseline === 'center';

  return (
    <>
      {chartData.map((item) => {
        const value = barMarkValue(item.value);
        if (value == null) {
          return null;
        }
        const rect = center
          ? divergingBarRectProps(orientation, scales, item.id, value, 0)
          : rankedBarRectProps(orientation, scales, item.id, value);
        const label = item.valueLabel ?? formatValue(value, item);
        const endLabel = center
          ? resolveDivergingValueLabelStyle(orientation, value >= 0, {
              x: rect.x,
              y: rect.y,
              width: rect.width,
              height: rect.height,
              bandwidth: scales.bandwidth,
            })
          : null;
        const fill = barFill(item, value, baseline, defaultBarColor);

        return (
          <g key={item.id} pointerEvents="none">
            <Bar
              x={rect.x}
              y={rect.y}
              width={rect.width}
              height={rect.height}
              fill={fill}
              fillOpacity={item.color || center ? coloredBarOpacity : neutralBarOpacity}
            />
            {endLabel ? (
              <BandValueLabelLayer
                orientation={orientation}
                x={endLabel.x}
                y={endLabel.y}
                bandwidth={scales.bandwidth}
                primary={label}
                textAnchor={endLabel.textAnchor}
                dominantBaseline={endLabel.dominantBaseline}
                point
              />
            ) : (
              <BandValueLabelLayer
                orientation={orientation}
                x={
                  orientation === 'horizontal'
                    ? rect.x + rect.width + BAND_VALUE_LABEL_TYPOGRAPHY.horizontal.endGap
                    : rect.x
                }
                y={rect.y}
                bandwidth={scales.bandwidth}
                primary={label}
              />
            )}
          </g>
        );
      })}
    </>
  );
}
