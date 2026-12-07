/** Container-relative pointer or placed origin. */
export type CursorTooltipPoint = {
  left: number;
  top: number;
};

/** Measured tooltip box. */
export type CursorTooltipSize = {
  width: number;
  height: number;
};

/**
 * Flip rectangle in the same coordinate space as the pointer.
 * Portaled chart/map cards use the visual viewport in client/fixed space.
 */
export type CursorTooltipBounds = {
  left: number;
  top: number;
  width: number;
  height: number;
};

/** Vertical axis policy — charts prefer above; map keeps below. */
export type CursorTooltipVerticalPreference = 'below' | 'above';

/**
 * Horizontal axis policy. `auto` prefers the side of the pointer with more
 * free room inside `bounds` (right-docked chart panes usually lean left).
 */
export type CursorTooltipHorizontalPreference = 'right' | 'left' | 'auto';

type PlaceCursorTooltipInput = {
  pointer: CursorTooltipPoint;
  offset: { x: number; y: number };
  /** Null until the tooltip node has been measured. */
  tooltipSize: CursorTooltipSize | null;
  /**
   * Flip decision frame only (same coordinates as `pointer`). Omit or pass null
   * for a plain offset. Axes are independent — a card taller than the box still
   * flips horizontally. Does not resize or clamp; the card may overhang `bounds`.
   */
  bounds?: CursorTooltipBounds | null;
  /**
   * Prefer below (map / default) or above (charts) the pointer; flip only when
   * that side overhangs the frame more than the opposite side.
   */
  verticalPreference?: CursorTooltipVerticalPreference;
  /**
   * Prefer right (map / default), left, or `auto` (more free space). Flip only
   * when the preferred side overhangs more than the opposite side.
   */
  horizontalPreference?: CursorTooltipHorizontalPreference;
};

/**
 * Places a cursor tooltip beside the pointer (visx `TooltipWithBounds` flip).
 * Horizontal / vertical preferences choose the preferred side; flip only when
 * that side overhangs the frame more than the opposite. Does not clamp or
 * resize — callers apply the result as `transform: translate` from an origin
 * at `(0, 0)` so absolute shrink-to-fit is not biased by edge `left`/`top`.
 * When `bounds` or `tooltipSize` is missing, returns `pointer + offset`.
 */
export function placeCursorTooltip({
  pointer,
  offset,
  tooltipSize,
  bounds,
  verticalPreference = 'below',
  horizontalPreference = 'right',
}: PlaceCursorTooltipInput): CursorTooltipPoint {
  if (
    tooltipSize == null ||
    tooltipSize.width <= 0 ||
    tooltipSize.height <= 0 ||
    bounds == null ||
    bounds.width <= 0 ||
    bounds.height <= 0
  ) {
    return {
      left: pointer.left + offset.x,
      top: pointer.top + offset.y,
    };
  }

  // Bounds-local pointer — visx assumes the parent origin is (0, 0).
  const localLeft = pointer.left - bounds.left;
  const localTop = pointer.top - bounds.top;
  const { width: ownWidth, height: ownHeight } = tooltipSize;
  const { x: offsetLeft, y: offsetTop } = offset;

  const rightPlacementClippedPx = localLeft + offsetLeft + ownWidth - bounds.width;
  const leftPlacementClippedPx = ownWidth - localLeft - offsetLeft;
  const freeRightPx = bounds.width - localLeft;
  const freeLeftPx = localLeft;

  let preferLeft: boolean;
  if (horizontalPreference === 'left') {
    preferLeft = true;
  } else if (horizontalPreference === 'auto') {
    preferLeft = freeLeftPx >= freeRightPx;
  } else {
    preferLeft = false;
  }

  const placeTooltipLeft = preferLeft
    ? !(leftPlacementClippedPx > 0 && leftPlacementClippedPx > rightPlacementClippedPx)
    : rightPlacementClippedPx > 0 && rightPlacementClippedPx > leftPlacementClippedPx;

  const bottomPlacementClippedPx = localTop + offsetTop + ownHeight - bounds.height;
  const topPlacementClippedPx = ownHeight - localTop - offsetTop;
  const placeTooltipUp =
    verticalPreference === 'above'
      ? !(topPlacementClippedPx > 0 && topPlacementClippedPx > bottomPlacementClippedPx)
      : bottomPlacementClippedPx > 0 && bottomPlacementClippedPx > topPlacementClippedPx;

  const left = placeTooltipLeft ? localLeft - ownWidth - offsetLeft : localLeft + offsetLeft;
  const top = placeTooltipUp ? localTop - ownHeight - offsetTop : localTop + offsetTop;

  return {
    left: Math.round(bounds.left + left),
    top: Math.round(bounds.top + top),
  };
}
