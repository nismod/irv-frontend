import { useQuery } from '@tanstack/react-query';

import {
  fetchOutcomesProfile,
  type OutcomesScenarioDims,
} from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

/**
 * Outcomes profile for one admin unit (country ISO3 or pinned shape id).
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 * Scenario dims (urbanisation / design flood) refetch when they change.
 */
export function useOutcomesProfile(
  card: OutcomesCardId,
  iso3: NationalIso3,
  admId: string | null,
  scenario: OutcomesScenarioDims,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.outcomesProfile(card, iso3, admId ?? '', scenario),
    queryFn: ({ signal }) => fetchOutcomesProfile(card, iso3, admId!, scenario, signal),
    enabled: enabled && admId != null && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
