import {
  countPercentSizeDualReadout,
  type SizeDualReadoutParts,
} from '@/lib/playfair/legend/panel/sizeDualCaptions';

import type { RiverFloodMetric } from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { riverFloodValueFormatter } from '@/pages/national/hazard/river-flooding/riverFloodingFormat';
import { KM2_LABEL } from '@/pages/national/shared/format/km2Format';

const areaFormatter = riverFloodValueFormatter('flooded_area');
const percentFormatter = riverFloodValueFormatter('area_flooded_percentage');

/** Absolute with unit for Percentage muted counterpart (`5.34K km²`). */
function areaWithUnit(n: number): string {
  return `${areaFormatter(n)} ${KM2_LABEL}`;
}

/** Size / map / callout dual — medium viz + muted counterpart parenthesis. */
export type RiverFloodDualReadout = SizeDualReadoutParts;

/**
 * Linked extent metrics that share a Size dual (same RP, km² ↔ % of region).
 * Depth metrics are not dual-encoded.
 */
export function riverFloodShowsSizeDual(metric: RiverFloodMetric): boolean {
  return metric === 'flooded_area' || metric === 'area_flooded_percentage';
}

/**
 * Opposite extent metric for Size dual joins.
 * Null for depth — those series have no linked twin.
 */
export function riverFloodExtentCounterpartMetric(
  metric: RiverFloodMetric,
): 'flooded_area' | 'area_flooded_percentage' | null {
  switch (metric) {
    case 'flooded_area':
      return 'area_flooded_percentage';
    case 'area_flooded_percentage':
      return 'flooded_area';
    case 'mean_flood_depth':
    case 'p90_flood_depth':
      return null;
  }
}

/**
 * Size dual for Flooded Area / Percent Flooded — ranking, map hover, callout.
 * Absolute `km²` trails via `mapInlineUnit` on map/rank/callout; Percentage
 * muted counterpart keeps `km²` in the parenthesis. Depth does not use this.
 *
 * | Surface   | Percent Flooded                 | Flooded Area                        |
 * |-----------|---------------------------------|-------------------------------------|
 * | Callout   | `{%}` + muted `({compact} km²)` | `{compact} km²` + muted `({%})`     |
 * | Map/rank  | `{%}` + muted                   | `{compact} km²` + muted `({%})`     |
 */
export function riverFloodSizeDualReadout({
  isPercentage,
  value,
  counterpart,
}: {
  isPercentage: boolean;
  value: number;
  counterpart: number | null | undefined;
}): RiverFloodDualReadout | null {
  return countPercentSizeDualReadout({
    isPercentage,
    value,
    counterpart,
    formatAbsolute: areaFormatter,
    formatAbsoluteInSuffix: areaWithUnit,
    formatPercent: percentFormatter,
  });
}
