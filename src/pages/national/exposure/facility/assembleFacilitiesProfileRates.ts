import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import { FACILITY_RATE_GROUPS } from '@/pages/national/exposure/facility/facilityCopy';
import type { FacilitiesProfileRates } from '@/pages/national/exposure/facility/fetchFacilities';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import {
  isMetricFactWire,
  metricFactFromWire,
  type MetricFact,
} from '@/pages/national/shared/series/metricFact';

/** Wire profile before bag assembly — `per_100k` may be a bag or one fact. */
export type FacilitiesProfileWire = {
  adm_id: string;
  name: string;
  count: MetricFact;
  per_100k: unknown;
};

/**
 * True when `per_100k` is already a demographic bag (`total` → MetricFact).
 * A bare MetricFact (`value` at the root) is not a bag.
 */
export function isFacilitiesRatesBag(value: unknown): value is FacilitiesProfileRates {
  if (value == null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  if (!('total' in value)) {
    return false;
  }
  return isMetricFactWire((value as { total: unknown }).total);
}

/**
 * Rate fact for one group from a profile slice.
 * Accepts a bag or a single fact (group-scoped GRI slice).
 */
export function rateFactFromWire(per100k: unknown, group: DemographicGroup): MetricFact {
  if (isFacilitiesRatesBag(per100k)) {
    return metricFactFromWire(per100k[group]);
  }
  return metricFactFromWire(per100k);
}

/**
 * Fan out `?demographic_group=` profile GETs and nest into `FacilitiesProfileRates`.
 * Call only when the bare profile’s `per_100k` is a single fact, not a bag.
 */
export async function assembleFacilitiesProfileRates(
  profilePath: string,
  signal?: AbortSignal,
): Promise<FacilitiesProfileRates> {
  const entries = await Promise.all(
    FACILITY_RATE_GROUPS.map(async (group) => {
      const path = `${profilePath}?${new URLSearchParams({ demographic_group: group })}`;
      const slice = await fetchNationalJson<FacilitiesProfileWire>(path, { signal });
      return [group, rateFactFromWire(slice.per_100k, group)] as const;
    }),
  );
  return Object.fromEntries(entries) as FacilitiesProfileRates;
}
