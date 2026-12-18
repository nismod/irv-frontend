import { ChartLegendItem } from '@/lib/playfair/legend/panel/ChartLegendItem';
import { ChartLegendLineSwatch } from '@/lib/playfair/legend/panel/chartLegendSwatches';

export type ChartLegendSeries = {
  id: string;
  label: string;
  stroke: string;
  strokeDasharray?: string;
};

type ChartLegendSeriesItemsProps = {
  series: readonly ChartLegendSeries[];
  /**
   * Selected / pinned series — semibold + underline on that row (same cue as
   * categorical segment keys).
   */
  selectedId?: string | null;
};

/**
 * Generic series stroke-key list for chart panels (continuous line families).
 * Callers resolve stroke colours before passing rows — this list has no chart
 * recipe knowledge. Wrap gap lives on `ChartLegend` (via `ChartFigure`);
 * row line-box lives on `ChartLegendItem`.
 */
export function ChartLegendSeriesItems({ series, selectedId = null }: ChartLegendSeriesItemsProps) {
  return (
    <>
      {series.map((entry) => (
        <ChartLegendItem
          key={entry.id}
          swatch={
            <ChartLegendLineSwatch stroke={entry.stroke} strokeDasharray={entry.strokeDasharray} />
          }
          label={entry.label}
          emphasized={selectedId != null && entry.id === selectedId}
        />
      ))}
    </>
  );
}
