export const OUTCOMES_ECONOMIC_TITLE = 'Economic Benefits of Adaptation';
export const OUTCOMES_SOCIAL_TITLE = 'Social Benefits of Adaptation';
export const OUTCOMES_CONCENTRATION_TITLE = 'Flood Risk Inequality';

export const OUTCOMES_ADAPTED_SEGMENT_LABEL = 'After adaptation';
export const OUTCOMES_ECONOMIC_AVOIDED_SEGMENT_LABEL = 'Avoided loss';
export const OUTCOMES_SOCIAL_AVOIDED_SEGMENT_LABEL = 'Avoided exposure';
/** Sum of after-adaptation and avoided. That sum is the baseline, not a separate total. */
export const OUTCOMES_BEFORE_ADAPTATION_LABEL = 'Before adaptation';

export const OUTCOMES_STACK_EMPTY = 'No adaptation outcome figures for this place.';
export const OUTCOMES_CONCENTRATION_EMPTY = 'No concentration curve for this scenario.';
export const OUTCOMES_CONCENTRATION_ERROR = 'Concentration curve unavailable';

/** Axis — short for the unit-square plot; reading guide is title `info`. */
export const OUTCOMES_CONCENTRATION_X = 'Population share (low to high wealth)';
export const OUTCOMES_CONCENTRATION_Y = 'Flood exposure share';

/** Title info — baseline vs adapted; diagonal and above/below. */
export const OUTCOMES_CONCENTRATION_INFO =
  'Average annual flood exposure across people ranked from lower to higher relative wealth, before and after adaptation. The dashed diagonal is equal exposure. A curve above it concentrates exposure among lower-wealth people; below, among higher-wealth people.';

export const OUTCOMES_BASELINE_SERIES_LABEL = 'Baseline';
export const OUTCOMES_ADAPTED_SERIES_LABEL = 'Adapted';

export const OUTCOMES_CONCENTRATION_TOOLTIP_X = 'Population share';
export const OUTCOMES_CONCENTRATION_TOOLTIP_Y = 'Exposure share';

export const OUTCOMES_BCR_LABEL = 'Benefit–Cost Ratio';

/**
 * Economic Benefits figure tip — NPV(avoided economic loss) / year-0 cost.
 * Docs: stronger case under selected cost, discount rate, appraisal period.
 */
export const OUTCOMES_BCR_INFO =
  'Present value of avoided economic loss over the appraisal period divided by year-0 adaptation cost. Higher is a stronger economic case under the selected cost, discount rate, and appraisal period.';

export const OUTCOMES_CER_LABEL = 'Cost-Effectiveness';

export const OUTCOMES_CER_UNIT = 'USD/person-year';

/**
 * Social Benefits figure tip — capital / person-years of avoided exposure.
 * Lower means less capital per person-year avoided.
 */
export const OUTCOMES_CER_INFO =
  'Year-0 adaptation cost divided by undiscounted person-years of avoided flood exposure over the appraisal period. Lower means less capital per person-year avoided.';

export const OUTCOMES_ECONOMIC_SECTOR_ORDER = [
  'residential',
  'non_residential',
  'infrastructure',
] as const;

export const OUTCOMES_ECONOMIC_SECTOR_LABEL: Record<
  (typeof OUTCOMES_ECONOMIC_SECTOR_ORDER)[number],
  string
> = {
  residential: 'Residential',
  non_residential: 'Non-residential',
  infrastructure: 'Infrastructure',
};
