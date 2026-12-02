import type { Layer, PickingInfo } from '@deck.gl/core';
import type { MapLibreOverlay } from '@deck.gl/maplibre';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { applyDeckBeforeId } from '@/lib/portolano/deck/applyDeckBeforeId';
import { mergeDeckLayerSlots, type DeckLayerSlot } from '@/lib/portolano/deck/deckLayerSlots';
import {
  DeckOverlay,
  type DeckCursorState,
  type DeckOverlayPickProps,
} from '@/lib/portolano/deck/DeckOverlay';
import {
  hoverParticipationFromSlots,
  type DeckHoverParticipation,
} from '@/lib/portolano/deck/hoverParticipationFromSlots';
import { pickDeckClickHit } from '@/lib/portolano/deck/pickDeckClickHit';
import { pickDeckHoverHits, type PointerPixels } from '@/lib/portolano/deck/pickDeckHoverHits';
import {
  EMPTY_DECK_HOVER_HITS,
  hasDeckHoverHit,
  type DeckHoverHits,
} from '@/lib/portolano/interaction/collectDeckHoverHits';
import type { FeatureClickHit } from '@/lib/portolano/interaction/featurePickTypes';
import { includesLayerInDeckHoverPick } from '@/lib/portolano/interaction/includesLayerInDeckHoverPick';

type DeckLayersContextValue = {
  register: (id: string, slot: DeckLayerSlot) => void;
  unregister: (id: string) => void;
  registerHover: (id: string, participation: DeckHoverParticipation) => void;
  unregisterHover: (id: string) => void;
};

const DeckLayersContext = createContext<DeckLayersContextValue | null>(null);

function slotsEqual(a: DeckLayerSlot, b: DeckLayerSlot): boolean {
  if (a.order !== b.order || a.stackIndex !== b.stackIndex || a.layers.length !== b.layers.length) {
    return false;
  }
  return a.layers.every((layer, index) => layer === b.layers[index]);
}

function hoverParticipationEqual(
  left: DeckHoverParticipation,
  right: DeckHoverParticipation,
): boolean {
  if ('exclusive' in left && 'exclusive' in right) {
    return left.exclusive === right.exclusive;
  }
  return 'additive' in left && 'additive' in right;
}

export type DeckHoverHitsHandler = (hits: DeckHoverHits, pointer: PointerPixels | null) => void;

export type DeckClickHitHandler = (hit: FeatureClickHit | null) => void;

export type DeckLayersProps = {
  children: ReactNode;
  /**
   * MapLibre style layer id to insert deck before (interleaved under labels).
   * From `resolveBundledStyle(...).deckBeforeId`. Omit when labels are hidden.
   */
  beforeId?: string;
  /**
   * Overlay-level hover hits. When set, `DeckLayers` picks and collects;
   * do not also pass `onHover`. Omit for per-layer `onHover`.
   * No tooltip chrome.
   */
  onHoverHits?: DeckHoverHitsHandler;
  /**
   * Overlay-level exclusive click pin. When set, `DeckLayers` picks;
   * do not also pass `onClick`. Omit for per-layer `onClick`.
   * Raster-only and empty clicks emit `null`.
   */
  onClickHits?: DeckClickHitHandler;
} & DeckOverlayPickProps;

/**
 * Merges child `useDeckLayerSlot` registrations into one interleaved
 * `DeckOverlay`. Mount as a child of `BaseMap` (inside the MapLibre map).
 * One overlay per map — do not nest another `DeckLayers` on the same canvas.
 * Optional `beforeId` clones every registered layer for stacking under labels.
 * `onHoverHits` emits collected overlay hits. `onClickHits` emits the first
 * exclusive pin, or `null` on miss. Per-layer `onClick` stays on the slot
 * when `onClickHits` is omitted. When both `onHoverHits` and `getCursor` are
 * set, `isHovering` follows those hits — not deck's tile-quad pick
 * (transparent raster pixels). `isHoveringExclusive` is true only for an
 * exclusive feature pick. Does not own tooltip or selection chrome.
 */
export function DeckLayers({
  children,
  beforeId,
  getCursor,
  onHover,
  onClick,
  pickingRadius,
  layerFilter,
  onHoverHits,
  onClickHits,
}: DeckLayersProps) {
  const overlayRef = useRef<MapLibreOverlay | null>(null);
  const hoverHitsRef = useRef(EMPTY_DECK_HOVER_HITS);
  const [slots, setSlots] = useState<Map<string, DeckLayerSlot>>(() => new Map());
  const [hoverSlots, setHoverSlots] = useState<Map<string, DeckHoverParticipation>>(
    () => new Map(),
  );

  const register = useCallback((id: string, slot: DeckLayerSlot) => {
    setSlots((current) => {
      const existing = current.get(id);
      if (existing && slotsEqual(existing, slot)) {
        return current;
      }
      const next = new Map(current);
      next.set(id, slot);
      return next;
    });
  }, []);

  const unregister = useCallback((id: string) => {
    setSlots((current) => {
      if (!current.has(id)) {
        return current;
      }
      const next = new Map(current);
      next.delete(id);
      return next;
    });
  }, []);

  const registerHover = useCallback((id: string, participation: DeckHoverParticipation) => {
    setHoverSlots((current) => {
      const existing = current.get(id);
      if (existing && hoverParticipationEqual(existing, participation)) {
        return current;
      }
      const next = new Map(current);
      next.set(id, participation);
      return next;
    });
  }, []);

  const unregisterHover = useCallback((id: string) => {
    setHoverSlots((current) => {
      if (!current.has(id)) {
        return current;
      }
      const next = new Map(current);
      next.delete(id);
      return next;
    });
  }, []);

  const contextValue = useMemo(
    () => ({ register, unregister, registerHover, unregisterHover }),
    [register, registerHover, unregister, unregisterHover],
  );

  const layers = useMemo(
    () => applyDeckBeforeId(mergeDeckLayerSlots(slots), beforeId),
    [beforeId, slots],
  );

  const hoverOptions = useMemo(() => hoverParticipationFromSlots(hoverSlots), [hoverSlots]);

  const handleHoverHits = useCallback(
    (info: PickingInfo) => {
      const { hits, pointer } = pickDeckHoverHits(
        overlayRef.current,
        info,
        hoverOptions,
        pickingRadius,
      );
      hoverHitsRef.current = hits;
      onHoverHits?.(hits, pointer);
    },
    [hoverOptions, onHoverHits, pickingRadius],
  );

  const handleClickHits = useCallback(
    (info: PickingInfo) => {
      onClickHits?.(pickDeckClickHit(overlayRef.current, info, hoverOptions, pickingRadius));
    },
    [hoverOptions, onClickHits, pickingRadius],
  );

  const resolvedGetCursor = useMemo(() => {
    if (!getCursor || !onHoverHits) {
      return getCursor;
    }
    return (state: DeckCursorState) =>
      getCursor({
        ...state,
        isHovering: hasDeckHoverHit(hoverHitsRef.current),
        isHoveringExclusive: hoverHitsRef.current.exclusivePick != null,
      });
  }, [getCursor, onHoverHits]);

  const hoverLayerFilter = useCallback(
    ({ layer, renderPass }: { layer: Layer; renderPass: string }) => {
      if (renderPass !== 'picking:hover') {
        return true;
      }
      return includesLayerInDeckHoverPick(layer.id, hoverOptions);
    },
    [hoverOptions],
  );

  return (
    <DeckLayersContext.Provider value={contextValue}>
      {children}
      <DeckOverlay
        layers={layers}
        overlayRef={overlayRef}
        getCursor={resolvedGetCursor}
        onHover={onHoverHits ? handleHoverHits : onHover}
        onClick={onClickHits ? handleClickHits : onClick}
        pickingRadius={pickingRadius}
        layerFilter={onHoverHits ? hoverLayerFilter : layerFilter}
      />
    </DeckLayersContext.Provider>
  );
}

export type DeckLayerSlotOptions = {
  /** Lower values render under higher values. Default `0`. */
  order?: number;
  /**
   * Paint order within `order`. Higher values paint later. Default `0`.
   * Use this for strokes that must stay above a fill that rebuilds.
   */
  stackIndex?: number;
};

/**
 * Registers deck.gl layers into the nearest `DeckLayers` provider.
 * Removes the slot on unmount, and again when `layers` changes, so
 * insertion order is not a stable paint order — set `stackIndex` for that.
 * Callers own layer construction and visibility.
 */
export function useDeckLayerSlot(
  id: string,
  layers: Layer[],
  options?: DeckLayerSlotOptions,
): void {
  const context = useContext(DeckLayersContext);
  const order = options?.order ?? 0;
  const stackIndex = options?.stackIndex ?? 0;

  useEffect(() => {
    if (context === null) {
      throw new Error(
        'useDeckLayerSlot must be used inside a DeckLayers provider (under BaseMap).',
      );
    }
    context.register(id, { layers, order, stackIndex });
    return () => context.unregister(id);
  }, [context, id, layers, order, stackIndex]);
}

/**
 * Registers exclusive or additive hover participation on the nearest
 * `DeckLayers`. Pass `null` to unregister (hidden layer).
 */
export function useDeckHoverSlot(id: string, participation: DeckHoverParticipation | null): void {
  const context = useContext(DeckLayersContext);

  useEffect(() => {
    if (context === null) {
      throw new Error(
        'useDeckHoverSlot must be used inside a DeckLayers provider (under BaseMap).',
      );
    }
    if (participation) {
      context.registerHover(id, participation);
    }
    return () => {
      context.unregisterHover(id);
    };
  }, [context, id, participation]);
}
