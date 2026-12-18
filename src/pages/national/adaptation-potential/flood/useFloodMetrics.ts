import {
  fetchFloodSeries,
  type FloodSeriesDims,
} from '@/pages/national/adaptation-potential/flood/fetchFlood';
import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';

/** Flood-protection choropleth series for one card encoding. */
export function useFloodMetrics(
  card: FloodCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  dims: FloodSeriesDims,
  enabled: boolean,
) {
  const isRiver = card === NATIONAL_LAYER_IDS.riverNetworkContext;
  const urbanisation = dims.urbanisation;
  return useNationalQuery({
    queryKey: isRiver
      ? nationalQueryKeys.riverNetwork(
          iso3,
          adminLevel,
          // Caller must supply urbanisation for river network.
          urbanisation ?? 'total',
        )
      : nationalQueryKeys.existingFloodProtection(iso3, adminLevel),
    queryFn: ({ signal }) => fetchFloodSeries(card, iso3, adminLevel, dims, signal),
    enabled: enabled && (!isRiver || urbanisation != null),
  });
}
