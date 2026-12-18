import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRoads } from '@/pages/national/exposure/roads/fetchRoads';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { RoadClass } from '@/pages/national/shared/controls/roadClass';

/** Road length values for one country, grain, and road class. */
export function useRoadsMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  roadClass: RoadClass,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.exposureRoads(iso3, adminLevel, roadClass),
    queryFn: ({ signal }) => fetchRoads(iso3, adminLevel, roadClass, signal),
    enabled,
  });
}
