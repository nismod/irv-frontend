import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchTropicalCycloneWindProfile } from '@/pages/national/hazard/tropical-cyclone-wind/fetchTropicalCycloneWind';
import type {
  WindDisplayMode,
  WindReturnPeriod,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';

/**
 * Nested thresholds and exclusive bands at one RP × display mode for one
 * admin unit (country ISO3 or pin). Independent of the map threshold —
 * detail-pane only. Uses `NATIONAL_QUERY_CACHE` only so a pin/RP change does
 * not flash stale cells.
 */
export function useTropicalCycloneWindProfile(
  iso3: NationalIso3,
  admId: string,
  returnPeriodYears: WindReturnPeriod,
  displayMode: WindDisplayMode,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.hazardTropicalCycloneWindProfile(
      iso3,
      admId,
      returnPeriodYears,
      displayMode,
    ),
    queryFn: ({ signal }) =>
      fetchTropicalCycloneWindProfile(iso3, admId, returnPeriodYears, displayMode, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
