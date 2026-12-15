import type { OutcomesProfileResponse } from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import {
  OUTCOMES_ECONOMIC_SECTOR_LABEL,
  OUTCOMES_ECONOMIC_SECTOR_ORDER,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCopy';
import type { PlaceStackedBenefitsRow } from '@/pages/national/shared/composition/PlaceStackedBenefitsChart';
import {
  WEALTH_MIX_BANDS,
  wealthQuintileAxisLabel,
} from '@/pages/national/vulnerability/wealth-distribution/wealthDistributionCopy';

export function outcomesEconomicStackedRows(
  profile: OutcomesProfileResponse | undefined,
): PlaceStackedBenefitsRow[] {
  return OUTCOMES_ECONOMIC_SECTOR_ORDER.map((sector) => {
    const stats = profile?.economic[sector];
    return {
      id: sector,
      axisLabel: OUTCOMES_ECONOMIC_SECTOR_LABEL[sector],
      adapted: stats?.adapted.value ?? null,
      avoided: stats?.avoided.value ?? null,
    };
  });
}

/** Social stacks reuse the shared wealth Mix ladder (Poorest…Richest). */
export function outcomesSocialStackedRows(
  profile: OutcomesProfileResponse | undefined,
): PlaceStackedBenefitsRow[] {
  return WEALTH_MIX_BANDS.map((group) => {
    const stats = profile?.social[group];
    return {
      id: group,
      axisLabel: wealthQuintileAxisLabel(group),
      adapted: stats?.adapted.value ?? null,
      avoided: stats?.avoided.value ?? null,
    };
  });
}

export const OUTCOMES_ECONOMIC_PENDING_SLOTS = OUTCOMES_ECONOMIC_SECTOR_ORDER.map((sector) => ({
  id: sector,
  axisLabel: OUTCOMES_ECONOMIC_SECTOR_LABEL[sector],
}));

export const OUTCOMES_SOCIAL_PENDING_SLOTS = WEALTH_MIX_BANDS.map((group) => ({
  id: group,
  axisLabel: wealthQuintileAxisLabel(group),
}));
