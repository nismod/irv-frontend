/**
 * Shared profile / chart figure labels.
 * Pending fetches use the em dash; published-null or missing use ``NO_DATA_LABEL``.
 * Hard errors stay on per-layer status copy.
 */
export const PROFILE_PENDING_VALUE = '—';

export const NO_DATA_LABEL = 'No data';

/**
 * Word unit beside a real figure. A placeholder or missing value carries no noun.
 * `$` and `%` stay in the figure, so those cells pass no unit.
 */
export function profileFigureUnit(
  unit: string | undefined,
  valueText: string | null,
): string | undefined {
  if (valueText == null || !unit) {
    return undefined;
  }
  return unit;
}

/**
 * Semibold label for the selected cell in a row of siblings.
 * A one-cell row is not emphasized. A selected id that is not in the row
 * emphasizes nothing.
 */
export function profileCellEmphasized(
  cellId: string,
  selectedId: string | null | undefined,
  siblingCount: number,
): boolean {
  return siblingCount > 1 && selectedId != null && cellId === selectedId;
}
