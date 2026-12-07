import { ChartLegendItem } from '@/lib/playfair/charts/legend/ChartLegendItem';
import { ChartLegendLineSwatch } from '@/lib/playfair/charts/legend/chartLegendSwatches';
import { lorenzEqualityLineStyle } from '@/lib/playfair/charts/line/lorenz/lorenzEqualityLine';
import { resolveContinuousSeriesStroke } from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import type {
  ChartItemId,
  ContinuousSeries,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';

type ContinuousLineChartLegendProps = {
  series: Pick<ContinuousSeries, 'id' | 'label' | 'stroke' | 'strokeDasharray'>[];
  /**
   * Lorenz equality diagonal row. Defaults off — set true when the chart
   * shows the diagonal.
   */
  showEqualityLine?: boolean;
  /**
   * Session / pin series — semibold + underline on that row (same cue as
   * doughnut legend and category bars). Peer dual curves pass facility id.
   */
  selectedId?: ChartItemId | null;
};

/** Legend rows for continuous-line recipes (series strokes + optional equality guide). */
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
      {series.map((entry) => (
        <ChartLegendItem
          key={entry.id}
          swatch={
            <ChartLegendLineSwatch
              stroke={resolveContinuousSeriesStroke(entry)}
              strokeDasharray={entry.strokeDasharray}
            />
          }
          label={entry.label}
          emphasized={selectedId != null && entry.id === selectedId}
        />
      ))}
    </>
  );
}
