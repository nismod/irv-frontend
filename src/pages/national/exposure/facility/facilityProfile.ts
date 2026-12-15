import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';

import {
  FACILITY_COUNT_CELL_LABEL,
  FACILITY_COUNT_UNIT_LABEL,
  FACILITY_RATE_GROUPS,
  facilityRateAxisLabel,
} from '@/pages/national/exposure/facility/facilityCopy';
import { facilityCountFormatter } from '@/pages/national/exposure/facility/facilityFormat';
import type { FacilitiesProfileRates } from '@/pages/national/exposure/facility/fetchFacilities';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { demographicGroupLabel } from '@/pages/national/shared/controls/demographicGroups';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/**
 * Absolute Facility Count figure for the rate-chart inline StatCell.
 * Callers that need a scoreboard `key` set it themselves.
 */
export type FacilityCountProfileCell = {
  label: string;
  /** Formatted absolute count, or null when the fact is missing. */
  valueText: string | null;
  /** `facilities` beside the figure. */
  unit: string;
};

/** One Facility Count cell from a profile `count` fact. */
export function buildFacilityCountProfileCell(count: MetricFact): FacilityCountProfileCell {
  return {
    label: FACILITY_COUNT_CELL_LABEL,
    valueText: formatCountFact(count),
    unit: FACILITY_COUNT_UNIT_LABEL,
  };
}

/** Empty count cell — holds layout while the profile fetches. */
export function facilityCountProfilePendingCell(): FacilityCountProfileCell {
  return {
    label: FACILITY_COUNT_CELL_LABEL,
    valueText: null,
    unit: FACILITY_COUNT_UNIT_LABEL,
  };
}

/**
 * All demographic groups with a published rate.
 * Share is always null — groups are overlapping denoms, not a partition.
 * A missing group drops that bar only.
 */
export function buildFacilityRateGroupRows(rates: FacilitiesProfileRates): PlaceCompositionRow[] {
  const rows: PlaceCompositionRow[] = [];

  for (const group of FACILITY_RATE_GROUPS) {
    const value = barMarkValue(rates[group]?.value);
    if (value == null) {
      continue;
    }
    rows.push({
      id: group,
      axisLabel: facilityRateAxisLabel(group),
      tooltipLabel: demographicGroupLabel(group),
      value,
      share: null,
    });
  }

  return rows;
}

/** Pending slots — same length as the rate group order. */
export function facilityRateGroupPendingSlots(): PlaceCompositionSlot[] {
  return FACILITY_RATE_GROUPS.map((group) => ({
    id: group,
    axisLabel: facilityRateAxisLabel(group),
  }));
}

function formatCountFact(fact: MetricFact): string | null {
  const amount = fact.value;
  if (amount == null || !Number.isFinite(amount)) {
    return null;
  }
  return facilityCountFormatter(amount);
}
