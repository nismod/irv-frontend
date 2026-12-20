/**
 * True when `id` is one of this control's category options (e.g. chart bars).
 * The id is a category, not a map feature.
 */
export function isCategoryOptionId<T extends string>(id: string, optionIds: readonly T[]): id is T {
  return optionIds.some((optionId) => optionId === id);
}

/**
 * How a layer category control maps onto a composition chart that only shows
 * `partIds` (plus an optional whole). Off-list ids are `none`, not whole —
 * e.g. `childbearing` on an age doughnut must not look like Total.
 */
export type CategoryPartitionSelection<T extends string> =
  { kind: 'whole' } | { kind: 'part'; id: T } | { kind: 'none' };

/**
 * Resolves the active layer category for a part-only composition chart.
 * `whole` → Selected shows the whole label, center emphasized.
 * `part` → that segment is pinned.
 * `none` → Selected shows None; center is not emphasized (clear still jumps
 * to `wholeId` when the caller wires dismiss).
 */
export function resolveCategoryPartitionSelection<T extends string>({
  current,
  partIds,
  wholeId,
}: {
  current: string;
  partIds: readonly T[];
  wholeId: T;
}): CategoryPartitionSelection<T> {
  if (current === wholeId) {
    return { kind: 'whole' };
  }
  if (isCategoryOptionId(current, partIds)) {
    return { kind: 'part', id: current };
  }
  return { kind: 'none' };
}

/**
 * Next value for a category control that always has a selection.
 * A second click on the selected option returns `total` rather than clearing a pin.
 * `clicked` is a category id from that control, not a map feature.
 */
export function nextCategorySelection<T extends string>(current: T, clicked: string, total: T): T {
  if (clicked === current) {
    return total;
  }
  return clicked as T;
}
