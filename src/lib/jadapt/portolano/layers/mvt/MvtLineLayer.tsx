import type { Color } from '@deck.gl/core';
import type { Feature } from 'geojson';
import { useMemo } from 'react';

import { useDeckHoverSlot, useDeckLayerSlot } from '@/lib/portolano/deck/DeckLayers';
import { EMPTY_DECK_LAYERS } from '@/lib/portolano/deck/stableDeckLayers';
import { useStableDeckLayers } from '@/lib/portolano/deck/useStableDeckLayers';
import { createFeatureIdResolver } from '@/lib/portolano/interaction/createFeatureIdResolver';
import {
  createMvtLineLayer,
  MVT_LINE_COLOR,
  type CreateMvtLineLayerProps,
} from '@/lib/portolano/layers/mvt/createMvtLineLayer';
import { readMvtFeatureId } from '@/lib/portolano/layers/mvt/mvtFeatureId';
import { renderMvtTileWithEmphasis } from '@/lib/portolano/layers/mvt/mvtFeatureOverlay';
import { mvtLineWidthProps } from '@/lib/portolano/layers/mvt/mvtLineWidth';

export type MvtLineLayerProps = CreateMvtLineLayerProps & {
  /** When false, clears the slot and exclusive hover. Default `true`. */
  visible?: boolean;
  /** Slot order among sibling deck registrations. Default `0`. */
  order?: number;
  /** Controlled hover overlay — cleared when the pointer leaves. */
  highlightFeatureId?: string | null;
  /** Controlled selection overlay — persists until the parent clears it. */
  selectionFeatureId?: string | null;
  /**
   * Halo RGBA for hover/selection overlays. Pass when either id may be set;
   * overlays are omitted when this is undefined.
   */
  emphasisHaloColor?: Color;
};

/**
 * MVT lines on `DeckLayers`.
 *
 * Registers as an exclusive hover participant when visible and pickable —
 * first exclusive hit wins. Pass `highlightFeatureId` for ephemeral hover and
 * `selectionFeatureId` for a pin that survives mouseleave. Emphasis is a
 * filtered halo overlay (bring-to-front), not an in-place stroke change.
 * Matching both ids draws selection only. Callers own `data` and
 * `emphasisHaloColor` — this module has no dataset catalogue.
 *
 * Mount under `BaseMap` → `DeckLayers`. Pass `beforeId` on `DeckLayers` from
 * `resolveBundledStyle`.
 */
export function MvtLineLayer({
  id,
  data,
  lineColor = MVT_LINE_COLOR,
  visible = true,
  pickable = true,
  order = 0,
  idProperty = 'id',
  widthMeters,
  widthMinPixels,
  widthMaxPixels,
  highlightFeatureId = null,
  selectionFeatureId = null,
  emphasisHaloColor,
}: MvtLineLayerProps): null {
  const width = mvtLineWidthProps({
    widthMeters,
    widthMinPixels,
    widthMaxPixels,
  });

  const revision = !visible
    ? ''
    : [
        id,
        data,
        lineColor.join(','),
        pickable ? '1' : '0',
        idProperty,
        width.getLineWidth,
        width.lineWidthMinPixels,
        width.lineWidthMaxPixels,
      ].join('|');

  const layers = useStableDeckLayers(revision, () => {
    if (!visible) {
      return EMPTY_DECK_LAYERS;
    }

    return [
      createMvtLineLayer({
        id,
        data,
        lineColor,
        pickable,
        idProperty,
        widthMeters: width.getLineWidth,
        widthMinPixels: width.lineWidthMinPixels,
        widthMaxPixels: width.lineWidthMaxPixels,
      }),
    ];
  });

  // Hover/selection overlays via clone() — not the revision key — so the
  // MVT tile cache survives pointer moves and pin changes.
  const painted = useMemo(() => {
    const layer = layers[0];
    if (!layer) {
      return layers;
    }

    return [
      layer.clone({
        updateTriggers: {
          renderSubLayers: [
            highlightFeatureId ?? '',
            selectionFeatureId ?? '',
            emphasisHaloColor?.join(',') ?? '',
          ],
        },
        renderSubLayers: (tileProps: Record<string, unknown>) =>
          renderMvtTileWithEmphasis(tileProps, {
            pickable,
            idProperty,
            highlightFeatureId,
            selectionFeatureId,
            emphasisHaloColor,
          }),
      } as Parameters<typeof layer.clone>[0]),
    ];
  }, [emphasisHaloColor, highlightFeatureId, idProperty, layers, pickable, selectionFeatureId]);

  const resolver = useMemo(
    () => createFeatureIdResolver(id, (feature: Feature) => readMvtFeatureId(feature, idProperty)),
    [id, idProperty],
  );

  // Resolver identity must stay stable — useDeckHoverSlot unregisters when
  // participation changes by reference.
  const participation = useMemo(
    () => (visible && pickable ? { exclusive: resolver } : null),
    [pickable, resolver, visible],
  );

  useDeckLayerSlot(id, painted, { order });
  useDeckHoverSlot(id, participation);
  return null;
}
