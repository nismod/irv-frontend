import type { CameraCenter } from '@/lib/portolano/camera/cameraCommandTypes';

/**
 * Normalizes MapLibre / react-map-gl center values (`[lng, lat]` or `{ lng, lat }`)
 * to a lng/lat tuple. Returns undefined when the value is missing or invalid.
 */
export function normalizeLngLatLikeToTuple(center: unknown): [number, number] | undefined {
  if (Array.isArray(center) && center.length >= 2) {
    const lng = center[0];
    const lat = center[1];
    if (typeof lng === 'number' && typeof lat === 'number') {
      return [lng, lat];
    }
  }

  if (typeof center === 'object' && center !== null && 'lng' in center && 'lat' in center) {
    const lng = (center as { lng: unknown }).lng;
    const lat = (center as { lat: unknown }).lat;
    if (typeof lng === 'number' && typeof lat === 'number') {
      return [lng, lat];
    }
  }

  return undefined;
}

/** Same as `normalizeLngLatLikeToTuple`, as a `CameraCenter` object. */
export function normalizeLngLatLikeToCenter(center: unknown): CameraCenter | undefined {
  const tuple = normalizeLngLatLikeToTuple(center);
  if (!tuple) {
    return undefined;
  }
  return { longitude: tuple[0], latitude: tuple[1] };
}
