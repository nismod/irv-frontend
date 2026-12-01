import type { ReactNode } from 'react';

type ChartLegendProps = {
  children: ReactNode;
};

/**
 * Sole wrap shell for chart-panel encoding legends. Owns `gap-x` / `gap-y`
 * so categorical color keys (Mix, doughnut, stacked) share one wrap rhythm.
 * Mount only from `ChartFigure` — callers pass legend children as a fragment,
 * never nest another `ChartLegend`. Vertical gap is content-independent for
 * single-line keys; label length may change whether a row wraps, not how far
 * apart wrapped rows sit.
 */
export function ChartLegend({ children }: ChartLegendProps) {
  return <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">{children}</div>;
}
