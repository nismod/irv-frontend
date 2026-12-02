/**
 * Persist the opaque pane pixel size only from a finished user resize.
 * `SplitPanel` must use `onLayoutChanged` (pointer up / resize key), never
 * `onLayoutChange` (every drag pixel). Skip group redistributes and drawer
 * width transitions.
 */
export function shouldPersistOpaquePaneSize({
  isUserInteraction,
  animate,
}: {
  isUserInteraction: boolean;
  animate: boolean;
}): boolean {
  return isUserInteraction && !animate;
}
