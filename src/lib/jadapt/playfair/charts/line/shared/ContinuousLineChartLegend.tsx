import { lorenzEqualityLineStyle } from '@/lib/playfair/charts/line/lorenz/lorenzEqualityLine';
import { resolveContinuousSeriesStroke } from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import type {
  ChartItemId,
  ContinuousSeries,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartLegendItem } from '@/lib/playfair/legend/panel/ChartLegendItem';
import { ChartLegendSeriesItems } from '@/lib/playfair/legend/panel/ChartLegendSeriesItems';
import { ChartLegendLineSwatch } from '@/lib/playfair/legend/panel/chartLegendSwatches';

type ContinuousLineChartLegendProps = {
  series: Pick<ContinuousSeries, 'id' | 'label' | 'stroke' | 'strokeDasharray'>[];
  /**
   * Lorenz equality diagonal row. Defaults off — set true when the chart
   * shows the diagonal.
   */
  showEqualityLine?: boolean;
  /**
   * Session / pin series — semibold + underline on that row (same cue as
   * doughnut legend and category bars). Dual-series curves pass the series id.
   */
  selectedId?: ChartItemId | null;
};

/**
 * Continuous-line adapter — resolves series strokes into
 * `ChartLegendSeriesItems`, plus an optional Lorenz equality guide row.
 * Equality composition stays here; the generic series-key list lives under
 * `legend/panel`.
 */
export function ContinuousLineChartLegend({
  series,
  showEqualityLine = false,
  selectedId = null,
}: ContinuousLineChartLegendProps) {
  const equality = lorenzEqualityLineStyle();

  return (
    <>
      {showEqualityLine ? (
        <ChartLegendItem
          swatch={
            <ChartLegendLineSwatch
              stroke={equality.stroke}
              strokeWidth={equality.strokeWidth}
              strokeDasharray={equality.strokeDasharray}
            />
          }
          label="Line of equality"
        />
      ) : null}
      <ChartLegendSeriesItems
        series={series.map((entry) => ({
          id: entry.id,
          label: entry.label,
          stroke: resolveContinuousSeriesStroke(entry),
          strokeDasharray: entry.strokeDasharray,
        }))}
        selectedId={selectedId}
      />
    </>
  );
}
