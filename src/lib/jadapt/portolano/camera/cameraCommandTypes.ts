/** Geographic center used by fly-to and ease/jump targets. */
export type CameraCenter = {
  longitude: number;
  latitude: number;
};

/**
 * Partial MapLibre padding on camera commands (missing sides treated as 0 when
 * expanded). Persistent measured insets use full `MapPadding` in `viewport/`;
 * bridge with `toCameraPaddingObject`.
 */
export type CameraPadding = {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
};

/** Partial camera pose for ease-to / jump-to. */
export type CameraViewTarget = {
  longitude?: number;
  latitude?: number;
  zoom?: number;
  bearing?: number;
  pitch?: number;
  padding?: number | CameraPadding;
};

/** Southwest / northeast corners as `[lng, lat]` pairs. */
export type CameraBounds = [[number, number], [number, number]];

/**
 * Transition uses one shared duration for the whole move.
 * Prefer for predictable demos and short UI-driven nudges.
 */
export type FixedDurationMotion = {
  kind: 'fixed-duration';
  /** Animation length in milliseconds. */
  durationMs: number;
};

/**
 * Transition duration scales with great-circle distance and zoom delta, then
 * clamps to `[minDurationMs, maxDurationMs]`. Not constant ground speed — a
 * distance/zoom heuristic scaled by `speed`.
 *
 * Internally: `(distanceKm * msPerKm) / speed + |Δzoom| * msPerLevel * zoomInfluence`.
 */
export type DistanceSpeedMotion = {
  kind: 'distance-speed';
  /**
   * Travel speed scalar (must be greater than 0). Higher = shorter duration for
   * the same distance. Values around `1` are a typical default.
   */
  speed: number;
  /** Lower clamp for computed duration. Default `450`. */
  minDurationMs?: number;
  /** Upper clamp for computed duration. Default `2800`. */
  maxDurationMs?: number;
  /**
   * Multiplier on the zoom-delta term (`0` ignores zoom; default `1`). Typical
   * range `0`–`2`. On long flights the max-duration clamp often masks this.
   */
  zoomInfluence?: number;
};

/**
 * How animated commands (`fly-to-point`, `fit-bounds`, `ease-to`) pick duration.
 * `jump-to` ignores motion — it applies instantly.
 */
export type CameraMotion = FixedDurationMotion | DistanceSpeedMotion;

/**
 * Where a command’s geographic target should land on screen.
 *
 * - `map-surface` — full map (respects persistent `BaseMap` padding if set).
 * - `visible-viewport` — bake caller `viewportPadding` into center/zoom; leave
 *   map padding at zero (no double padding with persistent inset).
 */
export type CameraFraming = 'map-surface' | 'visible-viewport';

/** Fly the camera to a point (MapLibre `flyTo`). */
export type FlyToPointCommand = {
  type: 'fly-to-point';
  point: CameraCenter;
  zoom?: number;
  motion: CameraMotion;
  /** Passed through to MapLibre as `essential`. Default `true`. */
  essential?: boolean;
};

/** Fit the camera to bounds (MapLibre `fitBounds`). */
export type FitBoundsCommand = {
  type: 'fit-bounds';
  bounds: CameraBounds;
  /** Per-call fit padding; omit to use the map's persistent padding only. */
  padding?: number | CameraPadding;
  /** Do not zoom in past this. */
  maxZoom?: number;
  /**
   * Do not zoom out below this. A small hole leaves some of the bbox under chrome.
   * When `minZoom` is above `maxZoom`, `maxZoom` wins.
   */
  minZoom?: number;
  motion: CameraMotion;
};

/** Animate toward a partial pose (MapLibre `easeTo`). */
export type EaseToCommand = {
  type: 'ease-to';
  target: CameraViewTarget;
  motion: CameraMotion;
};

/** Instant pose change (MapLibre `jumpTo`) — no motion / duration. */
export type JumpToCommand = {
  type: 'jump-to';
  target: CameraViewTarget;
};

/**
 * Typed camera verbs. Framing (`map-surface` | `visible-viewport`) is passed to
 * `executeCameraCommand`, not encoded on each command.
 */
export type CameraCommand = FlyToPointCommand | FitBoundsCommand | EaseToCommand | JumpToCommand;
