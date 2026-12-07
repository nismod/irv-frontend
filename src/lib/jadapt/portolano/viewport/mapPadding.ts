/**
 * Four-side MapLibre padding in CSS pixels (all sides required).
 * Camera commands may pass partial `CameraPadding`; expand via `toCameraPaddingObject`.
 */
export type MapPadding = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

/** Zero inset — full map surface is the framing rect. */
export const ZERO_MAP_PADDING: MapPadding = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};

/** True when any side is non-zero. */
export function isNonZeroMapPadding(padding: MapPadding): boolean {
  return padding.top !== 0 || padding.right !== 0 || padding.bottom !== 0 || padding.left !== 0;
}

const PADDING_EQUALITY_EPSILON_PX = 0.5;

/** Near-equality for live vs estimated padding comparisons. */
export function isPaddingNearEqual(
  a: MapPadding,
  b: MapPadding,
  epsilonPx = PADDING_EQUALITY_EPSILON_PX,
): boolean {
  return (
    Math.abs(a.top - b.top) <= epsilonPx &&
    Math.abs(a.right - b.right) <= epsilonPx &&
    Math.abs(a.bottom - b.bottom) <= epsilonPx &&
    Math.abs(a.left - b.left) <= epsilonPx
  );
}

/**
 * Screen offset from map-surface center to the center of the padded visible
 * hole: `((left - right) / 2, (top - bottom) / 2)`.
 */
export function mapPaddingToViewportCenterOffset(padding: MapPadding): {
  x: number;
  y: number;
} {
  return {
    x: (padding.left - padding.right) / 2,
    y: (padding.top - padding.bottom) / 2,
  };
}

/** Reads MapLibre `getPadding()` into a full `MapPadding` (missing sides → 0). */
export function readMapPadding(map: {
  getPadding: () => {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
}): MapPadding {
  const padding = map.getPadding();
  return {
    top: padding.top ?? 0,
    right: padding.right ?? 0,
    bottom: padding.bottom ?? 0,
    left: padding.left ?? 0,
  };
}
