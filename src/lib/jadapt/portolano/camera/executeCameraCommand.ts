import {
  bakeCameraForBounds,
  bakeCameraForPoint,
  clampFitBoundsZoom,
  type BakedCamera,
} from '@/lib/portolano/camera/bakeViewportInset';
import type {
  CameraCommand,
  CameraFraming,
  CameraViewTarget,
} from '@/lib/portolano/camera/cameraCommandTypes';
import { toCameraPaddingObject } from '@/lib/portolano/camera/cameraPadding';
import type { LiveMapInstance } from '@/lib/portolano/camera/liveMapInstance';
import { normalizeLngLatLikeToTuple } from '@/lib/portolano/camera/normalizeLngLatLike';
import { resolveMotionDuration } from '@/lib/portolano/camera/resolveMotionDuration';
import {
  isNonZeroMapPadding,
  readMapPadding,
  type MapPadding,
} from '@/lib/portolano/viewport/mapPadding';

function cameraPoseOptions(target: CameraViewTarget) {
  const { longitude, latitude, zoom, bearing, pitch, padding } = target;
  const center: [number, number] | undefined =
    longitude !== undefined && latitude !== undefined ? [longitude, latitude] : undefined;
  const paddingObject = toCameraPaddingObject(padding);

  return {
    ...(center !== undefined ? { center } : {}),
    ...(zoom !== undefined ? { zoom } : {}),
    ...(bearing !== undefined ? { bearing } : {}),
    ...(pitch !== undefined ? { pitch } : {}),
    ...(paddingObject !== undefined ? { padding: paddingObject } : {}),
  };
}

function bakedCameraOptions(baked: BakedCamera) {
  return {
    center: baked.center,
    zoom: baked.zoom,
    ...(baked.bearing !== undefined ? { bearing: baked.bearing } : {}),
    ...(baked.pitch !== undefined ? { pitch: baked.pitch } : {}),
  };
}

/**
 * Effective framing for this run.
 * Persistent map padding + visible-viewport would double-inset — force map-surface.
 * Visible-viewport without `viewportPadding` cannot bake — fall back to map-surface.
 */
export function resolveEffectiveFraming({
  map,
  framing = 'map-surface',
  viewportPadding,
}: {
  map: LiveMapInstance;
  framing?: CameraFraming;
  viewportPadding?: MapPadding;
}): CameraFraming {
  if (framing !== 'visible-viewport') {
    return 'map-surface';
  }

  if (isNonZeroMapPadding(readMapPadding(map))) {
    return 'map-surface';
  }

  if (viewportPadding === undefined) {
    return 'map-surface';
  }

  return 'visible-viewport';
}

/**
 * Executes a typed camera command against a live MapLibre instance.
 *
 * Animated commands (`fly-to-point`, `fit-bounds`, `ease-to`) take a
 * `CameraMotion`: fixed duration or distance-speed (see `resolveMotionDuration`).
 * `jump-to` is instantaneous and has no motion.
 *
 * **Framing** (default `map-surface`):
 * - `map-surface` — move against the full map (uses persistent `BaseMap` padding).
 * - `visible-viewport` — bake `viewportPadding` into center/zoom, leave map
 *   padding at zero. Pass the same inset the chrome occupies. If the map already
 *   has non-zero persistent padding, framing is forced to `map-surface` to avoid
 *   double padding.
 *
 * Callers own when to run this (selection, search, controls, session restore).
 */
export function executeCameraCommand({
  map,
  command,
  framing = 'map-surface',
  viewportPadding,
}: {
  map: LiveMapInstance;
  command: CameraCommand;
  framing?: CameraFraming;
  viewportPadding?: MapPadding;
}) {
  const effectiveFraming = resolveEffectiveFraming({
    map,
    framing,
    viewportPadding,
  });
  const bakePadding = effectiveFraming === 'visible-viewport' ? viewportPadding : undefined;

  switch (command.type) {
    case 'fly-to-point': {
      const targetCenter: [number, number] = [command.point.longitude, command.point.latitude];
      const duration = resolveMotionDuration({
        map,
        motion: command.motion,
        targetCenter,
        targetZoom: command.zoom,
      });

      if (bakePadding !== undefined) {
        const baked = bakeCameraForPoint(map, {
          center: command.point,
          zoom: command.zoom,
          viewportPadding: bakePadding,
        });
        map.flyTo({
          center: baked.center,
          zoom: baked.zoom,
          duration,
          essential: command.essential ?? true,
        });
        return;
      }

      map.flyTo({
        center: targetCenter,
        ...(command.zoom !== undefined ? { zoom: command.zoom } : {}),
        duration,
        essential: command.essential ?? true,
      });
      return;
    }

    case 'fit-bounds': {
      if (bakePadding !== undefined) {
        const baked = bakeCameraForBounds(map, {
          bounds: command.bounds,
          viewportPadding: bakePadding,
          maxZoom: command.maxZoom,
          minZoom: command.minZoom,
        });

        if (!baked) {
          return;
        }

        const duration = resolveMotionDuration({
          map,
          motion: command.motion,
          targetCenter: baked.center,
          targetZoom: baked.zoom,
        });
        map.easeTo({
          ...bakedCameraOptions(baked),
          duration,
        });
        return;
      }

      const fitPadding = toCameraPaddingObject(command.padding);
      const cameraForBoundsOptions = {
        ...(fitPadding !== undefined ? { padding: fitPadding } : {}),
        ...(command.maxZoom !== undefined ? { maxZoom: command.maxZoom } : {}),
      };
      const cameraForBounds = map.cameraForBounds(command.bounds, cameraForBoundsOptions);

      // MapLibre fitBounds has a ceiling only. A floor needs cameraForBounds + easeTo.
      if (command.minZoom !== undefined) {
        const center = normalizeLngLatLikeToTuple(cameraForBounds?.center);
        if (center === undefined) {
          return;
        }

        const zoom = clampFitBoundsZoom(cameraForBounds?.zoom ?? map.getZoom(), {
          minZoom: command.minZoom,
          maxZoom: command.maxZoom,
        });
        const duration = resolveMotionDuration({
          map,
          motion: command.motion,
          targetCenter: center,
          targetZoom: zoom,
        });
        map.easeTo({
          center,
          zoom,
          duration,
        });
        return;
      }

      const duration = resolveMotionDuration({
        map,
        motion: command.motion,
        targetCenter: normalizeLngLatLikeToTuple(cameraForBounds?.center),
        targetZoom: cameraForBounds?.zoom,
      });

      map.fitBounds(command.bounds, {
        ...cameraForBoundsOptions,
        duration,
      });
      return;
    }

    case 'ease-to': {
      const { longitude, latitude, zoom, bearing, pitch } = command.target;

      if (bakePadding !== undefined && longitude !== undefined && latitude !== undefined) {
        const baked = bakeCameraForPoint(map, {
          center: { longitude, latitude },
          zoom,
          bearing,
          pitch,
          viewportPadding: bakePadding,
        });
        const duration = resolveMotionDuration({
          map,
          motion: command.motion,
          targetCenter: baked.center,
          targetZoom: baked.zoom,
        });
        map.easeTo({
          ...bakedCameraOptions(baked),
          duration,
        });
        return;
      }

      const duration = resolveMotionDuration({
        map,
        motion: command.motion,
        targetCenter:
          longitude !== undefined && latitude !== undefined ? [longitude, latitude] : undefined,
        targetZoom: zoom,
      });

      map.easeTo({
        ...cameraPoseOptions(command.target),
        duration,
      });
      return;
    }

    case 'jump-to': {
      const { longitude, latitude, zoom, bearing, pitch } = command.target;

      if (bakePadding !== undefined && longitude !== undefined && latitude !== undefined) {
        const baked = bakeCameraForPoint(map, {
          center: { longitude, latitude },
          zoom,
          bearing,
          pitch,
          viewportPadding: bakePadding,
        });
        map.jumpTo(bakedCameraOptions(baked));
        return;
      }

      map.jumpTo(cameraPoseOptions(command.target));
      return;
    }

    default: {
      const _exhaustiveCheck: never = command;
      return _exhaustiveCheck;
    }
  }
}
