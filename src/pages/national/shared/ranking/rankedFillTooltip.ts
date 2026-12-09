import type { ReactNode } from 'react';

import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import { rankedBarTooltip } from '@/pages/national/shared/ranking/rankedBarTooltip';
import {
  resolveNationalFillFigure,
  type NationalFillFigureSource,
} from '@/pages/national/shared/series/nationalFillCaptions';

/** Fill shape for Magnitude ranking tooltips (Size dual and plain fills). */
export type RankedFillTooltipSource = NationalFillFigureSource & {
  sizeLegendLabel: string;
  formatValue: NumberFormatter;
};

/**
 * Magnitude ranking hover from a national fill.
 * Size dual layers rewrite the primary via `sizeDualReadout` (no counterpart
 * parenthesis here — callout/map keep `valueSuffix`; rank stays on the value).
 * Dual primary stays number-only; `rankedBarTooltip` appends the unit from
 * `sizeLegendLabel` the same way as map hover/callout.
 * Missing / non-finite marks stay on the bare formatter + unit.
 */
export function rankedFillTooltip(
  datum: BarItem,
  fill: RankedFillTooltipSource,
  rank?: number,
): ReactNode {
  const mark = barMarkValue(datum.value);
  if (mark == null) {
    return rankedBarTooltip(datum, {
      formatValue: fill.formatValue,
      sizeLegendLabel: fill.sizeLegendLabel,
      rank,
    });
  }

  const figure = resolveNationalFillFigure(fill, datum.id, mark);
  return rankedBarTooltip(datum, {
    formatValue: () => figure?.primary ?? fill.formatValue(mark),
    sizeLegendLabel: fill.sizeLegendLabel,
    rank,
  });
}
