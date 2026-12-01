import type { ComponentType, ReactNode } from 'react';

import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';

/** Render playfair `TooltipContent` for a resolved hover datum, or null when omitted. */
export function renderChartTooltipContent<T>(
  TooltipContent: ComponentType<ChartTooltipContentProps<T>> | undefined,
  datum: T,
): ReactNode {
  if (!TooltipContent) {
    return null;
  }

  return <TooltipContent datum={datum} />;
}
