export type DescendingValueRow = {
  id: string;
  value: number | null | undefined;
};

/**
 * Finite values, highest first. Ties keep input order.
 * Shared by the ranked bar window and tooltip ranks so both number the same list.
 */
export function finiteRowsByDescendingValue<T extends { value: number | null | undefined }>(
  rows: readonly T[],
): (T & { value: number })[] {
  return rows
    .filter((row): row is T & { value: number } => row.value != null && Number.isFinite(row.value))
    .slice()
    .sort((left, right) => right.value - left.value);
}

/**
 * 1-based rank among finite values (1 = highest).
 * Skips null and non-finite values. Not limited to the painted chart window.
 */
export function rankByDescendingValue(rows: readonly DescendingValueRow[]): Map<string, number> {
  return new Map(finiteRowsByDescendingValue(rows).map((row, index) => [row.id, index + 1]));
}
