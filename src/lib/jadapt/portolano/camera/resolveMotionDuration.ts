import type { CameraMotion } from '@/lib/portolano/camera/cameraCommandTypes';
import type { LiveMapInstance } from '@/lib/portolano/camera/liveMapInstance';

/** Distance-speed duration model: ms per km of travel, before speed scaling. */
const DISTANCE_MS_PER_KM = 1.2;
/** Distance-speed duration model: ms per zoom level delta. */
const ZOOM_MS_PER_LEVEL = 140;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function haversineDistanceKm(from: [number, number], to: [number, number]): number {
  const earthRadiusKm = 6371;
  const dLat = toRadians(to[1] - from[1]);
  const dLng = toRadians(to[0] - from[0]);
  const fromLat = toRadians(from[1]);
  const toLat = toRadians(to[1]);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(fromLat) * Math.cos(toLat) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

/**
 * Resolves animation duration for a camera command.
 *
 * - `fixed-duration` — returns `durationMs` unchanged.
 * - `distance-speed` — haversine + |Δzoom| heuristic scaled by `speed` and
 *   `zoomInfluence`, then clamped (defaults 450–2800 ms). Not constant ground
 *   speed. Omit `targetCenter` / `targetZoom` to drop that term.
 */
export function resolveMotionDuration({
  map,
  motion,
  targetCenter,
  targetZoom,
}: {
  map: LiveMapInstance;
  motion: CameraMotion;
  /** Target `[lng, lat]` for the distance term. */
  targetCenter?: [number, number];
  /** Target zoom for the zoom-delta term. */
  targetZoom?: number;
}) {
  if (motion.kind === 'fixed-duration') {
    return motion.durationMs;
  }

  const speed = Math.max(0.1, motion.speed);
  const minDurationMs = motion.minDurationMs ?? 450;
  const maxDurationMs = motion.maxDurationMs ?? 2800;
  const zoomInfluence = motion.zoomInfluence ?? 1;

  const currentCenter = map.getCenter();
  const currentZoom = map.getZoom();

  const distanceKm = targetCenter
    ? haversineDistanceKm(
        [currentCenter.lng, currentCenter.lat],
        [targetCenter[0], targetCenter[1]],
      )
    : 0;
  const distanceDurationMs = (distanceKm * DISTANCE_MS_PER_KM) / speed;

  const zoomDelta =
    typeof targetZoom === 'number' && Number.isFinite(targetZoom)
      ? Math.abs(targetZoom - currentZoom)
      : 0;
  const zoomDurationMs = zoomDelta * ZOOM_MS_PER_LEVEL * zoomInfluence;

  return clamp(distanceDurationMs + zoomDurationMs, minDurationMs, maxDurationMs);
}
