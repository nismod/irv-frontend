import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { ChartLegendColorSquareSwatch } from '@/lib/playfair/charts/legend/chartLegendSwatches';

type ChartTooltipMetricRowProps = {
  /** Muted field name before the value. Omit for value-only rows (e.g. ranked). */
  label?: ReactNode;
  value: ReactNode;
  /**
   * Optional muted suffix on the value line — rank `(#n)`, dual counterpart
   * parenthesis, etc. Already wrapped when using `formatParenthetical`.
   */
  suffix?: ReactNode;
  /** Inline colour mark — centered to the first text line. */
  swatch?: string;
};

function MetricValue({ value, suffix }: { value: ReactNode; suffix?: ReactNode }) {
  return (
    <span className="min-w-0 break-words">
      <TypeText as="span" step="body" weight="medium">
        {value}
      </TypeText>
      {suffix ? (
        <TypeText as="span" step="body" emphasis="muted">
          {suffix}
        </TypeText>
      ) : null}
    </span>
  );
}

/**
 * Metric row — optional muted label, medium value, optional muted suffix.
 * Same `body` scale as map `CursorTooltipReadout` values (not plot `meta`
 * end labels). Optional `swatch` sits left, vertically centered with the text.
 */
export function ChartTooltipMetricRow({
  label,
  value,
  suffix,
  swatch,
}: ChartTooltipMetricRowProps) {
  const hasLabel = label != null && label !== '';

  const body = (
    <p className="min-w-0 break-words">
      {hasLabel ? (
        <TypeText as="span" step="body" emphasis="muted">
          {label}
        </TypeText>
      ) : null}
      <MetricValue value={value} suffix={suffix} />
    </p>
  );

  if (!swatch) {
    return body;
  }

  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <ChartLegendColorSquareSwatch color={swatch} />
      {body}
    </div>
  );
}
