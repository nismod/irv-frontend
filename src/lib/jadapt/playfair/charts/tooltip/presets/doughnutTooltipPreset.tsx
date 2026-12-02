import type { ReactNode } from 'react';

import type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartTooltip } from '@/lib/playfair/charts/tooltip/ChartTooltip';
import { ChartTooltipMetricRow } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipMetricRow';
import { ChartTooltipTitle } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipTitle';

type DoughnutTooltipPresetOptions = {
  formatValue: (value: number, segment: DoughnutSegment) => string;
  /** Muted parenthesis on the value row (e.g. share of total). */
  suffix?: string;
};

/**
 * Doughnut hover — segment title, value with swatch, optional muted parenthesis.
 * Import explicitly; not a chart default.
 */
export function doughnutTooltipPreset(
  segment: DoughnutSegment & { color?: string },
  { formatValue, suffix }: DoughnutTooltipPresetOptions,
): ReactNode {
  const mark =
    segment.value != null && Number.isFinite(segment.value) && segment.value >= 0
      ? segment.value
      : null;

  return (
    <ChartTooltip>
      <ChartTooltipTitle>{segment.label}</ChartTooltipTitle>
      {mark != null ? (
        <ChartTooltipMetricRow
          value={formatValue(mark, segment)}
          swatch={segment.color}
          suffix={suffix}
        />
      ) : null}
    </ChartTooltip>
  );
}
