import type { LngLatBoundsLike } from 'react-map-gl/maplibre';

import type { CameraCenter } from '@/lib/portolano/camera/cameraCommandTypes';
import type { LiveMapInstance } from '@/lib/portolano/camera/liveMapInstance';
import { normalizeLngLatLikeToCenter } from '@/lib/portolano/camera/normalizeLngLatLike';
import {
  mapPaddingToViewportCenterOffset,
  ZERO_MAP_PADDING,
  type MapPadding,
} from '@/lib/portolano/viewport/mapPadding';

/** Camera target after chrome inset is baked into center/zoom (padding left at zero). */
export type BakedCamera = {
  center: [number, number];
  zoom: number;
  bearing?: number;
  pitch?: number;
};

/**
 * Bakes chrome inset into a point target so fly/ease/jump can run with map
 * padding left at zero. Uses a temporary jump + project/unproject, then restores
 * the prior camera (including padding).
 */
export function bakeCameraForPoint(
  map: LiveMapInstance,
  {
    center,
    zoom,
    bearing,
    pitch,
    viewportPadding,
  }: {
    center: CameraCenter;
    zoom?: number;
    bearing?: number;
    pitch?: number;
    viewportPadding: MapPadding;
  },
): BakedCamera {
  const resolvedZoom = zoom ?? map.getZoom();
  const offset = mapPaddingToViewportCenterOffset(viewportPadding);

  if (offset.x === 0 && offset.y === 0) {
    return {
      center: [center.longitude, center.latitude],
      zoom: resolvedZoom,
      bearing: bearing ?? map.getBearing(),
      pitch: pitch ?? map.getPitch(),
    };
  }

  const restoreCenter = map.getCenter();
  const restoreZoom = map.getZoom();
  const restoreBearing = map.getBearing();
  const restorePitch = map.getPitch();
  const restorePadding = map.getPadding();

  map.jumpTo({
    center: [center.longitude, center.latitude],
    zoom: resolvedZoom,
    ...(bearing !== undefined ? { bearing } : {}),
    ...(pitch !== undefined ? { pitch } : {}),
    padding: ZERO_MAP_PADDING,
  });

  const targetScreen = map.project([center.longitude, center.latitude]);
  const bakedLngLat = map.unproject([targetScreen.x - offset.x, targetScreen.y - offset.y]);

  const baked: BakedCamera = {
    center: [bakedLngLat.lng, bakedLngLat.lat],
    zoom: resolvedZoom,
    bearing: bearing ?? map.getBearing(),
    pitch: pitch ?? map.getPitch(),
  };

  map.jumpTo({
    center: [restoreCenter.lng, restoreCenter.lat],
    zoom: restoreZoom,
    bearing: restoreBearing,
    pitch: restorePitch,
    padding: restorePadding,
  });

  return baked;
}

/**
 * Raises a fit zoom to `minZoom` and caps it at `maxZoom`.
 * When the floor is above the ceiling, `maxZoom` wins.
 */
export function clampFitBoundsZoom(
  zoom: number,
  { minZoom, maxZoom }: { minZoom?: number; maxZoom?: number } = {},
): number {
  let next = zoom;
  // Opening fit uses Infinity as a "no cap" stand-in; ignore non-finite limits.
  if (minZoom !== undefined && Number.isFinite(minZoom)) {
    next = Math.max(next, minZoom);
  }
  if (maxZoom !== undefined && Number.isFinite(maxZoom)) {
    next = Math.min(next, maxZoom);
  }
  return next;
}

/**
 * Resolves fit-bounds camera as if `viewportPadding` were applied, returning
 * center/zoom for an ease/fly that leaves map padding unchanged.
 */
export function bakeCameraForBounds(
  map: LiveMapInstance,
  {
    bounds,
    viewportPadding,
    maxZoom,
    minZoom,
  }: {
    bounds: LngLatBoundsLike;
    viewportPadding: MapPadding;
    maxZoom?: number;
    minZoom?: number;
  },
): BakedCamera | null {
  const camera = map.cameraForBounds(bounds, {
    padding: viewportPadding,
    ...(maxZoom !== undefined ? { maxZoom } : {}),
  });

  if (!camera?.center) {
    return null;
  }

  const center = normalizeLngLatLikeToCenter(camera.center);
  if (!center) {
    return null;
  }

  return {
    center: [center.longitude, center.latitude],
    zoom: clampFitBoundsZoom(camera.zoom ?? map.getZoom(), {
      minZoom,
      maxZoom,
    }),
    bearing: camera.bearing,
    pitch: map.getPitch(),
  };
}
