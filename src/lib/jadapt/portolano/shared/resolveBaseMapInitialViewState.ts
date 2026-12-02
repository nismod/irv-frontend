import type { ComponentProps } from 'react';
import type { LngLatBoundsLike, Map, PaddingOptions, ViewState } from 'react-map-gl/maplibre';

type MapInitialViewState = NonNullable<ComponentProps<typeof Map>['initialViewState']>;

/** Default world framing when neither bounds nor view state is provided. */
export const DEFAULT_BASE_MAP_VIEW_STATE = {
  longitude: 0,
  latitude: 20,
  zoom: 1.4,
} as const satisfies Partial<ViewState>;

/** First camera. Pass bounds or a view state, not both. */
export type ResolveBaseMapInitialViewStateInput =
  | {
      /** Fit the camera to these bounds on first load. */
      initialBounds: LngLatBoundsLike;
      /** Inset when fitting `initialBounds`. A number applies to every edge. */
      initialBoundsPadding?: number | PaddingOptions;
      /** Zoom cap when fitting `initialBounds`. */
      initialBoundsMaxZoom?: number;
      initialViewState?: never;
    }
  | {
      /** Camera on first load when bounds are not passed. */
      initialViewState?: Partial<ViewState>;
      initialBounds?: never;
      initialBoundsPadding?: never;
      initialBoundsMaxZoom?: never;
    };

function expandBoundsPadding(
  padding: number | PaddingOptions | undefined,
): PaddingOptions | undefined {
  if (padding === undefined) {
    return undefined;
  }

  if (typeof padding === 'number') {
    return {
      top: padding,
      right: padding,
      bottom: padding,
      left: padding,
    };
  }

  return padding;
}

/**
 * Builds react-map-gl `initialViewState` from either fit-bounds init or a
 * partial camera. One-time only — after mount, use `executeCameraCommand`.
 */
export function resolveBaseMapInitialViewState(
  input: ResolveBaseMapInitialViewStateInput,
): MapInitialViewState {
  if ('initialBounds' in input && input.initialBounds !== undefined) {
    const { initialBounds, initialBoundsPadding, initialBoundsMaxZoom } = input;

    return {
      bounds: initialBounds,
      padding: expandBoundsPadding(initialBoundsPadding),
      fitBoundsOptions:
        initialBoundsMaxZoom === undefined ? undefined : { maxZoom: initialBoundsMaxZoom },
    };
  }

  return {
    ...DEFAULT_BASE_MAP_VIEW_STATE,
    ...input.initialViewState,
  };
}
