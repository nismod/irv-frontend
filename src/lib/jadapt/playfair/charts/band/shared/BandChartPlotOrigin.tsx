import type { ReactNode } from 'react';

import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import { Group } from '@/lib/playfair/charts/shared/visxComposedExports';

type BandChartPlotOriginProps = {
  margin: ChartMargin;
  children: ReactNode;
};

/** Inner plot coordinate origin (after margin inset). */
export function BandChartPlotOrigin({ margin, children }: BandChartPlotOriginProps) {
  return (
    <Group top={margin.top} left={margin.left}>
      {children}
    </Group>
  );
}
