import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import { legendTitleWithUnit } from '@/lib/playfair/legend/panel/legendTitleWithUnit';

import { windBandsForThreshold } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindExclusiveBands';
import {
  chartTitleWithRp,
  type WindReturnPeriod as SharedWindReturnPeriod,
} from '@/pages/national/shared/controls/returnPeriod';
import { KM2_LABEL } from '@/pages/national/shared/format/km2Format';

/** The spec names no default; the first option is the initial value. */
export const TROPICAL_CYCLONE_WIND_TITLE = 'Tropical Cyclone Wind';

export const TROPICAL_CYCLONE_WIND_DESCRIPTION =
  'The spatial extent of tropical-cyclone wind hazard across subnational areas, from return-period wind-speed maps.';

/** Empty-state when this country has no tropical-cyclone wind series. */
export const TROPICAL_CYCLONE_WIND_EMPTY = 'No tropical-cyclone wind for this country.';

export const WIND_RETURN_PERIOD_INFO =
  'These are design return periods. A 100-year design return period describes wind speeds with a 1% annual probability of being equalled or exceeded under the model assumptions. It is not a forecast or a cyclone expected to occur once every 100 years.';

export const WIND_THRESHOLD_LABEL = 'Wind Threshold';

export const WIND_THRESHOLD_INFO =
  'Minimum category. Areas at that category or higher are included.';

export const WIND_DISPLAY_MODE_LABEL = 'Display Mode';

export const WIND_DISPLAY_MODE_INFO =
  'Show affected area in square kilometres or as a percentage of the subnational area.';

export type WindReturnPeriod = SharedWindReturnPeriod;

export type WindThreshold =
  'tropical_storm_plus' | 'cat1plus' | 'cat2plus' | 'cat3plus' | 'cat4plus' | 'cat5plus';

export const WIND_THRESHOLD_OPTIONS: SelectOption<WindThreshold>[] = [
  { value: 'tropical_storm_plus', label: 'Tropical Storm+' },
  { value: 'cat1plus', label: 'Category 1+' },
  { value: 'cat2plus', label: 'Category 2+' },
  { value: 'cat3plus', label: 'Category 3+' },
  { value: 'cat4plus', label: 'Category 4+' },
  { value: 'cat5plus', label: 'Category 5+' },
];

/**
 * Exclusive mix of intensity — not a map encoding.
 * Do not pass these ids to `setThreshold`.
 */
export type WindBand = 'tropical_storm' | 'cat1' | 'cat2' | 'cat3' | 'cat4' | 'cat5';

export const WIND_BAND_OPTIONS: readonly { value: WindBand; label: string }[] = [
  { value: 'tropical_storm', label: 'Tropical Storm' },
  { value: 'cat1', label: 'Category 1' },
  { value: 'cat2', label: 'Category 2' },
  { value: 'cat3', label: 'Category 3' },
  { value: 'cat4', label: 'Category 4' },
  { value: 'cat5', label: 'Category 5' },
];

/** Cumulative nested thresholds — map / card control series. */
export const WIND_THRESHOLD_CHART_TITLE = 'Exposed Area by Wind Threshold';

/**
 * Exclusive storm-category mix — readout only; not a map encoding.
 * Scoped to the selected cumulative threshold (same bands as ranking Mix);
 * Share center is that threshold, not a generic Total.
 */
export const WIND_CATEGORY_CHART_TITLE = 'Exposed Area by Wind Category';

/**
 * Full Mix stack segments — `WindBand` ids only. Never pass these to
 * `setThreshold`. Prefer `windMixSegmentsForThreshold` at the ranking chart.
 */
export const WIND_MIX_SEGMENTS = WIND_BAND_OPTIONS.map(({ value, label }) => ({
  id: value,
  label,
}));

/**
 * Mix legend / stack segments for the selected cumulative threshold.
 * Exclusive parts that sum to that `*plus` metric.
 */
export function windMixSegmentsForThreshold(
  threshold: WindThreshold,
): readonly { id: WindBand; label: string }[] {
  const bands = new Set(windBandsForThreshold(threshold));
  return WIND_MIX_SEGMENTS.filter((segment) => bands.has(segment.id));
}

/** Title Case measure for ranking / map / overview curve titles. */
export const TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE = 'Exposed Area';

/** RP curve title — measure + RP. Threshold stays on the subtitle. */
export const TROPICAL_CYCLONE_WIND_RETURN_PERIOD_CURVE_TITLE = chartTitleWithRp(
  TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE,
);

/** Sentence-case measure for the curve value axis (unit via axis helper). */
const TROPICAL_CYCLONE_WIND_EXPOSED_AREA_AXIS = 'Exposed area';

export type WindDisplayMode = 'area' | 'percentage';

export const WIND_DISPLAY_MODE_OPTIONS: SegmentedControlOption<WindDisplayMode>[] = [
  { id: 'area', label: 'Area (km²)' },
  { id: 'percentage', label: 'Percentage (%)' },
];

/**
 * Compact unit for legends and size fields.
 * Callout may omit this when the formatter already carries the glyph (``%``).
 */
const WIND_DISPLAY_UNIT: Record<WindDisplayMode, string> = {
  area: KM2_LABEL,
  percentage: '%',
};

/** Threshold name. Display mode and unit stay off this line — use on subtitles. */
export function windThresholdLabel(threshold: WindThreshold): string {
  return WIND_THRESHOLD_OPTIONS.find((option) => option.value === threshold)?.label ?? threshold;
}

/**
 * Callout unit under the formatted value.
 * Empty for percent — ``%`` is already on the number in the same typeface.
 */
export function tropicalCycloneWindSliceUnit(displayMode: WindDisplayMode): string {
  if (displayMode === 'percentage') {
    return '';
  }
  return WIND_DISPLAY_UNIT[displayMode];
}

/**
 * Ranking / map measure title — mode-agnostic (`Exposed Area`).
 * Absolute vs % lives on the figure (`km²` / `%`); threshold and RP stay on
 * subtitles.
 */
export function tropicalCycloneWindSliceLabel(): string {
  return TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE;
}

/**
 * Size legend / map unit token. Percentage names the quantity (`% of region
 * exposed`); Absolute stays the compact unit (`km²`). Curve axes keep
 * `WIND_DISPLAY_UNIT` — not this string. Leading `%` still drives
 * `mapInlineUnit` / `colorLegendUnit`.
 */
export function tropicalCycloneWindSizeLegendLabel(displayMode: WindDisplayMode): string {
  if (displayMode === 'percentage') {
    return '% of region exposed';
  }
  return WIND_DISPLAY_UNIT.area;
}

/**
 * Curve Y-axis — sentence-case Exposed area + unit.
 * Threshold belongs on `chartSubtitle`, not here.
 */
export function tropicalCycloneWindCurveAxisLabel(displayMode: WindDisplayMode): string {
  return legendTitleWithUnit(
    TROPICAL_CYCLONE_WIND_EXPOSED_AREA_AXIS,
    WIND_DISPLAY_UNIT[displayMode],
  );
}
