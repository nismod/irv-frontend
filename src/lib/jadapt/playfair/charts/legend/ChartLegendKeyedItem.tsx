import type { ReactNode } from 'react';

import { ChartLegendItem } from '@/lib/playfair/charts/legend/ChartLegendItem';

type ChartLegendKeyedItemProps = {
  /** Encoding mark. Omit for text-only keys (e.g. Mix End label). */
  swatch?: ReactNode;
  /** Muted prefix — e.g. `Size:`, `Size & color:`, or `End label & order:`. */
  keyLabel: string;
  /** Field or quantity name after the key. */
  valueLabel: string;
  /** Optional muted suffix after the value — e.g. ` (#10)`. */
  valueSuffix?: string;
};

/**
 * Encoding legend row: optional swatch, muted key, value, optional muted
 * suffix. Selection pins use `ChartSelectedCaption`, not this row.
 */
export function ChartLegendKeyedItem({
  swatch,
  keyLabel,
  valueLabel,
  valueSuffix,
}: ChartLegendKeyedItemProps) {
  return (
    <ChartLegendItem
      swatch={swatch}
      label={
        <>
          {keyLabel} <span className="font-medium text-foreground">{valueLabel}</span>
          {valueSuffix ?? null}
        </>
      }
    />
  );
}
