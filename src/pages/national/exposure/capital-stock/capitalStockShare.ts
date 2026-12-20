import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import {
  countPercentSizeDualReadout,
  mixSegmentDualCaption,
  type SizeDualReadoutParts,
} from '@/lib/playfair/legend/panel/sizeDualCaptions';

import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';
import { compactUsdFormatter } from '@/pages/national/shared/format/usdFormat';

export type CapitalStockDualReadout = SizeDualReadoutParts;

/**
 * Size dual for subset sectors (sector share of this place’s total capital
 * stock). Measure noun is `sliceLabel`; `$` / `%` live on the figure.
 * Callout/map keep muted `(counterpart)`; Size rank is viz + `#n` only.
 *
 * | Mode       | primary           | valueSuffix   |
 * |------------|-------------------|---------------|
 * | Percentage | `{%}`             | `($compact)`  |
 * | Absolute   | compact `$`       | `({%})`       |
 *
 * Absolute primary uses fill `formatValue` (compact tip/hover); map callout
 * densifies via `formatCalloutValue`. Percentage muted Absolute stays
 * compact. Absolute % is derived client-side from USD + published total
 * (API is USD only). Mix helpers below are separate.
 */
export function capitalStockSizeDualReadout({
  isPercentage,
  value,
  total,
  absoluteSubset,
  formatValue,
}: {
  isPercentage: boolean;
  value: number;
  /** Absolute total capital stock for this admin unit. */
  total: number | null | undefined;
  /**
   * Absolute sector USD — Percentage muted counterpart.
   * Unused in Absolute mode (share is derived from `value` + `total`).
   */
  absoluteSubset: number | null | undefined;
  /** Active mode formatter (bare `%` or compact USD). */
  formatValue: NumberFormatter;
}): CapitalStockDualReadout | null {
  const counterpart = isPercentage ? absoluteSubset : shareOfTotalPercent(value, total);

  return countPercentSizeDualReadout({
    isPercentage,
    value,
    counterpart,
    formatAbsolute: formatValue,
    formatAbsoluteInSuffix: compactUsdFormatter,
    formatPercent: isPercentage ? formatValue : peoplePercentFormatter,
  });
}

/** Mix tooltip field name for Exposure Total capital Mix summary. */
export const CAPITAL_STOCK_MIX_TOTAL_LABEL = 'Total capital stock';

/**
 * Mix tooltip region summary for Total Mix — labeled compact USD line under
 * the place title (ranking Mix is Total-only). No swatch. Pass `label` for
 * Risk loss Mix (`Total loss`).
 */
export function capitalStockMixTotalSummary({
  absoluteUsd,
  label = CAPITAL_STOCK_MIX_TOTAL_LABEL,
}: {
  absoluteUsd: number | null | undefined;
  label?: string;
}): { label: string; value: string } | null {
  if (absoluteUsd == null || !Number.isFinite(absoluteUsd)) {
    return null;
  }
  return {
    label,
    value: compactUsdFormatter(absoluteUsd),
  };
}

/**
 * Mix sector caption — absolute USD emphatic (compact `$`), composition share
 * always muted. Does not follow display mode (sector stack share ≠ map
 * `% of capital`). `$` on the figure is the unit (no trailing `USD`); End
 * label only keys the tip map metric.
 *
 * | Value       | Muted suffix |
 * |-------------|--------------|
 * | `$1.23M`    | `({%})`      |
 */
export function capitalStockMixSegmentCaption({
  sharePercent,
  absoluteUsd,
}: {
  sharePercent: number;
  absoluteUsd: number | null | undefined;
}): { value: string; suffix?: string } {
  const absoluteText =
    absoluteUsd != null && Number.isFinite(absoluteUsd) ? compactUsdFormatter(absoluteUsd) : null;

  return mixSegmentDualCaption({
    percentText: peoplePercentFormatter(sharePercent),
    absoluteText,
  });
}
