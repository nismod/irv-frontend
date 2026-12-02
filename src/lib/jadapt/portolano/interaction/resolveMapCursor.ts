export type MapHoverCursor = 'pointer' | 'default';

/**
 * deck.gl `getCursor` string when hovering a pickable feature.
 * Empty string leaves the MapLibre pan cursor. Caller chooses the hover
 * cursor — pointer for a click target, default for hover-only.
 */
export function resolveMapCursor(
  isHoveringPickable: boolean,
  hoverCursor: MapHoverCursor = 'pointer',
): string {
  return isHoveringPickable ? hoverCursor : '';
}

/**
 * Overlay cursor from collected hits.
 * Exclusive features are click targets. Additive rasters are hover-only.
 */
export function resolveCollectedHoverCursor(
  isHovering: boolean,
  isHoveringExclusive = false,
): string {
  if (isHoveringExclusive) {
    return 'pointer';
  }

  return resolveMapCursor(isHovering, 'default');
}
