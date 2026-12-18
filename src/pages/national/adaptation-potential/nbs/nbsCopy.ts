import {
  adaptationMetricChartTitle,
  type AdaptationMetric,
} from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import {
  implementationApproachLabel,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import {
  SHORELINE_CONDITION_OPTIONS,
  type ShorelineCondition,
} from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import {
  BIODIVERSITY_SIZE_LEGEND_LABEL,
  BIODIVERSITY_SIZE_TIP_LABEL,
  TONNES_LABEL,
} from '@/pages/national/adaptation-potential/nbs/nbsFormat';
import {
  LAND_USE_OPTIONS,
  type LandUse,
} from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import { KM2_LABEL } from '@/pages/national/shared/format/km2Format';
import { USD_LABEL } from '@/pages/national/shared/format/usdFormat';

/** Planting approaches for Cost dual subplots and Catchment two-bar compare. */
export const NBS_COST_APPROACH_IDS = [
  'natural_regeneration',
  'native_planting',
] as const satisfies readonly ImplementationApproach[];

/**
 * Non-cost class-chart title for the measure on the map.
 * Cost uses `nbsCostClassChartTitle` (dual approach subplots).
 */
export function nbsClassChartTitle(
  metric: Exclude<AdaptationMetric, 'implementation_cost'>,
  kind: 'land_use' | 'shoreline',
): string {
  const split = kind === 'land_use' ? 'Land Use' : 'Shoreline';
  return `${adaptationMetricChartTitle(metric)} by ${split}`;
}

/**
 * Cost dual-subplot title — land use / shoreline × planting approaches.
 * Does not repeat the class or approach dropdowns.
 */
export function nbsCostClassChartTitle(kind: 'land_use' | 'shoreline'): string {
  const split = kind === 'land_use' ? 'Land Use' : 'Shoreline';
  return `${adaptationMetricChartTitle('implementation_cost')} by ${split} & Planting Approach`;
}

/** Empty non-cost class chart. Names the measure, not a fixed area title. */
export function nbsClassChartEmpty(
  metric: Exclude<AdaptationMetric, 'implementation_cost'>,
  kind: 'land_use' | 'shoreline',
): string {
  const split = kind === 'land_use' ? 'land use' : 'shoreline';
  const measure = adaptationMetricChartTitle(metric).toLowerCase();
  return `No ${measure} by ${split} for this place.`;
}

/** Empty cost dual subplots when both approach ladders have no bars. */
export function nbsCostClassChartEmpty(kind: 'land_use' | 'shoreline'): string {
  const split = kind === 'land_use' ? 'land use' : 'shoreline';
  return `No implementation cost by ${split} for this place.`;
}

/**
 * Catchment-only cost chart — two planting approaches, no class axis.
 * Always mounted on Catchment Overview and Detail (unlike Slope/Mangroves dual subplots).
 */
export function nbsCatchmentCostApproachChartTitle(): string {
  return `${adaptationMetricChartTitle('implementation_cost')} by Planting Approach`;
}

/** Empty Catchment cost-by-approach chart. */
export function nbsCatchmentCostApproachChartEmpty(): string {
  return 'No implementation cost by planting approach for this place.';
}

/**
 * Cost dual-subplot hover / Selected line — class · approach.
 * Matches Facility×Mode compound captions.
 */
export function nbsCostClassPairLabel(
  classLabel: string,
  approach: ImplementationApproach,
): string {
  return `${classLabel} · ${implementationApproachLabel(approach)}`;
}

/** Non-total land-use bands for the composition / cost dual-subplot charts. */
export const NBS_LAND_USE_BANDS = [
  'other',
  'crops',
  'bare_ground',
] as const satisfies readonly LandUse[];

/** Non-total shoreline bands for the composition / cost dual-subplot charts. */
export const NBS_SHORELINE_BANDS = [
  'accreting',
  'static_moderate_retreat',
  'fast_retreat',
] as const satisfies readonly ShorelineCondition[];

export function landUseLabel(landUse: LandUse): string {
  return LAND_USE_OPTIONS.find((option) => option.value === landUse)?.label ?? landUse;
}

export function shorelineConditionLabel(shoreline: ShorelineCondition): string {
  return (
    SHORELINE_CONDITION_OPTIONS.find((option) => option.value === shoreline)?.label ?? shoreline
  );
}

/**
 * Map hover / callout / color-legend paren unit for the active NBS metric.
 * Biodiversity is unitless (`""`) — same as RWI.
 */
export function nbsSizeLegendLabel(metric: AdaptationMetric): string {
  switch (metric) {
    case 'opportunity_area':
      return KM2_LABEL;
    case 'implementation_cost':
      return USD_LABEL;
    case 'biodiversity_benefit':
      return BIODIVERSITY_SIZE_LEGEND_LABEL;
    case 'carbon_benefit':
      return TONNES_LABEL;
  }
}

/**
 * Size: / Size & color: tip when longer than `nbsSizeLegendLabel`.
 * Biodiversity → `Biodiversity Benefit Index`; other metrics omit (unit glyph).
 */
export function nbsSizeTipLabel(metric: AdaptationMetric): string | undefined {
  return metric === 'biodiversity_benefit' ? BIODIVERSITY_SIZE_TIP_LABEL : undefined;
}

/**
 * Ranking title — measure only. Size carries `km²` / tonnes / USD, or tip
 * `Biodiversity Benefit Index` (unitless figure). Land use, shoreline, and
 * planting approach stay on card controls / subtitles.
 */
export function nbsSliceLabel(metric: AdaptationMetric): string {
  return adaptationMetricChartTitle(metric);
}
