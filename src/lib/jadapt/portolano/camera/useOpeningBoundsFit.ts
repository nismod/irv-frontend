import { useEffect, useState } from 'react';
import type { LngLatBoundsLike, LngLatLike } from 'react-map-gl/maplibre';

import {
  resolveBoundsCameraCommand,
  type BoundingBoxLike,
} from '@/lib/portolano/camera/boundsCameraPolicy';
import type { CameraCenter } from '@/lib/portolano/camera/cameraCommandTypes';
import { executeCameraCommand } from '@/lib/portolano/camera/executeCameraCommand';
import { hasViableMapFitArea } from '@/lib/portolano/camera/hasViableMapFitArea';
import type { LiveMapInstance } from '@/lib/portolano/camera/liveMapInstance';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import { isNonZeroMapPadding, type MapPadding } from '@/lib/portolano/viewport/mapPadding';

/**
 * Hide the map canvas until the opening fit has settled.
 * MapLibre's canvas can ignore opacity on an ancestor.
 */
export const OPENING_BOUNDS_HIDDEN_CLASS_NAME =
  'pointer-events-none opacity-0 [&_.maplibregl-canvas]:opacity-0';

const OPENING_FIT_MOTION = {
  kind: 'fixed-duration' as const,
  durationMs: 0,
};

type OpeningBoundsMap = LiveMapInstance & {
  setPadding: (padding: MapPadding) => void;
  isMoving: () => boolean;
  once: (type: 'moveend' | 'idle', listener: () => void) => void;
  off: (type: 'moveend' | 'idle' | 'resize', listener: () => void) => void;
  on: (type: 'resize', listener: () => void) => void;
  triggerRepaint: () => void;
  getContainer: () => { clientWidth: number; clientHeight: number };
};

type UseOpeningBoundsFitOptions = {
  mapRef: BaseMapRef;
  /**
   * Bounds to fit once into the padded hole. Omit to leave the constructor
   * camera alone and keep the map visible.
   */
  bounds?: LngLatBoundsLike;
  /** Live hole inset. Ignored until `ready`. */
  measuredPadding: MapPadding;
  /** True once the hole has actually been measured, including a real zero. */
  ready: boolean;
  /**
   * False while the map is not the visible surface (scroll presentation).
   * Clears the fitted latch so the next overlay mount fits again.
   */
  active?: boolean;
  /** Zoom cap. Omit to leave the fit uncapped; antimeridian fallback stays at zoom 4. */
  maxZoom?: number;
  /**
   * Zoom floor. A small hole leaves some of the bbox under chrome.
   * Omit to leave the fit uncapped downward.
   */
  minZoom?: number;
  /** Antimeridian fly-to center. Omit to use the bbox centroid. */
  center?: CameraCenter;
};

function toLngLatTuple(value: LngLatLike): [number, number] {
  if (Array.isArray(value)) {
    return [Number(value[0]), Number(value[1])];
  }

  if ('lng' in value) {
    return [value.lng, value.lat];
  }

  return [value.lon, value.lat];
}

/** Policy input. Flattens a MapLibre bounds object; number tuples pass through. */
function toBoundingBoxLike(bounds: LngLatBoundsLike): BoundingBoxLike {
  if (Array.isArray(bounds)) {
    if (bounds.length === 4 && bounds.every((value) => typeof value === 'number')) {
      return bounds as [number, number, number, number];
    }

    const [southwest, northeast] = bounds as [LngLatLike, LngLatLike];
    return [toLngLatTuple(southwest), toLngLatTuple(northeast)];
  }

  return [
    [bounds.getWest(), bounds.getSouth()],
    [bounds.getEast(), bounds.getNorth()],
  ];
}

/** Stable value key for opening bounds. Array identity is not geography. */
export function openingBoundsKey(bounds: LngLatBoundsLike): string {
  return JSON.stringify(toBoundingBoxLike(bounds));
}

/**
 * True when live opening bounds moved from one geography to another.
 * First mount and dropping bounds are not a geography change.
 */
export function openingBoundsChanged(previousKey: string | null, nextKey: string | null): boolean {
  return previousKey !== null && nextKey !== null && previousKey !== nextKey;
}

function readOpeningMap(mapRef: BaseMapRef): OpeningBoundsMap | null {
  const map = mapRef.current?.getMap();
  if (!map) {
    return null;
  }

  return map as unknown as OpeningBoundsMap;
}

/**
 * Fits `bounds` once into the map's persistent padding, then leaves zoom alone.
 *
 * The constructor `initialBounds` fit ignores chrome. This hook hides the canvas
 * until a live hole measure exists, applies that padding, and runs
 * `resolveBoundsCameraCommand` through `executeCameraCommand` with
 * `framing: "map-surface"` and duration 0. A zero measure means the hole is the
 * full map: the constructor camera is revealed and no command is sent.
 * Later padding changes do not refit. A new `bounds` value fits again.
 * Omitting `bounds` drops the fitted latch so a later opening fit can run.
 */
export function useOpeningBoundsFit({
  mapRef,
  bounds,
  measuredPadding,
  ready,
  active = true,
  maxZoom,
  minZoom,
  center,
}: UseOpeningBoundsFitOptions): {
  hiddenClassName: string | undefined;
  /** True when there is no opening fit to run, or the current bounds have settled. */
  settled: boolean;
} {
  const boundsKey = bounds === undefined ? null : openingBoundsKey(bounds);
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const [fitAttempt, setFitAttempt] = useState(0);
  const [trackedActive, setTrackedActive] = useState(active);

  // Drop the latch when the map unmounts (scroll). The next overlay mount fits again.
  if (trackedActive !== active) {
    setTrackedActive(active);
    if (!active) {
      setRevealedKey(null);
    }
  }

  // Restore can omit bounds after a fit. Drop the latch so those bounds can
  // fit again if they return on the same hook.
  if (boundsKey === null && revealedKey !== null) {
    setRevealedKey(null);
  }

  // Full-map hole: accept the constructor camera here so the effect sends no command.
  const holeIsFullMap =
    active && ready && boundsKey !== null && !isNonZeroMapPadding(measuredPadding);

  if (holeIsFullMap && revealedKey !== boundsKey) {
    setRevealedKey(boundsKey);
  }

  useEffect(() => {
    if (!active || boundsKey === null || bounds === undefined) {
      return;
    }

    if (revealedKey === boundsKey || !ready) {
      return;
    }

    if (!isNonZeroMapPadding(measuredPadding)) {
      return;
    }

    const map = readOpeningMap(mapRef);

    if (!map) {
      return;
    }

    let cancelled = false;
    let waitingOn: 'moveend' | 'idle' | null = null;

    // Fit must see the live inset. The React padding prop can still be the seed.
    map.setPadding(measuredPadding);

    if (!hasViableMapFitArea(map)) {
      const retry = () => {
        if (!cancelled) {
          setFitAttempt((attempt) => attempt + 1);
        }
      };
      map.on('resize', retry);

      return () => {
        cancelled = true;
        map.off('resize', retry);
      };
    }

    const command = resolveBoundsCameraCommand({
      bounds: toBoundingBoxLike(bounds),
      center,
      maxZoom: maxZoom ?? Number.POSITIVE_INFINITY,
      minZoom,
      motion: OPENING_FIT_MOTION,
    });
    // An omitted cap must not clamp the fit. Infinity is only a stand-in so the
    // antimeridian path can still resolve zoom 4.
    const openingCommand =
      command.type === 'fit-bounds' && !Number.isFinite(command.maxZoom)
        ? {
            type: 'fit-bounds' as const,
            bounds: command.bounds,
            motion: command.motion,
            ...(command.minZoom !== undefined ? { minZoom: command.minZoom } : {}),
          }
        : command;

    executeCameraCommand({
      map,
      command: openingCommand,
      framing: 'map-surface',
    });

    const reveal = () => {
      waitingOn = null;
      requestAnimationFrame(() => {
        if (!cancelled) {
          setRevealedKey(boundsKey);
        }
      });
    };

    if (map.isMoving()) {
      waitingOn = 'moveend';
      map.once('moveend', reveal);
    } else {
      waitingOn = 'idle';
      map.once('idle', reveal);
      map.triggerRepaint();
    }

    return () => {
      cancelled = true;

      if (waitingOn === 'moveend') {
        map.off('moveend', reveal);
      } else if (waitingOn === 'idle') {
        map.off('idle', reveal);
      }
    };
  }, [
    active,
    bounds,
    boundsKey,
    center,
    fitAttempt,
    mapRef,
    maxZoom,
    minZoom,
    measuredPadding,
    ready,
    revealedKey,
  ]);

  const hidden = boundsKey !== null && (revealedKey !== boundsKey || !active);
  const settled = boundsKey === null || revealedKey === boundsKey;

  return {
    hiddenClassName: hidden ? OPENING_BOUNDS_HIDDEN_CLASS_NAME : undefined,
    settled,
  };
}
