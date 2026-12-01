import type { ComponentType, ReactNode } from 'react';

/** Props passed to playfair `TooltipContent` components. */
export type ChartTooltipContentProps<T> = {
  datum: T;
};

/**
 * Playfair tooltip slot for composed charts and XY recipes.
 * Not visx `renderTooltip` — that shape is visx-only on `StyledXYChart`.
 */
export type PlayfairChartTooltipProps<T> = {
  TooltipContent?: ComponentType<ChartTooltipContentProps<T>>;
};
