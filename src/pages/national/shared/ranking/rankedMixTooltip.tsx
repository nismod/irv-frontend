import type { ReactNode } from 'react';

import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import {
  stackedBarTooltipPreset,
  type StackedBarSegmentCaption,
} from '@/lib/playfair/charts/tooltip/presets/stackedBarTooltipPreset';

type RankedMixTooltipOptions = {
  rank?: number;
  formatSegmentValue: (
    value: number,
    item: StackedBarItem,
    segmentId: string,
  ) => string | StackedBarSegmentCaption;
  /**
   * Optional muted name for the summary row (`Total population`). Omit for
   * unlabeled dual map-magnitude summaries (e.g. wind).
   */
  summaryLabel?: string;
  /**
   * Region summary under the title (composition total or dual magnitude).
   * Counterpart goes on `summarySuffix` (muted parenthesis).
   */
  summaryValue?: string;
  summarySuffix?: string;
};

/**
 * Mix ranking hover — place, muted rank on the title, optional region
 * summary (labeled composition total or unlabeled dual magnitude), then
 * each part. No map-metric segment-sum “Total:” row (`showTotal: false`).
 */
export function rankedMixTooltip(
  item: StackedBarItem,
  { rank, formatSegmentValue, summaryLabel, summaryValue, summarySuffix }: RankedMixTooltipOptions,
): ReactNode {
  return stackedBarTooltipPreset(item, {
    formatSegmentValue,
    rank,
    showTotal: false,
    summaryLabel,
    summaryValue,
    summarySuffix,
  });
}
