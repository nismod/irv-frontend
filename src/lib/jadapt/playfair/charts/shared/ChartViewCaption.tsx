import type { ReactNode } from 'react';

import { ChartCaptionKey } from '@/lib/playfair/charts/shared/ChartCaptionKey';

type ChartViewCaptionProps = {
  /** Size/Mix, mark, or sort caption controls. Middots stay in the caller or RankedBarSortCaption. */
  children: ReactNode;
};

/**
 * Keyed presentation row under the chart subtitle.
 * Chart-local only — how this plot is drawn (Size/Mix, Share/Compare,
 * Highest/Lowest). Not dashboard route “view” (rail / drawer). Does not own
 * control state; wrap caption buttons as `children`.
 */
export function ChartViewCaption({ children }: ChartViewCaptionProps) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1">
      <ChartCaptionKey>View:</ChartCaptionKey>
      {children}
    </span>
  );
}
