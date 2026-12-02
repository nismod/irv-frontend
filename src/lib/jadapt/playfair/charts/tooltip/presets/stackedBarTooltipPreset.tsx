import type { ReactNode } from 'react';

import { stackedBarRowTotal } from '@/lib/playfair/charts/band/shared/bandBarGeometry';
import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartTooltip } from '@/lib/playfair/charts/tooltip/ChartTooltip';
import { formatRankSuffix } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import { ChartTooltipMetricRow } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipMetricRow';
import { ChartTooltipTitle } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipTitle';

export type StackedBarSegmentCaption = {
  value: string;
  /** Muted trailing paren on the value line (e.g. counterpart unit). */
  suffix?: string;
};

/**
 * Stacked bar hover — row title, optional region summary under the title,
 * optional segment sum, then segment rows with inline swatches.
 * Zero segments stay in the list (`$0` / `0%`) so fixed ladders (avoided /
 * Mix parts) do not drop rows; null segments stay omitted. The sum is named
 * "Total" unless `totalLabel` is passed. That name is the tooltip only; the
 * number at the end of the bar is unchanged. 100% share rankings pass
 * `showTotal: false` and may pass `summaryValue` instead (optionally labeled
 * via `summaryLabel`, no swatch). Import explicitly; not a chart default.
 */
export function stackedBarTooltipPreset(
  item: StackedBarItem,
  {
    formatTotal,
    formatSegmentValue,
    totalLabel,
    rank,
    showTotal = true,
    summaryLabel,
    summaryValue,
    summarySuffix,
  }: {
    formatTotal?: (total: number, item: StackedBarItem) => string;
    formatSegmentValue: (
      value: number,
      item: StackedBarItem,
      segmentId: string,
    ) => string | StackedBarSegmentCaption;
    /**
     * Name for the segment sum. Tooltip only — the bar end stays the number.
     * Defaults to `item.totalLabel`, then "Total".
     */
    totalLabel?: string;
    rank?: number;
    /**
     * When false, omit the sum row (100% share stacks). Rank sits on the
     * title. When true, rank suffixes the Total value row instead.
     */
    showTotal?: boolean;
    /**
     * Optional muted field name for the summary row (`Total population: `).
     * Same label style as segment rows; never a swatch. Omit for unlabeled
     * dual map-magnitude summaries (e.g. wind value + counterpart).
     */
    summaryLabel?: string;
    /**
     * Region summary under the title (composition total or dual magnitude).
     * Primary `summaryValue` is medium; `summarySuffix` is muted inline
     * (counterpart parenthesis).
     */
    summaryValue?: string;
    summarySuffix?: string;
  },
): ReactNode {
  const total = stackedBarRowTotal(item.segments);
  const visibleSegments = item.segments.filter(
    (segment): segment is StackedBarItem['segments'][number] & { value: number } =>
      segment.value != null && Number.isFinite(segment.value) && segment.value >= 0,
  );
  const sumLabel = totalLabel ?? item.totalLabel ?? 'Total';
  const rankSuffix = formatRankSuffix(rank);
  const summaryFieldLabel =
    summaryLabel != null && summaryLabel !== '' ? `${summaryLabel}: ` : undefined;

  return (
    <ChartTooltip>
      <ChartTooltipTitle rank={!showTotal ? rank : undefined}>{item.label}</ChartTooltipTitle>
      {summaryValue != null && summaryValue !== '' ? (
        <ChartTooltipMetricRow
          label={summaryFieldLabel}
          value={summaryValue}
          suffix={summarySuffix}
        />
      ) : null}
      {showTotal && formatTotal && total > 0 ? (
        <ChartTooltipMetricRow
          label={`${sumLabel}: `}
          value={formatTotal(total, item)}
          suffix={rankSuffix}
        />
      ) : null}
      {visibleSegments.map((segment) => {
        const caption = formatSegmentValue(segment.value, item, segment.id);
        const resolved = typeof caption === 'string' ? { value: caption } : caption;
        return (
          <ChartTooltipMetricRow
            key={segment.id}
            label={`${segment.label}: `}
            value={resolved.value}
            suffix={resolved.suffix}
            swatch={segment.color}
          />
        );
      })}
    </ChartTooltip>
  );
}
