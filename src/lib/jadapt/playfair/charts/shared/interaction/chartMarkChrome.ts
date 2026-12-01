/**
 * Whether highlight or selection outline chrome should paint for this mark id.
 * Shared by band row outlines and doughnut wedge outlines.
 */
export function isChartMarkChromeActive(
  itemId: string,
  activeHighlightId: string | null,
  activeSelectedId: string | null,
): boolean {
  return activeHighlightId === itemId || activeSelectedId === itemId;
}
