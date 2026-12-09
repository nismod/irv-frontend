import { formatParenthetical } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import {
  countPercentSizeDualReadout,
  mixSegmentDualCaption,
  type SizeDualReadoutParts,
} from '@/lib/playfair/legend/panel/sizeDualCaptions';

import type { WindDisplayMode } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { tropicalCycloneWindValueFormatter } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindFormat';
import { KM2_LABEL } from '@/pages/national/shared/format/km2Format';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';

const areaFormatter = tropicalCycloneWindValueFormatter('area');
const percentFormatter = tropicalCycloneWindValueFormatter('percentage');

/** Absolute with unit for Percentage muted counterpart (`5.34K km²`). */
function areaWithUnit(n: number): string {
  return `${areaFormatter(n)} ${KM2_LABEL}`;
}

/** Size / map / callout dual — medium viz + muted counterpart parenthesis. */
export type WindDualReadout = SizeDualReadoutParts;

/**
 * Size dual for ranking, map hover, and selection callout.
 * Dual primary is number-only; map/rank append `km²` via `mapInlineUnit`.
 * Muted Absolute counterpart includes `km²` (`formatAbsoluteInSuffix`).
 */
export function windSizeDualReadout({
  isPercentage,
  value,
  counterpart,
}: {
  isPercentage: boolean;
  value: number;
  counterpart: number | null | undefined;
}): WindDualReadout | null {
  return countPercentSizeDualReadout({
    isPercentage,
    value,
    counterpart,
    formatAbsolute: areaFormatter,
    formatAbsoluteInSuffix: areaWithUnit,
    formatPercent: percentFormatter,
  });
}

/**
 * Mix tooltip region summary under the place title — one dual line that
 * follows Absolute↔Percentage display mode. Cumulative selected-threshold
 * magnitude (share of region exposed), not Mix band share. Percent is
 * spelled `% exposed` so it does not read like a category row’s bare `%`
 * of the stack. Counterpart sits in a muted paren.
 *
 * | Mode       | Value              | Muted suffix        |
 * |------------|--------------------|---------------------|
 * | Percentage | `{%} exposed`      | `({compact} km²)`   |
 * | Absolute   | `{compact} km²`    | `({%} exposed)`     |
 */
export function windMixRegionSummary({
  isPercentage,
  percent,
  areaKm2,
}: {
  isPercentage: boolean;
  percent: number | null | undefined;
  areaKm2: number | null | undefined;
}): { value: string; suffix?: string } | null {
  const percentText =
    percent != null && Number.isFinite(percent) ? `${percentFormatter(percent)} exposed` : null;
  const absoluteText =
    areaKm2 != null && Number.isFinite(areaKm2) ? `${areaFormatter(areaKm2)} ${KM2_LABEL}` : null;

  if (isPercentage) {
    if (percentText == null) {
      return null;
    }
    return {
      value: percentText,
      suffix: absoluteText != null ? formatParenthetical(absoluteText) : undefined,
    };
  }

  if (absoluteText == null) {
    return null;
  }
  return {
    value: absoluteText,
    suffix: percentText != null ? formatParenthetical(percentText) : undefined,
  };
}

/**
 * Mix category caption — absolute band area emphatic (with `km²`), composition
 * share always muted. Does not follow display mode (stack share ≠ % of region
 * exposed). Unit lives on the value — End label only keys the tip map metric.
 *
 * | Value              | Muted suffix |
 * |--------------------|--------------|
 * | `{compact} km²`    | `({%})`      |
 */
export function windMixSegmentCaption({
  sharePercent,
  areaKm2,
}: {
  sharePercent: number;
  areaKm2: number | null | undefined;
}): { value: string; suffix?: string } {
  const absoluteText = areaKm2 != null && Number.isFinite(areaKm2) ? areaWithUnit(areaKm2) : null;

  return mixSegmentDualCaption({
    percentText: peoplePercentFormatter(sharePercent),
    absoluteText,
  });
}

/** Opposite display mode for dual-encoding joins. */
export function windCounterpartDisplayMode(displayMode: WindDisplayMode): WindDisplayMode {
  return displayMode === 'area' ? 'percentage' : 'area';
}
