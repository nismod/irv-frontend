import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

import {
  POPULATION_MIX_SEGMENTS,
  populationAllowsRankingMix,
} from '@/pages/national/exposure/population/populationCopy';
import type { FloodReturnPeriod } from '@/pages/national/risk/flood-return-period/floodReturnPeriod';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import {
  chartTitleWithRp,
  FLOOD_RETURN_PERIOD_OPTIONS,
} from '@/pages/national/shared/controls/returnPeriod';
import {
  WEALTH_GROUP_OPTIONS,
  type WealthGroup,
} from '@/pages/national/shared/controls/wealthGroups';
import {
  WEALTH_MIX_SEGMENTS,
  wealthDistributionAllowsMix,
  wealthQuintileAxisLabel,
} from '@/pages/national/vulnerability/wealth-distribution/wealthDistributionCopy';

/**
 * Sidebar card and pane header. Chart titles name the exposure quantity.
 * Does not repeat the risk-metric dropdown (`Average Annual Exposure`, `RP50`).
 */
export const RISK_POPULATION_TITLE = 'Population Exposure';

export const RISK_POPULATION_DESCRIPTION =
  'Population exposure to flooding across subnational areas. Break results down by demographic characteristics or wealth group to identify which populations are most exposed.';

export const POPULATION_LAYER_LABEL = 'Layer';

export const POPULATION_LAYER_INFO =
  'Choose whether to break down population exposure by demographic group or wealth group.';

export type PopulationLayer = 'wealth' | 'demographics';

/** The spec names no default; the first option is the initial value. */
export const POPULATION_LAYER_OPTIONS: SegmentedControlOption<PopulationLayer>[] = [
  { id: 'wealth', label: 'Wealth' },
  { id: 'demographics', label: 'Demographics' },
];

export const RISK_POPULATION_GROUP_INFO = 'Select the population group to display.';

export type PopulationRiskMetric = 'average_annual_exposure_protected' | FloodReturnPeriod;

/**
 * Metric select and curve dismiss label — product name for AAE.
 * Map / ranking / hover measure use `RISK_POPULATION_ANNUAL_EXPOSURE_SLICE`.
 */
export const RISK_POPULATION_ANNUAL_SLICE = 'Average Annual Exposure';

/**
 * Map / ranking / hover measure when the metric is AAE (long-run people/year).
 * Unit trail stays count nouns (`people`); the title carries per year.
 */
export const RISK_POPULATION_ANNUAL_EXPOSURE_SLICE = 'People Exposed per Year';

export const POPULATION_RISK_METRIC_OPTIONS: SelectOption<PopulationRiskMetric>[] = [
  {
    value: 'average_annual_exposure_protected',
    label: RISK_POPULATION_ANNUAL_SLICE,
  },
  ...FLOOD_RETURN_PERIOD_OPTIONS,
];

/**
 * Composition chart Size legend and curve Y-unit — bare count noun.
 * Ranking / map tip nouns use `riskPopulationSizeLegendLabel` instead.
 */
export const RISK_POPULATION_PEOPLE_UNIT = 'people';

/**
 * RP-curve Y-axis — sentence-case measure.
 * Composition chart size legends use `RISK_POPULATION_PEOPLE_UNIT` instead.
 */
export const RISK_POPULATION_PEOPLE_EXPOSED_LABEL = 'People exposed';

/**
 * Profile StatCell unit — every people-exposed count cell is self-describing
 * (Total and subset tails; readers should not inherit the measure from Total).
 */
export const RISK_POPULATION_PROFILE_UNIT = 'people exposed';

/**
 * Mix tooltip region-summary label when the map is demographic Total.
 * Sentence case (curve-axis voice). Size stays bare `people`; Mix has no
 * End legend row.
 */
export const RISK_POPULATION_MIX_TOTAL_LABEL = 'Total people exposed';

/** Map legend / hover for a return-period exposure encoding. */
const RISK_POPULATION_EXPOSURE_SLICE = 'People Exposed';

/**
 * Age composition title. The place and risk metric stay on the subtitle.
 * Does not repeat the age-band ticks. Same title on overview and detail.
 */
export const RISK_POPULATION_AGE_CHART_TITLE = 'People Exposed by Age';

export const RISK_POPULATION_AGE_CHART_EMPTY = 'No people exposed by age for this place.';

/**
 * Sex composition title. The place and risk metric stay on the subtitle.
 * Same title on overview and detail.
 */
export const RISK_POPULATION_SEX_CHART_TITLE = 'People Exposed by Sex';

export const RISK_POPULATION_SEX_CHART_EMPTY = 'No people exposed by sex for this place.';

/**
 * Wealth composition title — measure + split.
 * Place and risk metric stay on the subtitle. Same title on overview and detail.
 */
export const RISK_POPULATION_QUINTILE_CHART_TITLE = 'People Exposed by Wealth';

export const RISK_POPULATION_QUINTILE_CHART_EMPTY = 'No people exposed by wealth for this place.';

/**
 * Country Lorenz title. The subtitle is the country, not a pinned region.
 * The solid line is named in the legend, not here.
 */
export const RISK_POPULATION_CONCENTRATION_TITLE = 'Flood Risk Inequality';

/** Legend label for the solid line. The axes already name the shares. */
export const RISK_POPULATION_CONCENTRATION_SERIES_LABEL = 'Concentration curve';

export const RISK_POPULATION_CONCENTRATION_EMPTY = 'No concentration curve for this country.';

export const RISK_POPULATION_CONCENTRATION_ERROR = 'Could not load the concentration curve.';

/** Axis — short for the unit-square plot; reading guide is title `info`. */
export const RISK_POPULATION_CONCENTRATION_X = 'Population share (low to high wealth)';

export const RISK_POPULATION_CONCENTRATION_Y = 'Flood exposure share';

/** Title info — wealth ranking; diagonal and above/below. */
export const RISK_POPULATION_CONCENTRATION_INFO =
  'Average annual flood exposure across people ranked from lower to higher relative wealth. The dashed diagonal is equal exposure. A curve above it concentrates exposure among lower-wealth people; below, among higher-wealth people.';

export const RISK_POPULATION_CONCENTRATION_TOOLTIP_X = 'Population share';

export const RISK_POPULATION_CONCENTRATION_TOOLTIP_Y = 'Exposure share';

/**
 * RP curve title — measure + RP.
 * Place, admin level, and group stay on the subtitle.
 */
export const RISK_POPULATION_RETURN_PERIOD_CURVE_TITLE = chartTitleWithRp(
  RISK_POPULATION_EXPOSURE_SLICE,
);

/**
 * Age bands, youngest first — same partition and paint order as exposure
 * population (`POPULATION_AGE_BANDS`). Sex is its own composition chart;
 * childbearing stays a profile cell (overlaps working age).
 */
export const RISK_POPULATION_AGE_BANDS = [
  'infant',
  'schoolage',
  'working',
  'elderly',
] as const satisfies readonly DemographicGroup[];

export type RiskPopulationAgeBand = (typeof RISK_POPULATION_AGE_BANDS)[number];

/** Short axis names. The chart title already says these are age groups. */
const RISK_POPULATION_AGE_AXIS_LABEL: Record<RiskPopulationAgeBand, string> = {
  elderly: '65+',
  working: '15–64',
  schoolage: '5–14',
  infant: 'Under 5',
};

/**
 * Sex partition for the People Exposed by Sex chart — Female then Male,
 * matching the demographics select order.
 */
export const RISK_POPULATION_SEX_GROUPS = [
  'female',
  'male',
] as const satisfies readonly DemographicGroup[];

export type RiskPopulationSexGroup = (typeof RISK_POPULATION_SEX_GROUPS)[number];

/** Quintiles that make up the wealth layer, poorest first. */
export const RISK_POPULATION_QUINTILES = [
  'q1',
  'q2',
  'q3',
  'q4',
  'q5',
] as const satisfies readonly WealthGroup[];

export type RiskPopulationQuintile = (typeof RISK_POPULATION_QUINTILES)[number];

/** Axis label for one age band. Tooltip keeps the select name. */
export function riskPopulationAgeAxisLabel(band: RiskPopulationAgeBand): string {
  return RISK_POPULATION_AGE_AXIS_LABEL[band];
}

/**
 * Short chart / Mix label for one quintile — same ladder as Wealth Distribution
 * (`Poorest`…`Richest`). Select / map / ranking use the full primary
 * (`Poorest Wealth Quintile`).
 */
export function riskPopulationQuintileAxisLabel(group: RiskPopulationQuintile): string {
  return wealthQuintileAxisLabel(group);
}

/** Select label for the active group. */
export function riskPopulationGroupLabel(
  layer: PopulationLayer,
  group: WealthGroup | DemographicGroup,
): string {
  const options = layer === 'wealth' ? WEALTH_GROUP_OPTIONS : DEMOGRAPHIC_GROUP_OPTIONS;
  return options.find((option) => option.value === group)?.label ?? group;
}

/** Select label for the active risk metric. */
export function riskPopulationMetricLabel(metric: PopulationRiskMetric): string {
  return POPULATION_RISK_METRIC_OPTIONS.find((option) => option.value === metric)?.label ?? metric;
}

/**
 * Map / hover / ranking measure — metric noun only.
 * AAE → `People Exposed per Year` (control label stays Average Annual Exposure).
 * Population / wealth group stays on card controls and ranking subtitle.
 */
export function riskPopulationSliceLabel(metric: PopulationRiskMetric): string {
  if (metric === 'average_annual_exposure_protected') {
    return RISK_POPULATION_ANNUAL_EXPOSURE_SLICE;
  }
  return RISK_POPULATION_EXPOSURE_SLICE;
}

/** The group the map, ranking, and return-period curve follow. */
export function riskPopulationActiveGroup(
  layer: PopulationLayer,
  wealthGroup: WealthGroup,
  demographicGroup: DemographicGroup,
): WealthGroup | DemographicGroup {
  return layer === 'wealth' ? wealthGroup : demographicGroup;
}

/**
 * Ranking Size tip and map hover/callout trailing unit — always `people`.
 * Group stays on the ranking subtitle / card control. Mix shows segment
 * swatches only; Mix tooltip may still label `Total people exposed`.
 */
export function riskPopulationSizeLegendLabel(): string {
  return RISK_POPULATION_PEOPLE_UNIT;
}

/** Categorical Mix partitions for risk population rankings. */
export type RiskPopulationMixPartition = 'age' | 'wealth';

/**
 * Ranking Mix is offered for Total demographics (age stack) and wealth
 * quintiles q1–q5. Age bands, sex, childbearing, and Poorest 40% stay
 * Magnitude-only.
 */
export function riskPopulationMixPartition(
  layer: PopulationLayer,
  wealthGroup: WealthGroup,
  demographicGroup: DemographicGroup,
): RiskPopulationMixPartition | null {
  if (layer === 'wealth') {
    return wealthDistributionAllowsMix(wealthGroup) ? 'wealth' : null;
  }
  return populationAllowsRankingMix(demographicGroup) ? 'age' : null;
}

/**
 * Mix segments for the active partition. Wealth Mix is poorest→richest
 * (same `WEALTH_MIX_SEGMENTS` ladder as Wealth Distribution / doughnut).
 */
export function riskPopulationMixSegments(
  partition: RiskPopulationMixPartition,
): readonly { id: string; label: string }[] {
  return partition === 'wealth' ? WEALTH_MIX_SEGMENTS : POPULATION_MIX_SEGMENTS;
}
