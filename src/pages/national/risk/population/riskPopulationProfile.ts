import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import {
  formatShareOfTotalPercent,
  shareOfTotalPercent,
} from '@/lib/playfair/charts/shared/shareOfTotal';

import type {
  RiskPopulationDemographicGroups,
  RiskPopulationWealthGroups,
} from '@/pages/national/risk/population/fetchRiskPopulation';
import {
  RISK_POPULATION_AGE_BANDS,
  RISK_POPULATION_QUINTILES,
  RISK_POPULATION_SEX_GROUPS,
  riskPopulationAgeAxisLabel,
  riskPopulationGroupLabel,
  riskPopulationQuintileAxisLabel,
  type RiskPopulationAgeBand,
  type RiskPopulationQuintile,
  type RiskPopulationSexGroup,
} from '@/pages/national/risk/population/riskPopulationCopy';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';

/** Off-ladder StatCell metric (Sex childbearing / Wealth Poorest 40%). */
export type RiskPopulationOffLadderMetric = {
  valueText: string | null;
  shareText: string | null;
};

/**
 * Childbearing count + share of published total for the Sex chart StatCell.
 * Compact count matches bar ends / center on that chart (tooltips stay full).
 * Reuses Exposure label/info at the call site.
 */
export function buildRiskPopulationChildbearingMetric(
  groups: RiskPopulationDemographicGroups,
): RiskPopulationOffLadderMetric {
  const total = barMarkValue(groups.total.value);
  const count = barMarkValue(groups.childbearing.value);
  const share = shareOfTotalPercent(count, total);
  return {
    valueText: count == null ? null : compactPeopleFormatter(count),
    shareText: share == null ? null : formatShareOfTotalPercent(share),
  };
}

/** Empty childbearing metric while the place profile fetches. */
export function riskPopulationChildbearingPendingMetric(): RiskPopulationOffLadderMetric {
  return { valueText: null, shareText: null };
}

/**
 * Poorest 40% published count + share of the q1–q5 sum for the Wealth chart
 * StatCell. Not a doughnut segment.
 */
export function buildRiskPopulationBottom40Metric(
  groups: RiskPopulationWealthGroups,
): RiskPopulationOffLadderMetric {
  const total = riskPopulationQuintileSum(groups);
  const count = barMarkValue(groups.bottom_40.value);
  const share = shareOfTotalPercent(count, total);
  return {
    valueText: count == null ? null : peopleCountFormatter(count),
    shareText: share == null ? null : formatShareOfTotalPercent(share),
  };
}

/** Empty Poorest 40% metric while the wealth profile fetches. */
export function riskPopulationBottom40PendingMetric(): RiskPopulationOffLadderMetric {
  return { valueText: null, shareText: null };
}

/**
 * Age bands, youngest first. A missing band keeps its row with a null value so
 * the tick stays and no bar is drawn. Share is of the published total.
 * A null total drops every share. A missing band does not drop the others.
 */
export function buildRiskPopulationAgeRows(
  groups: RiskPopulationDemographicGroups,
): PlaceCompositionRow[] {
  const total = barMarkValue(groups.total.value);

  return RISK_POPULATION_AGE_BANDS.map((band) => {
    const value = barMarkValue(groups[band].value);
    return {
      id: band,
      axisLabel: riskPopulationAgeAxisLabel(band),
      tooltipLabel: riskPopulationGroupLabel('demographics', band),
      value,
      share: shareOfTotalPercent(value, total),
    };
  });
}

/** Four axis labels, youngest first, and no counts. */
export function riskPopulationAgePendingSlots(): PlaceCompositionSlot[] {
  return RISK_POPULATION_AGE_BANDS.map((band: RiskPopulationAgeBand) => ({
    id: band,
    axisLabel: riskPopulationAgeAxisLabel(band),
  }));
}

/**
 * Female then Male. A missing sex keeps its row with a null value so the tick
 * stays and no bar is drawn. Share is of the published total.
 */
export function buildRiskPopulationSexRows(
  groups: RiskPopulationDemographicGroups,
): PlaceCompositionRow[] {
  const total = barMarkValue(groups.total.value);

  return RISK_POPULATION_SEX_GROUPS.map((group) => {
    const value = barMarkValue(groups[group].value);
    const label = riskPopulationGroupLabel('demographics', group);
    return {
      id: group,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: shareOfTotalPercent(value, total),
    };
  });
}

/** Female / Male axis labels with no counts. */
export function riskPopulationSexPendingSlots(): PlaceCompositionSlot[] {
  return RISK_POPULATION_SEX_GROUPS.map((group: RiskPopulationSexGroup) => ({
    id: group,
    axisLabel: riskPopulationGroupLabel('demographics', group),
  }));
}

/**
 * q1–q5 sum. Null when any quintile is missing — a partial sum is not the
 * wealth split. Poorest 40% is not in the sum.
 */
export function riskPopulationQuintileSum(groups: RiskPopulationWealthGroups): number | null {
  let sum = 0;
  for (const group of RISK_POPULATION_QUINTILES) {
    const value = barMarkValue(groups[group].value);
    if (value == null) {
      return null;
    }
    sum += value;
  }
  return sum;
}

/**
 * q1–q5, poorest first (Mix / doughnut order). Compare bars reverse at paint
 * time so Top stays at the top.
 * A missing quintile keeps its tick and draws no bar. If any quintile is
 * missing, every share is dropped. Zero is a real length.
 */
export function buildRiskPopulationQuintileRows(
  groups: RiskPopulationWealthGroups,
): PlaceCompositionRow[] {
  const total = riskPopulationQuintileSum(groups);

  return RISK_POPULATION_QUINTILES.map((group) => {
    const value = barMarkValue(groups[group].value);
    return {
      id: group,
      // Short Mix/axis voice; select/map use the full primary.
      axisLabel: riskPopulationQuintileAxisLabel(group),
      tooltipLabel: riskPopulationQuintileAxisLabel(group),
      value,
      share: shareOfTotalPercent(value, total),
    };
  });
}

/** Five axis labels, poorest first, and no counts. */
export function riskPopulationQuintilePendingSlots(): PlaceCompositionSlot[] {
  return RISK_POPULATION_QUINTILES.map((group: RiskPopulationQuintile) => ({
    id: group,
    axisLabel: riskPopulationQuintileAxisLabel(group),
  }));
}
