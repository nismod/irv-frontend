import type { ReactNode } from 'react';

type ChartLegendProps = {
  children: ReactNode;
};

/**
 * Chart-panel legend shell (Mix, doughnut, stacked, size keys).
 * Lives under `playfair/charts/legend` — not map/stage encoding legends in
 * `playfair/legend` (`ContinuousColorLegend`, `QualitativeLegend`).
 *
 * Owns `gap-x` / `gap-y` so categorical color keys share one wrap rhythm.
 * Mount only from `ChartFigure` — callers pass legend children as a fragment,
 * never nest another `ChartLegend`.
 */
export function ChartLegend({ children }: ChartLegendProps) {
  return <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">{children}</div>;
}
