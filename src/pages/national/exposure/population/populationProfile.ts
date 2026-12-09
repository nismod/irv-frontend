import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import {
  formatShareOfTotalPercent,
  shareOfTotalPercent,
} from '@/lib/playfair/charts/shared/shareOfTotal';

import type { PopulationProfileGroups } from '@/pages/national/exposure/population/fetchPopulation';
import {
  POPULATION_AGE_BANDS,
  POPULATION_SEX_GROUPS,
  populationAgeAxisLabel,
  type PopulationAgeBand,
  type PopulationSexGroup,
} from '@/pages/national/exposure/population/populationCopy';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import { compactPeopleFormatter } from '@/pages/national/shared/format/peopleFormat';

/** Childbearing figure for the Sex chart StatCell. */
export type PopulationChildbearingMetric = {
  valueText: string | null;
  shareText: string | null;
};

/** Age bars plus the published total those shares use. */
export type PopulationAgeChartModel = {
  /** Youngest first. A missing band is omitted. */
  rows: PlaceCompositionRow[];
  /** Null when the published total is missing. */
  total: number | null;
};

/** Sex bars plus the published total those shares use. */
export type PopulationSexChartModel = {
  rows: PlaceCompositionRow[];
  /** Null when the published total is missing. */
  total: number | null;
};

function demographicSelectLabel(group: DemographicGroup): string {
  return DEMOGRAPHIC_GROUP_OPTIONS.find((option) => option.value === group)?.label ?? group;
}

/**
 * Childbearing count + share of total for the Sex chart inline StatCell.
 * Compact count matches bar ends / center on that chart (tooltips stay full).
 */
export function buildPopulationChildbearingMetric(
  groups: PopulationProfileGroups,
): PopulationChildbearingMetric {
  const total = barMarkValue(groups.total.value);
  const count = barMarkValue(groups.childbearing.value);
  const share = shareOfTotalPercent(count, total);
  return {
    valueText: count == null ? null : compactPeopleFormatter(count),
    shareText: share == null ? null : formatShareOfTotalPercent(share),
  };
}

/** Empty childbearing metric while the place profile fetches. */
export function populationChildbearingPendingMetric(): PopulationChildbearingMetric {
  return { valueText: null, shareText: null };
}

/**
 * Age bands, youngest first. Share is of the published total, not the sum of
 * the bands. A missing band is omitted. A null total drops every share.
 */
export function buildPopulationAgeRows(groups: PopulationProfileGroups): PopulationAgeChartModel {
  const total = barMarkValue(groups.total.value);
  const rows: PlaceCompositionRow[] = [];

  for (const band of POPULATION_AGE_BANDS) {
    const value = barMarkValue(groups[band].value);
    if (value == null) {
      continue;
    }
    rows.push({
      id: band,
      axisLabel: populationAgeAxisLabel(band),
      tooltipLabel: demographicSelectLabel(band),
      value,
      share: shareOfTotalPercent(value, total),
    });
  }

  return { rows, total };
}

/** Four axis labels, youngest first, and no counts. */
export function populationAgePendingSlots(): PlaceCompositionSlot[] {
  return POPULATION_AGE_BANDS.map((band: PopulationAgeBand) => ({
    id: band,
    axisLabel: populationAgeAxisLabel(band),
  }));
}

/**
 * Female then Male. A missing sex keeps its row with a null value so the tick
 * stays and no bar is drawn. Share is of the published total.
 */
export function buildPopulationSexRows(groups: PopulationProfileGroups): PopulationSexChartModel {
  const total = barMarkValue(groups.total.value);

  const rows = POPULATION_SEX_GROUPS.map((group) => {
    const value = barMarkValue(groups[group].value);
    const label = demographicSelectLabel(group);
    return {
      id: group,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: shareOfTotalPercent(value, total),
    };
  });

  return { rows, total };
}

/** Female / Male axis labels with no counts. */
export function populationSexPendingSlots(): PlaceCompositionSlot[] {
  return POPULATION_SEX_GROUPS.map((group: PopulationSexGroup) => ({
    id: group,
    axisLabel: demographicSelectLabel(group),
  }));
}
