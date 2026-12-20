import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import { fetchBoundaries } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';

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
