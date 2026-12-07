import type { MapPadding } from '@/lib/portolano/viewport/mapPadding';

type RectEdges = Pick<DOMRect, 'top' | 'right' | 'bottom' | 'left'>;

/**
 * Derives MapLibre padding from the map container rect and the visible-hole
 * rect (CSS pixels). Each side is rounded up with `Math.ceil` and clamped to
 * ≥ 0 — a hole that extends outside the map does not produce negative padding.
 *
 * Callers own what the hole element is; this function is pure geometry.
 */
export function getOverlayAwarePadding(mapRect: RectEdges, viewportRect: RectEdges): MapPadding {
  return {
    top: Math.max(0, Math.ceil(viewportRect.top - mapRect.top)),
    right: Math.max(0, Math.ceil(mapRect.right - viewportRect.right)),
    bottom: Math.max(0, Math.ceil(mapRect.bottom - viewportRect.bottom)),
    left: Math.max(0, Math.ceil(viewportRect.left - mapRect.left)),
  };
}
