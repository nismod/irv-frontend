import type { StyleSpecification } from 'maplibre-gl';
import type { ComponentProps, ReactNode } from 'react';
import Map from 'react-map-gl/maplibre';

import 'maplibre-gl/dist/maplibre-gl.css';

import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import {
  resolveBaseMapInitialViewState,
  type ResolveBaseMapInitialViewStateInput,
} from '@/lib/portolano/shared/resolveBaseMapInitialViewState';
import { useIsHydrated } from '@/lib/portolano/shared/useIsHydrated';

export type BaseMapProps = {
  /**
   * MapLibre style. Keep the reference stable unless the style actually
   * changed — a new object reloads the style on the live canvas.
   */
  mapStyle: string | StyleSpecification;
  mapRef?: BaseMapRef;
  /** Persistent MapLibre padding — caller-owned; portolano does not measure chrome. */
  padding?: ComponentProps<typeof Map>['padding'];
  minZoom?: number;
  maxZoom?: number;
  /**
   * Enable ctrl/⌘-drag and right-drag to change bearing (and pitch when
   * `pitchWithRotate` is true). Default `false`.
   */
  dragRotate?: boolean;
  /**
   * Enable two-finger vertical drag to pitch on touch screens.
   * Not used by ctrl-drag on a trackpad/mouse — that is `pitchWithRotate`.
   * Default `false`.
   */
  touchPitch?: boolean;
  /**
   * When `dragRotate` is on, also allow pitch (tilt) on the same ctrl/right-drag
   * gesture. Constructor-only in MapLibre — changing this remounts the map.
   * Default `false`.
   */
  pitchWithRotate?: boolean;
  /**
   * Zoom one step on double-click / double-tap. Default `true` (MapLibre).
   * Turn off when double-click would fight feature pick or accidental zoom.
   */
  doubleClickZoom?: boolean;
  onLoad?: ComponentProps<typeof Map>['onLoad'];
  /** Rendered inside the MapLibre map (e.g. `DeckLayers`, map controls). */
  children?: ReactNode;
  /** Absolute HTML layer over the map; pointer-events none — re-enable on interactive chrome. */
  overlay?: ReactNode;
} & ResolveBaseMapInitialViewStateInput;

/**
 * MapLibre render surface with one-time camera initialization.
 * Parent must size the host (`h-full` fills it). After mount, move the camera
 * with `executeCameraCommand` (or MapLibre APIs) — this component does not
 * watch selection / focus props.
 */
export function BaseMap({
  mapStyle,
  initialViewState,
  initialBounds,
  initialBoundsPadding,
  initialBoundsMaxZoom,
  mapRef,
  padding,
  minZoom,
  maxZoom,
  dragRotate = false,
  touchPitch = false,
  pitchWithRotate = false,
  doubleClickZoom = true,
  onLoad,
  children,
  overlay,
}: BaseMapProps) {
  const isHydrated = useIsHydrated();

  const resolvedInitialViewState = resolveBaseMapInitialViewState(
    initialBounds !== undefined
      ? { initialBounds, initialBoundsPadding, initialBoundsMaxZoom }
      : { initialViewState },
  );

  return (
    <section aria-label="Map view" className="relative h-full min-h-0 w-full overflow-hidden">
      {!isHydrated ? (
        <div className="h-full w-full" aria-hidden="true" />
      ) : (
        <Map
          // pitchWithRotate is constructor-only in MapLibre; remount when it changes.
          key={pitchWithRotate ? 'pitch-with-rotate' : 'bearing-only-rotate'}
          ref={mapRef}
          initialViewState={resolvedInitialViewState}
          mapStyle={mapStyle}
          styleDiffing
          padding={padding}
          {...(minZoom !== undefined ? { minZoom } : {})}
          {...(maxZoom !== undefined ? { maxZoom } : {})}
          attributionControl={false}
          dragRotate={dragRotate}
          touchPitch={touchPitch}
          pitchWithRotate={pitchWithRotate}
          doubleClickZoom={doubleClickZoom}
          onLoad={onLoad}
          style={{ width: '100%', height: '100%' }}
        >
          {children}
        </Map>
      )}
      {overlay ? <div className="pointer-events-none absolute inset-0">{overlay}</div> : null}
    </section>
  );
}
