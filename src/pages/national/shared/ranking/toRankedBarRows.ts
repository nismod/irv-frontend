import type { RankedBarSourceRow } from '@/lib/playfair/charts/band/bar/buildRankedBarItems';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';

/** Map national admin rows onto the playfair ranking source shape. */
export function toRankedBarRows(rows: readonly NationalAdminRow[]): RankedBarSourceRow[] {
  return rows.map((row) => ({
    id: row.adm_id,
    label: row.name,
    value: row.value,
  }));
}
