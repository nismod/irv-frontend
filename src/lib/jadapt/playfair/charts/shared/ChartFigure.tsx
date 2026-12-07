import type { ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { ChartLegend } from '@/lib/playfair/charts/legend/ChartLegend';

type ChartFigureProps = {
  /**
   * Encoding legend rows only (Size, Mix, series, doughnut / stacked
   * categorical color keys). This figure wraps them once in `ChartLegend` —
   * pass a fragment of items, never a nested `ChartLegend`. Categorical color
   * lists use `ChartLegendSegmentItems` (adapters may resolve colors only).
   * Mount the pin on ChartSection `selected` — not here. Meta StatCell
   * readouts mount on ChartSection `figures` (StatBlock header, after
   * Selected) so they are not grouped with this legend band.
   */
  legend?: ReactNode;
  /**
   * Content under the graphic — e.g. Show all / more / less for ranked bars.
   * Stays in the figure column gap below `children`.
   */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * Column layout: encoding legend, graphic, and footer.
 * Owns the single `ChartLegend` mount for the panel so wrap spacing stays
 * one source of truth. Hover cards use `ChartPlotTooltip` (fixed body portal,
 * viewport flip) — this root is layout only (`overflow-visible`).
 */
export function ChartFigure({ legend, footer, children }: ChartFigureProps) {
  const hasLegend = hasRenderableContent(legend);

  return (
    <div className="flex h-auto w-full shrink-0 flex-col gap-(--play-chart-figure-gap) overflow-visible">
      {hasLegend ? <ChartLegend>{legend}</ChartLegend> : null}
      {children}
      {footer ?? null}
    </div>
  );
}
