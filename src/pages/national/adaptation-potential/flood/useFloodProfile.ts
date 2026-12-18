import { useQuery } from '@tanstack/react-query';

import { fetchFloodProfile } from '@/pages/national/adaptation-potential/flood/fetchFlood';
import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Profile for one flood-protection card on one admin unit (country or pin).
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function useFloodProfile(
  card: FloodCardId,
  iso3: NationalIso3,
  admId: string,
  enabled: boolean,
) {
  return useQuery({
    queryKey:
      card === NATIONAL_LAYER_IDS.existingFloodProtection
        ? nationalQueryKeys.existingFloodProtectionProfile(iso3, admId)
        : nationalQueryKeys.riverNetworkProfile(iso3, admId),
    queryFn: ({ signal }) => fetchFloodProfile(card, iso3, admId, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
