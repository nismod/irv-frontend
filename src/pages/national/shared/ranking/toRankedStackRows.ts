import type {
  RankedStackPart,
  RankedStackSourceRow,
} from '@/lib/playfair/charts/band/stacked/buildRankedStackedBarItems';

/** Place row for a Mix ranking — same id/label/value shape as ranked bars. */
export type RankedPlaceRow = {
  id: string;
  label: string;
  value: number | null;
};

/**
 * Magnitude place rows plus partition parts for a Mix ranking.
 * Missing adm ids get an empty parts list so the builder drops them.
 */
export function toRankedStackRows(
  rows: readonly RankedPlaceRow[],
  partsByAdmId: ReadonlyMap<string, readonly RankedStackPart[]>,
): RankedStackSourceRow[] {
  return rows.map((row) => ({
    id: row.id,
    label: row.label,
    rankValue: row.value,
    parts: partsByAdmId.get(row.id) ?? [],
  }));
}
