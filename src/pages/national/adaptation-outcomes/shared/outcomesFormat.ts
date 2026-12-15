import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import {
  OUTCOME_SECTOR_OPTIONS,
  OUTCOME_WEALTH_GROUP_OPTIONS,
  type BenefitKind,
  type OutcomeMetric,
  type OutcomeSector,
  type OutcomeWealthGroup,
} from '@/pages/national/adaptation-outcomes/outcome-metric/outcomeMetric';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import {
  compactUsdFormatter,
  longUsdFormatter,
  USD_LABEL,
  USD_PER_YEAR_LABEL,
} from '@/pages/national/shared/format/usdFormat';

const ratioFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 2,
});

/** True BCR (not the choropleth BCR − 1 encoding). */
export function formatOutcomesBcr(value: number): string {
  return ratioFormatter(value);
}

/** Size legend for annual flood exposure. The count has no glyph. */
export const OUTCOMES_PEOPLE_PER_YEAR_LABEL = 'people/year';

/**
 * Chart / choropleth encode BCR as distance from break-even so Playfair’s
 * zero-centered diverging scales place the hinge at BCR = 1.
 */
export function bcrChartValue(bcr: number): number {
  return bcr - 1;
}

/** Inverse of `bcrChartValue` — restore true BCR for labels. */
export function bcrFromChartValue(chartValue: number): number {
  return chartValue + 1;
}

export type OutcomesSliceInput = {
  metric: OutcomeMetric;
  benefitKind: BenefitKind;
  sector: OutcomeSector;
  wealthGroup: OutcomeWealthGroup;
};

/**
 * Measure noun for ranking / hover / map titles (mode-agnostic).
 * Sector and wealth group stay on card controls; ranking subtitles name the
 * active filter via `outcomesRankingFilterLabel` when the series is scoped.
 * Map color-legend paren comes from `outcomesSizeLegendLabel` via
 * `colorLegendUnit`; map/rank figures use `mapInlineUnit`.
 */
export function outcomesSliceLabel({
  metric,
  benefitKind,
}: Pick<OutcomesSliceInput, 'metric' | 'benefitKind'>): string {
  if (metric === 'adaptation_cost') {
    return 'Adaptation Cost';
  }
  if (metric === 'benefit_cost_ratio') {
    return 'Benefit–Cost Ratio';
  }
  if (benefitKind === 'social') {
    return 'Avoided Exposure';
  }
  return 'Avoided Loss';
}

/**
 * Ranking size row and map/rank unit source via `mapInlineUnit`.
 * Empty for the benefit–cost ratio — the number is the unit on map/hover;
 * ranking Size falls back to `outcomesSliceLabel` in `OutcomesRankingChart`.
 */
export function outcomesSizeLegendLabel({
  metric,
  benefitKind,
}: Pick<OutcomesSliceInput, 'metric' | 'benefitKind'>): string {
  if (metric === 'adaptation_cost') {
    return USD_LABEL;
  }
  if (metric === 'benefit_cost_ratio') {
    return '';
  }
  if (benefitKind === 'social') {
    return OUTCOMES_PEOPLE_PER_YEAR_LABEL;
  }
  return USD_PER_YEAR_LABEL;
}

function outcomeSectorSelectLabel(sector: OutcomeSector): string {
  return OUTCOME_SECTOR_OPTIONS.find((option) => option.value === sector)?.label ?? sector;
}

function outcomeWealthSelectLabel(wealthGroup: OutcomeWealthGroup): string {
  return (
    OUTCOME_WEALTH_GROUP_OPTIONS.find((option) => option.value === wealthGroup)?.label ??
    wealthGroup
  );
}

/**
 * Ranking subtitle filter when the map series is scoped by sector / wealth.
 * Card controls remain the editor; the subtitle names the active filter so
 * the chart matches the map. Cost has no sector — returns undefined.
 */
export function outcomesRankingFilterLabel({
  metric,
  benefitKind,
  sector,
  wealthGroup,
}: OutcomesSliceInput): string | undefined {
  if (metric === 'adaptation_cost') {
    return undefined;
  }
  if (metric === 'benefit_cost_ratio') {
    return outcomeSectorSelectLabel(sector);
  }
  if (metric === 'adaptation_benefits' && benefitKind === 'social') {
    return outcomeWealthSelectLabel(wealthGroup);
  }
  // Economic avoided loss — sector-scoped.
  return outcomeSectorSelectLabel(sector);
}

/** Absolute USD metric — cost or economic avoided loss. */
export function outcomesIsAbsoluteUsd(
  metric: OutcomeMetric,
  benefitKind: BenefitKind = 'economic',
): boolean {
  if (metric === 'adaptation_cost') {
    return true;
  }
  return metric === 'adaptation_benefits' && benefitKind === 'economic';
}

/**
 * Map hover / ranking tooltip / chart tip+tooltip — compact Absolute USD when
 * the metric is USD; people or BCR otherwise.
 */
export function outcomesValueFormatter(
  metric: OutcomeMetric,
  benefitKind: BenefitKind = 'economic',
): NumberFormatter {
  if (metric === 'benefit_cost_ratio') {
    return (value: number) => ratioFormatter(bcrFromChartValue(value));
  }
  if (metric === 'adaptation_benefits' && benefitKind === 'social') {
    return peopleCountFormatter;
  }
  return compactUsdFormatter;
}

/** Ranking / composition tip — same as value for Absolute USD (matched precision). */
export function outcomesBarEndFormatter(
  metric: OutcomeMetric,
  benefitKind: BenefitKind = 'economic',
): NumberFormatter {
  if (metric === 'benefit_cost_ratio') {
    return outcomesValueFormatter(metric, benefitKind);
  }
  if (metric === 'adaptation_benefits' && benefitKind === 'social') {
    return compactPeopleFormatter;
  }
  return compactUsdFormatter;
}

/**
 * Map selection callout long Absolute USD when the metric is USD.
 * Undefined for BCR / social people so callout matches hover.
 */
export function outcomesCalloutFormatter(
  metric: OutcomeMetric,
  benefitKind: BenefitKind = 'economic',
): NumberFormatter | undefined {
  return outcomesIsAbsoluteUsd(metric, benefitKind) ? longUsdFormatter : undefined;
}
