import {
  fetchNbsSeries,
  type NbsSeriesDims,
} from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { NationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/** NBS choropleth series for one card encoding. */
export function useNbsMetrics(
  card: NbsCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  dims: NbsSeriesDims,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.nbs(
      card,
      iso3,
      adminLevel,
      dims.metric,
      dims.landUse ?? null,
      dims.shoreline ?? null,
      dims.metric === 'implementation_cost' ? (dims.approach ?? null) : null,
    ),
    queryFn: ({ signal }) => fetchNbsSeries(card, iso3, adminLevel, dims, signal),
    enabled,
  });
}
