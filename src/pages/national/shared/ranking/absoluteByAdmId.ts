import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';

/** Index finite absolute metric rows by admin id for share-of-total joins. */
export function absoluteByAdmId(rows: readonly NationalAdminRow[]): Map<string, number> {
  const byId = new Map<string, number>();
  for (const row of rows) {
    if (row.value != null && Number.isFinite(row.value)) {
      byId.set(row.adm_id, row.value);
    }
  }
  return byId;
}
