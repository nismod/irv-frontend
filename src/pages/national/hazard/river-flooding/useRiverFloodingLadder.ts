import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiverFloodingLadder } from '@/pages/national/hazard/river-flooding/fetchRiverFlooding';
import type { RiverFloodMetric } from '@/pages/national/hazard/river-flooding/riverFloodingCopy';

/**
 * Return-period ladder for one admin unit and metric (country ISO3 or pin).
 * Independent of the map return period — detail-pane only.
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function useRiverFloodingLadder(
  iso3: NationalIso3,
  admId: string,
  metric: RiverFloodMetric,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.hazardRiverFloodingLadder(iso3, admId, metric),
    queryFn: ({ signal }) => fetchRiverFloodingLadder(iso3, admId, metric, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
