import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiverFloodingProfile } from '@/pages/national/hazard/river-flooding/fetchRiverFlooding';
import type { RiverFloodReturnPeriod } from '@/pages/national/hazard/river-flooding/riverFloodingCopy';

/**
 * All river-flood metrics at one return period for one admin unit
 * (country ISO3 or pin). Independent of the map metric — detail-pane only.
 * Uses `NATIONAL_QUERY_CACHE` only so a pin/RP change does not flash stale cells.
 */
export function useRiverFloodingProfile(
  iso3: NationalIso3,
  admId: string,
  returnPeriodYears: RiverFloodReturnPeriod,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.hazardRiverFloodingProfile(iso3, admId, returnPeriodYears),
    queryFn: ({ signal }) => fetchRiverFloodingProfile(iso3, admId, returnPeriodYears, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
