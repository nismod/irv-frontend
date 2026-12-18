import type { ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { ChartLegend } from '@/lib/playfair/legend/panel/ChartLegend';

type ChartFigureProps = {
  /**
   * Encoding legend rows only (Size, Mix, series, doughnut / stacked
   * categorical color keys). Wrapped once in `ChartLegend` — pass a fragment
   * of items, never a nested `ChartLegend`. Callers pass this via
   * `ChartSection` `legend`. Pin and meta StatCells stay on `ChartSection`
   * `selected` / `figures` — not here.
   */
  legend?: ReactNode;
  /**
   * Content under the graphic — e.g. Show all / more / less for ranked bars.
   * Stays in the figure column gap below `children`. Callers pass this via
   * `ChartSection` `footer`.
   */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * Body column: encoding legend, graphic, and footer.
 * Hosts mount `ChartSection` — it composes this helper. Chart-family stories
 * may import `ChartFigure` for legend+plot without StatBlock chrome. Owns the
 * single `ChartLegend` mount so wrap spacing stays one source of truth. Layout
 * only (`overflow-visible`); hover cards use `ChartPlotTooltip`.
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
