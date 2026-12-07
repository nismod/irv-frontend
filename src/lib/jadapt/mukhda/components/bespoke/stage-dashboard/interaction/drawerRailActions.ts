/** Control-stack drawer toggle — same policy as re-clicking the active rail item. */
export function toggleOverlayDrawer<T extends string>(
  activeDrawer: T,
  onDrawerChange: (drawer: T) => void,
): void {
  onDrawerChange(activeDrawer);
}
