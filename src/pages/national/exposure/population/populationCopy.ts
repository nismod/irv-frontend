import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';

export const POPULATION_TITLE = 'Population';

export const POPULATION_DESCRIPTION =
  'Gridded population statistics and demographic breakdowns, including age and sex groups, summarised by administrative unit.';

export const POPULATION_GROUP_INFO = 'Select the demographic group to display.';

/**
 * Who-noun under a value for share / composition captions (not map chrome).
 * Sex slices stay male/female (includes children).
 */
const POPULATION_SLICE_UNIT: Record<DemographicGroup, string> = {
  total: 'people',
  female: 'females',
  male: 'males',
  infant: 'children under 5',
  schoolage: 'children 5–14',
  working: 'people 15–64',
  childbearing: 'females 15–49',
  elderly: 'people 65+',
};

/**
 * Title-case group name for composition / StatCell labels.
 * Map / ranking titles use `POPULATION_TITLE`; who stays on subtitles / card.
 */
const POPULATION_SLICE_LABEL: Record<DemographicGroup, string> = {
  total: 'Total Population',
  female: 'Female Population',
  male: 'Male Population',
  infant: 'Children Under 5',
  schoolage: 'School-Age Children (5–14)',
  working: 'Working-Age (15–64)',
  childbearing: 'Females 15–49',
  elderly: 'Older 65+',
};

/** Absolute people noun for a demographic group — share / composition captions. */
export function populationSliceUnit(group: DemographicGroup): string {
  return POPULATION_SLICE_UNIT[group];
}

/**
 * Profile scoreboard cell label for one demographic group.
 * Map / ranking chrome uses `POPULATION_TITLE` instead.
 */
export function populationSliceLabel(group: DemographicGroup): string {
  return POPULATION_SLICE_LABEL[group];
}

/**
 * Age composition chart title — measure + split.
 * Place stays on the subtitle; map legend uses `POPULATION_TITLE`.
 */
export const POPULATION_AGE_CHART_TITLE = 'Population by Age';

export const POPULATION_AGE_CHART_EMPTY = 'No age counts for this place.';

/**
 * Sex composition chart title — measure + split.
 * Place stays on the subtitle; map legend uses `POPULATION_TITLE`.
 */
export const POPULATION_SEX_CHART_TITLE = 'Population by Sex';

export const POPULATION_SEX_CHART_EMPTY = 'No sex counts for this place.';

/** Percentage mode with no published total — a share needs that denominator. */
export const POPULATION_AGE_SHARE_EMPTY = 'Share needs a total.';

/**
 * Short axis names, youngest first. The tooltip keeps the select label.
 * Working-age is the 15–64 band, not employment.
 */
const POPULATION_AGE_AXIS_LABEL = {
  infant: 'Under 5',
  schoolage: '5–14',
  working: '15–64',
  elderly: '65+',
} as const;

export type PopulationAgeBand = keyof typeof POPULATION_AGE_AXIS_LABEL;

/**
 * Paint order: youngest → oldest (left-to-right on Mix bars / legend;
 * top-to-bottom on the horizontal age composition chart).
 */
export const POPULATION_AGE_BANDS = [
  'infant',
  'schoolage',
  'working',
  'elderly',
] as const satisfies readonly PopulationAgeBand[];

/**
 * Sex partition for Population by Sex — Female then Male, matching the
 * demographics select order. Childbearing is the Sex chart’s off-ladder
 * StatCell (overlaps Female and Working-age), not a bar.
 */
export const POPULATION_SEX_GROUPS = [
  'female',
  'male',
] as const satisfies readonly DemographicGroup[];

export type PopulationSexGroup = (typeof POPULATION_SEX_GROUPS)[number];

/**
 * Females 15–49 — Sex chart inline StatCell.
 * Same noun as `populationSliceLabel("childbearing")`.
 */
export const POPULATION_CHILDBEARING_CELL_LABEL = populationSliceLabel('childbearing');

/** Info tip for the Females 15–49 StatCell — why the slice exists. */
export const POPULATION_CHILDBEARING_INFO =
  'Subset of female population used when maternal and reproductive health are in focus.';

/**
 * Categorical age Mix stack / legend — same order as the age composition
 * chart. Ranking Mix is Total-only; age-band and sex map modes stay Size.
 */
export const POPULATION_MIX_SEGMENTS = POPULATION_AGE_BANDS.map((id) => ({
  id,
  label: POPULATION_AGE_AXIS_LABEL[id],
}));

/**
 * Ranking Size|Mix is offered only for Total people (age composition stack).
 * Age bands, sex, and childbearing stay Magnitude-only — Mix does not restate
 * a single map slice as a grey remainder.
 */
export function populationAllowsRankingMix(group: DemographicGroup): boolean {
  return group === 'total';
}

/** Axis label for one age band. */
export function populationAgeAxisLabel(band: PopulationAgeBand): string {
  return POPULATION_AGE_AXIS_LABEL[band];
}

/**
 * Map hover/callout unit (`mapInlineUnit`), color-legend paren
 * (`colorLegendUnit`), and ranking Size tip — `people` / `%`.
 * Population group stays on the ranking subtitle and card control. Mix
 * shows segment swatches only (no End legend row). Percentage figures
 * already embed `%`, so `mapInlineUnit("%")` trails nothing after the
 * primary; Absolute trails `people`.
 */
export function populationSizeLegendLabel(isPercentage: boolean): string {
  return isPercentage ? '%' : 'people';
}

/** Demographic subsets get a share-of-total caption; total people does not. */
export function populationShowsShareOfTotal(group: DemographicGroup): boolean {
  return group !== 'total';
}
