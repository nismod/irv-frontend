import type { ReactNode } from 'react';

import type { ContinuousSeriesHoverPayload } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartTooltip } from '@/lib/playfair/charts/tooltip/ChartTooltip';
import { ChartTooltipMetricRow } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipMetricRow';
import { ChartTooltipTitle } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipTitle';

export type ContinuousLineComparisonRow = {
  id: string;
  label: string;
  y: number;
};

/**
 * Continuous-line hover. By default formatted x is the title and y is the value.
 * Pass `xLabel` and `yLabel` when both axes are the same kind of number: the
 * series name becomes the title and each axis is a labeled row.
 * The series name is omitted on a single unlabeled curve; when comparison rows
 * are present, the hovered series and each comparison are labeled.
 * Recipes use this as the default tooltip body; callers may pass `TooltipContent` instead.
 */
export function continuousLineHoverTooltipPreset(
  payload: ContinuousSeriesHoverPayload,
  {
    formatY,
    formatX,
    comparisons = [],
    xLabel,
    yLabel,
  }: {
    formatY: (value: number) => string;
    formatX: (value: number) => string;
    comparisons?: ContinuousLineComparisonRow[];
    /**
     * With `yLabel`, the title is the series name and each axis is its own row.
     * Omit both for a return-period hover: formatted x is the title, y is the value.
     */
    xLabel?: string;
    yLabel?: string;
  },
): ReactNode {
  const hasComparisons = comparisons.length > 0;
  const labeledAxes = xLabel != null && yLabel != null;

  return (
    <ChartTooltip>
      <ChartTooltipTitle>{labeledAxes ? payload.label : formatX(payload.x)}</ChartTooltipTitle>
      {labeledAxes ? (
        <ChartTooltipMetricRow label={`${xLabel}: `} value={formatX(payload.x)} />
      ) : null}
      <ChartTooltipMetricRow
        label={labeledAxes ? `${yLabel}: ` : hasComparisons ? `${payload.label}: ` : undefined}
        value={formatY(payload.y)}
      />
      {comparisons.map((comparison) => (
        <ChartTooltipMetricRow
          key={comparison.id}
          label={`${comparison.label}: `}
          value={formatY(comparison.y)}
        />
      ))}
    </ChartTooltip>
  );
}
