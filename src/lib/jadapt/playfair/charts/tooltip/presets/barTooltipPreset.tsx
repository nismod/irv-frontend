import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartTooltip } from '@/lib/playfair/charts/tooltip/ChartTooltip';
import { ChartTooltipMetricRow } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipMetricRow';
import { ChartTooltipTitle } from '@/lib/playfair/charts/tooltip/primitives/ChartTooltipTitle';
import { resolveBandItemDisplayValue } from '@/lib/playfair/charts/tooltip/primitives/resolveBandItemDisplayValue';
import { resolveSignDeltaColor } from '@/lib/playfair/charts/tooltip/primitives/resolveSignDeltaColor';

type BarTooltipPresetOptions = {
  formatValue: (value: number, item: BarItem) => string;
  /** Encoding name under the category title (muted). */
  subtitle?: string;
  /** Prefix on the value row, such as "Change: ". */
  metricLabel?: string;
  /** Muted `(#n)` on the title — ranking Size / place hovers. */
  rank?: number;
  /**
   * Muted parenthesis on the value row, already wrapped by `formatParenthetical`.
   * Dual/share counterparts only — rank lives on the title via `rank`.
   */
  suffix?: string;
  /**
   * When the row has no `color`, swatch the sign of the value.
   * Year-change rows use this. Scale-colored rows pass `color` instead.
   */
  signSwatch?: boolean;
};

/**
 * Bar hover — category title (optional muted rank), optional encoding subtitle,
 * value with optional colour swatch and muted parenthesis. Import explicitly;
 * not a chart default.
 */
export function barTooltipPreset(
  item: BarItem,
  { formatValue, subtitle, metricLabel, rank, suffix, signSwatch = false }: BarTooltipPresetOptions,
): ReactNode {
  const mark = barMarkValue(item.value);
  const displayValue =
    mark == null ? null : resolveBandItemDisplayValue({ ...item, value: mark }, formatValue);
  const swatch =
    item.color ?? (signSwatch && mark != null ? resolveSignDeltaColor(mark) : undefined);

  return (
    <ChartTooltip>
      <ChartTooltipTitle rank={rank}>{item.label}</ChartTooltipTitle>
      {subtitle ? (
        <TypeText as="p" step="meta" emphasis="muted" className="min-w-0 break-words">
          {subtitle}
        </TypeText>
      ) : null}
      {displayValue != null ? (
        <ChartTooltipMetricRow
          label={metricLabel}
          value={displayValue}
          suffix={suffix}
          swatch={swatch}
        />
      ) : null}
      {item.sublabel ? (
        <TypeText as="p" step="meta" emphasis="muted">
          {item.sublabel}
        </TypeText>
      ) : null}
    </ChartTooltip>
  );
}
