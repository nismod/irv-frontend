/**
 * Storybook-only rich tooltip helpers for playfair chart stories.
 * Not part of the `@/lib/playfair` public API.
 */
import type { ReactNode } from 'react';

import { findNearestContinuousPointByX } from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import { defaultTableBarValueFormatter } from '@/lib/playfair/charts/shared/format/chartFormatters';
import type {
  ContinuousSeries,
  ContinuousSeriesHoverPayload,
  StackedBarItem,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { continuousLineHoverTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/continuousLineHoverTooltipPreset';
import { stackedBarTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/stackedBarTooltipPreset';
import { formatDecimal } from '@/lib/playfair/format/engine/compact';

/** Table-precision stacked tooltip — total + segment swatch rows. */
export function StoryStackedBarRichTooltip({ datum }: { datum: StackedBarItem }): ReactNode {
  return stackedBarTooltipPreset(datum, {
    formatTotal: defaultTableBarValueFormatter,
    formatSegmentValue: defaultTableBarValueFormatter,
  });
}

const formatContinuousTooltipValue = (value: number) => formatDecimal(value, 1);

/** Continuous-line tooltip with peer-series comparisons at the hovered x — story-only. */
export function createStoryContinuousLineHoverWithComparisons(series: readonly ContinuousSeries[]) {
  return function StoryContinuousLineHoverWithComparisons({
    datum,
  }: {
    datum: ContinuousSeriesHoverPayload;
  }): ReactNode {
    const comparisons = series
      .filter((entry) => entry.id !== datum.seriesId)
      .map((entry) => {
        const nearest = findNearestContinuousPointByX(entry.points, datum.x);

        return {
          id: entry.id,
          label: entry.label,
          y: nearest.y,
        };
      });

    return continuousLineHoverTooltipPreset(datum, {
      formatY: formatContinuousTooltipValue,
      formatX: formatContinuousTooltipValue,
      comparisons,
    });
  };
}
