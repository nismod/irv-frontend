import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import { fetchDirectDamage } from '@/pages/national/risk/infrastructure-network/fetchDirectDamage';
import type {
  InfrastructureType,
  NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';
import type { RoadClass } from '@/pages/national/shared/controls/roadClass';

/** Direct-damage values for one country, grain, hazard, infra, and class. */
export function useDirectDamageMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  hazard: NetworkHazard,
  infrastructureType: InfrastructureType,
  assetClass: RoadClass,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.directDamage(
      iso3,
      adminLevel,
      hazard,
      infrastructureType,
      assetClass,
    ),
    queryFn: ({ signal }) =>
      fetchDirectDamage(iso3, adminLevel, hazard, infrastructureType, assetClass, signal),
    enabled,
  });
}
