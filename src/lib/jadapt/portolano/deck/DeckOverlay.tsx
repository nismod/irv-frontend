import type { Layer, PickingInfo } from '@deck.gl/core';
import { MapLibreOverlay } from '@deck.gl/maplibre';
import { useEffect, type RefObject } from 'react';
import { useControl } from 'react-map-gl/maplibre';

import {
  deckViewStateFromMapCamera,
  type DeckMapViewState,
} from '@/lib/portolano/deck/deckViewStateFromMapCamera';
import { releaseStaleInterleavedDevice } from '@/lib/portolano/deck/releaseStaleInterleavedDevice';

/** Host pick radius for thin vectors (points/lines). Polygons are exact-pixel; keep this for MVT circles. */
export const DEFAULT_DECK_PICKING_RADIUS = 8;

type DeckLayerFilter = (context: { layer: Layer; renderPass: string }) => boolean;

/** Matches deck.gl `getCursor` state (not exported as a public type alias). */
export type DeckCursorState = {
  isHovering: boolean;
  isDragging: boolean;
  /**
   * Exclusive clickable feature under the pointer.
   * `DeckLayers` sets this when collecting overlay hits.
   */
  isHoveringExclusive?: boolean;
};

export type DeckOverlayPickProps = {
  getCursor?: (state: DeckCursorState) => string;
  onHover?: (info: PickingInfo) => void;
  onClick?: (info: PickingInfo) => void;
  /** Pixel radius for host-level picks. Default `8`. */
  pickingRadius?: number;
  /** Deck picking/render filter. Omit to leave Deck's default. */
  layerFilter?: DeckLayerFilter;
};

type DeckOverlayProps = {
  layers: Layer[];
  /** Ref to the live MapLibreOverlay instance. */
  overlayRef?: RefObject<MapLibreOverlay | null>;
} & DeckOverlayPickProps;

type OverlaySetProps = {
  interleaved: true;
  layers: Layer[];
  pickingRadius: number;
  getCursor?: (state: DeckCursorState) => string;
  onHover?: (info: PickingInfo) => void;
  onClick?: (info: PickingInfo) => void;
  layerFilter?: DeckLayerFilter;
};

/**
 * Build MapLibreOverlay props without writing `undefined` over Deck defaults.
 *
 * Deck unconditionally calls `props.getCursor(cursorState)` in `_updateCursor`.
 * `Object.assign` of `getCursor: undefined` replaces Deck's default grab cursor
 * fn and throws — which aborts interleaved redraw (layers vanish). Omit the key
 * instead. Same for optional hover/click handlers and `layerFilter`.
 */
export function buildDeckOverlayProps({
  layers,
  getCursor,
  onHover,
  onClick,
  pickingRadius,
  layerFilter,
}: {
  layers: Layer[];
  getCursor?: DeckOverlayPickProps['getCursor'];
  onHover?: DeckOverlayPickProps['onHover'];
  onClick?: DeckOverlayPickProps['onClick'];
  pickingRadius: number;
  layerFilter?: DeckOverlayPickProps['layerFilter'];
}): OverlaySetProps {
  return {
    interleaved: true,
    layers,
    pickingRadius,
    ...(getCursor !== undefined ? { getCursor } : {}),
    ...(onHover !== undefined ? { onHover } : {}),
    ...(onClick !== undefined ? { onClick } : {}),
    ...(layerFilter !== undefined ? { layerFilter } : {}),
  };
}

type InterleavedMap = {
  getCenter: () => { lng: number; lat: number };
  getZoom: () => number;
  getBearing: () => number;
  getPitch: () => number;
  getPadding: () => DeckMapViewState['padding'];
  getRenderWorldCopies: () => boolean;
  on: (type: 'moveend', listener: () => void) => void;
  off: (type: 'moveend', listener: () => void) => void;
};

type InterleavedDeck = {
  setProps: (props: { viewState: DeckMapViewState }) => void;
};

/** `_map` and `_deck` are private on MapLibreOverlay. Read them through this cast. */
function interleavedInternals(overlay: MapLibreOverlay): {
  _map?: InterleavedMap;
  _deck?: InterleavedDeck;
} {
  return overlay as unknown as {
    _map?: InterleavedMap;
    _deck?: InterleavedDeck;
  };
}

/**
 * Interleaved picking uses deck's own viewState, which @deck.gl/maplibre only
 * copies on map `move`. Opening fit and the first layer mount can finish
 * without a later move, so clicks stay wrong until the user zooms.
 */
function syncInterleavedPickCamera(overlay: MapLibreOverlay) {
  const { _map: map, _deck: deck } = interleavedInternals(overlay);
  if (!map || !deck) {
    return;
  }
  const { lng, lat } = map.getCenter();
  deck.setProps({
    viewState: deckViewStateFromMapCamera({
      lng,
      lat,
      zoom: map.getZoom(),
      bearing: map.getBearing(),
      pitch: map.getPitch(),
      padding: map.getPadding(),
      repeat: map.getRenderWorldCopies(),
    }),
  });
}

function createInterleavedOverlay(props: OverlaySetProps): MapLibreOverlay {
  const overlay = new MapLibreOverlay({
    ...props,
    // luma attach() reuses a Device when this is set; onAdd still constructs Deck.
    deviceProps: { _reuseDevices: true },
  });
  const onAdd = overlay.onAdd.bind(overlay);
  const onRemove = overlay.onRemove.bind(overlay);
  let detachCamera: (() => void) | null = null;
  overlay.onAdd = (map) => {
    releaseStaleInterleavedDevice(map);
    const control = onAdd(map);
    // useControl calls onAdd after DeckOverlay's effects, so listen here.
    const listened = map as InterleavedMap;
    const sync = () => syncInterleavedPickCamera(overlay);
    sync();
    listened.on('moveend', sync);
    detachCamera = () => listened.off('moveend', sync);
    return control;
  };
  overlay.onRemove = () => {
    detachCamera?.();
    detachCamera = null;
    onRemove();
  };
  return overlay;
}

/**
 * Interleaved deck.gl overlay on a MapLibre map.
 * Must render as a child of `BaseMap` (inside react-map-gl `Map`) so
 * `useControl` can attach to the map instance.
 *
 * Always interleaved. Pass `beforeId` on `DeckLayers` (from
 * `resolveBundledStyle`) so deck sits under MapLibre labels.
 *
 * One overlay per map. `onAdd` always builds a Deck on the map's WebGL
 * context; a leftover luma Device from a React remount throws
 * "WebGL context already attached". We release that before attaching.
 */
export function DeckOverlay({
  layers,
  overlayRef,
  getCursor,
  onHover,
  onClick,
  pickingRadius = DEFAULT_DECK_PICKING_RADIUS,
  layerFilter,
}: DeckOverlayProps) {
  const overlay = useControl<MapLibreOverlay>(() =>
    createInterleavedOverlay(
      buildDeckOverlayProps({
        layers,
        getCursor,
        onHover,
        onClick,
        pickingRadius,
        layerFilter,
      }),
    ),
  );

  useEffect(() => {
    if (!overlayRef) {
      return;
    }
    overlayRef.current = overlay;
    return () => {
      if (overlayRef.current === overlay) {
        overlayRef.current = null;
      }
    };
  }, [overlay, overlayRef]);

  useEffect(() => {
    // Depend on fields — avoid setProps loops from fresh object literals.
    overlay.setProps(
      buildDeckOverlayProps({
        layers,
        getCursor,
        onHover,
        onClick,
        pickingRadius,
        layerFilter,
      }),
    );
    syncInterleavedPickCamera(overlay);
  }, [getCursor, layerFilter, layers, onClick, onHover, overlay, pickingRadius]);

  return null;
}
