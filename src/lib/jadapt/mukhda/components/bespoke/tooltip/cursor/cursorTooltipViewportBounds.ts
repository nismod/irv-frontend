import type { CursorTooltipBounds } from '@/lib/mukhda/components/bespoke/tooltip/cursor/placeCursorTooltip';

/**
 * Inset from the visual viewport edge for portaled cursor flip decisions so
 * cards are not flush to the screen. Shared by chart and map hover.
 */
export const CURSOR_TOOLTIP_VIEWPORT_INSET_PX = 8;

type RectLike = {
  left: number;
  top: number;
  width: number;
  height: number;
};

/** Visual viewport box in the same space as `getBoundingClientRect`. */
export function visualViewportRect(): RectLike {
  const viewport = window.visualViewport;
  if (viewport != null) {
    return {
      left: viewport.offsetLeft,
      top: viewport.offsetTop,
      width: viewport.width,
      height: viewport.height,
    };
  }
  return {
    left: 0,
    top: 0,
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

/**
 * Flip frame for portaled cursor tooltips — visual viewport minus edge inset,
 * in client / fixed coordinates (same space as `getBoundingClientRect`).
 */
export function cursorTooltipViewportBounds(
  insetPx: number = CURSOR_TOOLTIP_VIEWPORT_INSET_PX,
): CursorTooltipBounds | null {
  const frame = visualViewportRect();
  const width = frame.width - 2 * insetPx;
  const height = frame.height - 2 * insetPx;
  if (width <= 0 || height <= 0) {
    return null;
  }
  return {
    left: frame.left + insetPx,
    top: frame.top + insetPx,
    width,
    height,
  };
}
