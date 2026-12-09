import type { ReactNode } from 'react';

import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import { mapInlineUnit } from '@/lib/playfair/legend/panel/choroplethLegendUnits';

type RankedBarTooltipOptions = {
  formatValue: NumberFormatter;
  /**
   * Ranking size-legend token — same unit source as map hover/callout via
   * `mapInlineUnit`.
   */
  sizeLegendLabel: string;
  /** Muted `(#n)` after the place name (same as Mix ranking). */
  rank?: number;
  /**
   * Muted inline after the figure — already wrapped. Dual/share only;
   * rank lives on the title. Size dual counterpart parentheses stay on
   * callout/map (`valueSuffix`), not ranking.
   */
  suffix?: string;
};

/**
 * Ranked-bar hover — size-legend unit on the figure (same policy as map),
 * muted rank after the place name.
 */
export function rankedBarTooltip(
  item: BarItem,
  { formatValue, sizeLegendLabel, rank, suffix }: RankedBarTooltipOptions,
): ReactNode {
  return barTooltipPreset(item, {
    formatValue: tooltipValueWithUnit(formatValue, mapInlineUnit(sizeLegendLabel)),
    rank,
    suffix,
  });
}
