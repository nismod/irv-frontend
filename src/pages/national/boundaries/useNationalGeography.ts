import type { FeatureCollection } from 'geojson';
import { useMemo } from 'react';

import {
  nationalOutlineRows,
  type NationalAdminRow,
} from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalBoundaries } from '@/pages/national/boundaries/useNationalBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  nationalQueryPendingFromResult,
  type NationalQueryPendingInput,
} from '@/pages/national/loading/nationalQueryPending';

/** Deck slot for the country choropleth — outline or one active fill. */
export const NATIONAL_GEOGRAPHY_LAYER_ID = 'geography';

export type NationalGeography = {
  boundaries: FeatureCollection | null;
  outlineRows: readonly NationalAdminRow[];
} & NationalQueryPendingInput;

/**
 * Country + admin polygons for the overlay map.
 * Not a card. Pass `enabled: false` on Overview — the map is unmounted.
 */
export function useNationalGeography(iso3: NationalIso3, enabled = true): NationalGeography {
  const { adminLevel } = useNationalAdminLevel();
  const query = useNationalBoundaries(iso3, adminLevel, enabled);
  const settledData = query.data ?? null;
  const outlineRows = useMemo(() => nationalOutlineRows(settledData), [settledData]);
  const pending = nationalQueryPendingFromResult(query);

  return {
    boundaries: settledData,
    outlineRows,
    ...pending,
  };
}
