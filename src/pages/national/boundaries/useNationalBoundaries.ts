import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import { fetchBoundaries } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { NationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/**
 * Shared admin polygons. One key per country and grain — not a card.
 * Overlay maps enable this query. Overview does not.
 */
export function useNationalBoundaries(
  iso3: NationalIso3,
  level: NationalAdminLevel,
  enabled = true,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.boundaries(iso3, level),
    queryFn: ({ signal }) => fetchBoundaries(iso3, level, signal),
    enabled,
  });
}
