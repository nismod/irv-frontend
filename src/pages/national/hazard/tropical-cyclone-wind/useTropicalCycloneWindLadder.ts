import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchTropicalCycloneWindLadder } from '@/pages/national/hazard/tropical-cyclone-wind/fetchTropicalCycloneWind';
import type {
  WindDisplayMode,
  WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';

/**
 * Return-period ladder for one admin unit, threshold, and display mode
 * (country ISO3 or pin). Independent of the map RP — detail-pane only.
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function useTropicalCycloneWindLadder(
  iso3: NationalIso3,
  admId: string,
  windThreshold: WindThreshold,
  displayMode: WindDisplayMode,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.hazardTropicalCycloneWindLadder(
      iso3,
      admId,
      windThreshold,
      displayMode,
    ),
    queryFn: ({ signal }) =>
      fetchTropicalCycloneWindLadder(iso3, admId, windThreshold, displayMode, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
