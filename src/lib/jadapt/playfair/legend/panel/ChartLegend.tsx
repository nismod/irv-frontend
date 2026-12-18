import type { ReactNode } from 'react';

type ChartLegendProps = {
  children: ReactNode;
};

/**
 * Sole wrap shell for figure-panel legend keys. Owns `gap-x` / `gap-y` so
 * Size, Mix, series, and categorical color keys share one wrap rhythm.
 * Mount only from `ChartFigure` (product panels pass legend via
 * `ChartSection`, which forwards into `ChartFigure`). Pass legend children as
 * a fragment — never nest another `ChartLegend`. Vertical gap is
 * content-independent for single-line keys; label length may change whether a
 * row wraps, not how far apart wrapped rows sit.
 */
export function ChartLegend({ children }: ChartLegendProps) {
  return <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">{children}</div>;
}
