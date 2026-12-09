import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import { legendTitleWithUnit } from '@/lib/playfair/legend/panel/legendTitleWithUnit';

import type { FloodReturnPeriod } from '@/pages/national/shared/controls/returnPeriod';
import { KM2_LABEL } from '@/pages/national/shared/format/km2Format';

/** The spec names no default; the first option is the initial value. */
export const RIVER_FLOODING_TITLE = 'River Flooding';

export const RIVER_FLOODING_DESCRIPTION =
  'The extent and intensity of river flooding across subnational areas, from JRC return-period flood maps.';

export const RIVER_FLOOD_RETURN_PERIOD_INFO =
  'These are design return periods. A 100-year design return period describes a flood with a 1% annual probability of being equalled or exceeded under the model assumptions.';

export const RIVER_FLOOD_METRIC_LABEL = 'Hazard Metric';

export const RIVER_FLOOD_METRIC_INFO =
  'Flooded area, percentage of the region, or flood depth. Depth statistics describe flooded cells only.';

export type RiverFloodReturnPeriod = FloodReturnPeriod;

export type RiverFloodMetric =
  'flooded_area' | 'area_flooded_percentage' | 'mean_flood_depth' | 'p90_flood_depth';

/**
 * Compact unit for legends and size fields.
 * Callout may omit this when the formatter already carries the glyph (``%``).
 */
const RIVER_FLOOD_UNIT: Record<RiverFloodMetric, string> = {
  flooded_area: KM2_LABEL,
  area_flooded_percentage: '%',
  mean_flood_depth: 'm',
  p90_flood_depth: 'm',
};

/** Measure nouns for map titles, curve series, and profile cells (no RP). */
const RIVER_FLOOD_METRIC_SLICE_LABEL: Record<RiverFloodMetric, string> = {
  flooded_area: 'Flooded Area',
  area_flooded_percentage: 'Percent Flooded',
  mean_flood_depth: 'Mean Flood Depth',
  p90_flood_depth: '90th-Percentile Flood Depth',
};

/** Sentence-case measures for the RP-curve Y-axis (paired with `RETURN_PERIOD_AXIS_LABEL`). */
const RIVER_FLOOD_METRIC_AXIS_LABEL: Record<RiverFloodMetric, string> = {
  flooded_area: 'Flooded area',
  area_flooded_percentage: 'Percent flooded',
  mean_flood_depth: 'Mean flood depth',
  p90_flood_depth: '90th-percentile flood depth',
};

/** Hazard Metric dropdown — Title Case measure, unit included where needed. */
export const RIVER_FLOOD_METRIC_OPTIONS: SelectOption<RiverFloodMetric>[] = [
  { value: 'flooded_area', label: 'Flooded Area (km²)' },
  { value: 'area_flooded_percentage', label: 'Percent Flooded' },
  { value: 'mean_flood_depth', label: 'Mean Flood Depth (m)' },
  { value: 'p90_flood_depth', label: '90th-Percentile Flood Depth (m)' },
];

/**
 * Callout unit under the formatted value.
 * Empty for percent — ``%`` is already on the number in the same typeface.
 */
export function riverFloodSliceUnit(metric: RiverFloodMetric): string {
  if (metric === 'area_flooded_percentage') {
    return '';
  }
  return RIVER_FLOOD_UNIT[metric];
}

/**
 * Ranking title — measure only. Size legend carries `km²` / `m` / `%`.
 * Return period stays on card controls and chart/profile subtitles.
 */
export function riverFloodSliceLabel(metric: RiverFloodMetric): string {
  return RIVER_FLOOD_METRIC_SLICE_LABEL[metric];
}

/**
 * Size / Mix End label phrase. Percent flooded names the quantity
 * (`% of region`); other metrics stay compact (`km²`, `m`). Axis helpers
 * keep `RIVER_FLOOD_UNIT` — not this string for percent. Leading `%` still
 * drives `mapInlineUnit` / `colorLegendUnit`.
 */
export function riverFloodSizeLegendLabel(metric: RiverFloodMetric): string {
  if (metric === 'area_flooded_percentage') {
    return '% of region';
  }
  return RIVER_FLOOD_UNIT[metric];
}

/**
 * RP-curve Y-axis — sentence-case measure + unit.
 * Percent omits a parenthetical unit (`%` is already on the ticks).
 */
export function riverFloodMetricAxisLabel(metric: RiverFloodMetric): string {
  const measure = RIVER_FLOOD_METRIC_AXIS_LABEL[metric];
  if (metric === 'area_flooded_percentage') {
    return measure;
  }
  return legendTitleWithUnit(measure, RIVER_FLOOD_UNIT[metric]);
}
