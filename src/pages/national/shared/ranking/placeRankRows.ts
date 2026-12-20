import { finiteRowsByDescendingValue } from '@/lib/playfair/charts/band/bar/rankByDescendingValue';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';

/** One place magnitude for ranking / Top Region peers. */
export type PlaceRankRow = {
  id: string;
  label: string;
  value: number | null;
};

/** Map admin fill rows into place rank rows. */
export function placeRankRows(regions: readonly NationalAdminRow[] | undefined): PlaceRankRow[] {
  return (regions ?? []).map((row) => ({
    id: row.adm_id,
    label: row.name,
    value: row.value,
  }));
}

/**
 * Unique highest finite place (descending magnitude sort).
 * Null when fewer than two finite values or the maximum is tied (including an
 * all-zero series). Callers append a peer cell via `buildTopRegionProfileCell`.
 */
export function uniqueTopRegion(rows: readonly PlaceRankRow[]): PlaceRankRow | null {
  const ranked = finiteRowsByDescendingValue(rows);
  if (ranked.length < 2) {
    return null;
  }
  if (ranked[0].value === ranked[1].value) {
    return null;
  }
  return ranked[0];
}
