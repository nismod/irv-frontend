import { useQuery } from '@tanstack/react-query';

import {
  fetchNbsProfile,
  type NbsSeriesDims,
} from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Profile for one NBS card on one admin unit (country or pin).
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function useNbsProfile(
  card: NbsCardId,
  iso3: NationalIso3,
  admId: string,
  dims: NbsSeriesDims,
  enabled: boolean,
) {
  const catchment = card === NATIONAL_LAYER_IDS.riverCatchmentRestoration;
  return useQuery({
    queryKey: nationalQueryKeys.nbsProfile(
      card,
      iso3,
      admId,
      // Catchment scoreboard does not change with the measure or approach.
      catchment ? null : dims.metric,
      catchment ? null : (dims.landUse ?? null),
      catchment ? null : (dims.shoreline ?? null),
      !catchment && dims.metric === 'implementation_cost' ? (dims.approach ?? null) : null,
    ),
    queryFn: ({ signal }) => fetchNbsProfile(card, iso3, admId, dims, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
