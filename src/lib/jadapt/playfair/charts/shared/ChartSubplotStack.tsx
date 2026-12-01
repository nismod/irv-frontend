import type { ReactNode } from 'react';

type ChartSubplotStackProps = {
  children: ReactNode;
};

/**
 * Vertical stack of `ChartSubplot`s for ChartSection / ChartFigure body.
 * Spacing uses `--play-chart-subplot-stack-*` (gap between plots; padding-top
 * under the legend, stacked on `--play-chart-figure-gap`). Pass a shared
 * `xDomain` from `sharedBarValueDomain` to sibling horizontal `BarChart`s —
 * domain and stable gutters keep bar lengths comparable across subplots.
 */
export function ChartSubplotStack({ children }: ChartSubplotStackProps) {
  return (
    <div
      className="flex flex-col"
      style={{
        gap: 'var(--play-chart-subplot-stack-gap)',
        paddingTop: 'var(--play-chart-subplot-stack-padding-top)',
      }}
    >
      {children}
    </div>
  );
}
