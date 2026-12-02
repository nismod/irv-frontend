import { clampFitBoundsZoom } from '@/lib/portolano/camera/bakeViewportInset';
import type {
  CameraBounds,
  CameraCenter,
  CameraCommand,
  CameraMotion,
} from '@/lib/portolano/camera/cameraCommandTypes';

/**
 * Axis-aligned bboxes clamped to -180…+180 that cross the antimeridian often
 * span ~360° and make fitBounds zoom to the whole globe.
 */
const ANTIMERIDIAN_LON_SPAN_THRESHOLD = 180;

/** Default zoom when framing via center point instead of a pathological bbox. */
export const BOUNDS_POINT_FALLBACK_ZOOM = 4;

/** West/south/east/north tuple or southwest/northeast corner pairs. */
export type BoundingBoxLike = CameraBounds | [number, number, number, number];

export type BoundsFramingInput = {
  bounds: BoundingBoxLike;
  maxZoom?: number;
  minZoom?: number;
  center?: CameraCenter;
};

function isWestSouthEastNorthTuple(
  bounds: BoundingBoxLike,
): bounds is [number, number, number, number] {
  return (
    Array.isArray(bounds) &&
    bounds.length === 4 &&
    typeof bounds[0] === 'number' &&
    typeof bounds[1] === 'number' &&
    typeof bounds[2] === 'number' &&
    typeof bounds[3] === 'number'
  );
}

function getLongitudeSpan(bounds: BoundingBoxLike): number {
  if (isWestSouthEastNorthTuple(bounds)) {
    const [west, , east] = bounds;
    return east - west;
  }

  const [[west], [east]] = bounds;
  return east - west;
}

function toCameraBounds(bounds: BoundingBoxLike): CameraBounds {
  if (isWestSouthEastNorthTuple(bounds)) {
    const [west, south, east, north] = bounds;
    return [
      [west, south],
      [east, north],
    ];
  }

  return bounds;
}

function resolveBoundsCentroid(bounds: BoundingBoxLike): CameraCenter {
  if (isWestSouthEastNorthTuple(bounds)) {
    const [west, south, east, north] = bounds;
    return {
      longitude: (west + east) / 2,
      latitude: (south + north) / 2,
    };
  }

  const [[west, south], [east, north]] = bounds;
  return {
    longitude: (west + east) / 2,
    latitude: (south + north) / 2,
  };
}

/** True when a bbox spans the dateline and cannot be used with fitBounds. */
export function isAntimeridianSpanningBoundingBox(bounds: BoundingBoxLike): boolean {
  return getLongitudeSpan(bounds) >= ANTIMERIDIAN_LON_SPAN_THRESHOLD;
}

/** Zoom for fly-to-point fallback, capped by the caller's maxZoom. */
export function resolvePointFallbackZoom(maxZoom: number): number {
  return Math.min(BOUNDS_POINT_FALLBACK_ZOOM, maxZoom);
}

/** Center for antimeridian fly-to: caller center, else bbox centroid. */
export function resolveBoundsFramingCenter({
  bounds,
  center,
}: Pick<BoundsFramingInput, 'bounds' | 'center'>): CameraCenter {
  if (center) {
    return center;
  }

  return resolveBoundsCentroid(bounds);
}

/**
 * Resolves fit-bounds or fly-to-point when the bbox is unfittable.
 * Callers use this when building a `CameraCommand` from a selection bbox —
 * not wired into `BaseMap`.
 */
export function resolveBoundsCameraCommand({
  bounds,
  center,
  maxZoom,
  minZoom,
  motion,
}: {
  bounds: BoundingBoxLike;
  center?: CameraCenter;
  maxZoom: number;
  minZoom?: number;
  motion: CameraMotion;
}): CameraCommand {
  if (isAntimeridianSpanningBoundingBox(bounds)) {
    return {
      type: 'fly-to-point',
      point: resolveBoundsFramingCenter({ bounds, center }),
      zoom: clampFitBoundsZoom(resolvePointFallbackZoom(maxZoom), {
        minZoom,
        maxZoom,
      }),
      motion,
    };
  }

  return {
    type: 'fit-bounds',
    bounds: toCameraBounds(bounds),
    maxZoom,
    ...(minZoom !== undefined ? { minZoom } : {}),
    motion,
  };
}
