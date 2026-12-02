import type { Color } from '@deck.gl/core';
import type { Feature } from 'geojson';
import { useMemo } from 'react';

import { useDeckHoverSlot, useDeckLayerSlot } from '@/lib/portolano/deck/DeckLayers';
import { EMPTY_DECK_LAYERS } from '@/lib/portolano/deck/stableDeckLayers';
import { useStableDeckLayers } from '@/lib/portolano/deck/useStableDeckLayers';
import { createFeatureIdResolver } from '@/lib/portolano/interaction/createFeatureIdResolver';
import {
  choroplethOutlineStylesForUiChroma,
  type ChoroplethOutlineStyle,
  type ChoroplethUiChroma,
} from '@/lib/portolano/layers/choropleth/choroplethOutlineStyles';
import {
  listChoroplethFeatures,
  type ChoroplethBoundaries,
  type ChoroplethFillPolicy,
} from '@/lib/portolano/layers/choropleth/choroplethTypes';
import { createChoroplethHighlightLayer } from '@/lib/portolano/layers/choropleth/createChoroplethHighlightLayer';
import {
  choroplethDataRevision,
  createChoroplethLayer,
  type ChoroplethPickHandler,
} from '@/lib/portolano/layers/choropleth/createChoroplethLayer';

export type ChoroplethLayerProps<T> = {
  /** Deck slot / fill layer id. */
  id: string;
  boundaries: ChoroplethBoundaries | null;
  data: readonly T[];
  getFeatureId: (feature: Feature) => string;
  getDataId: (datum: T) => string;
  getValue: (datum: T) => number | null;
  fillPolicy?: ChoroplethFillPolicy;
  noDataColor?: Color;
  getLineColor?: Color;
  getLineWidth?: number;
  opacity?: number;
  /** When false, clears the slot and exclusive hover. Default `true`. */
  visible?: boolean;
  /** Controlled hover outline — cleared when the pointer leaves. */
  highlightFeatureId?: string | null;
  /** Controlled selection outline — persists until the parent clears it. */
  selectionFeatureId?: string | null;
  /**
   * App UI theme chroma for selection stroke — matches chart `--foreground`.
   * Pass from the shell theme, not basemap chroma. Default `"light"`.
   */
  uiChroma?: ChoroplethUiChroma;
  /** Override the hover stroke. Omit for the white hover preset. */
  hoverOutline?: ChoroplethOutlineStyle;
  /**
   * When omitted, defaults to `true` if `onHover` or `onClick` is set,
   * otherwise `false`. Collected hover still requires `pickable` (or an
   * explicit `true`) so the fill can be queried.
   */
  pickable?: boolean;
  /**
   * Per-layer pick callback. Prefer stage collected hover
   * (`DeckLayers` `onHoverHits` + this layer's `useDeckHoverSlot`) for
   * product tooltips; keep `onHover` for isolated demos that skip the
   * collected path.
   */
  onHover?: ChoroplethPickHandler;
  onClick?: ChoroplethPickHandler;
  /** Slot order among sibling deck registrations. Default `0`. */
  order?: number;
};

/**
 * Choropleth recipe: joins tabular values onto polygon boundaries and
 * registers fill (+ hover / selection outlines) into the nearest `DeckLayers`.
 * Mount under `BaseMap` → `DeckLayers`. Pass `beforeId` on `DeckLayers` from
 * `resolveBundledStyle`. Hover/click emit `FeaturePick`s — the caller owns
 * highlight/selection ids, outline chroma, and tooltip chrome.
 *
 * When visible and pickable, registers as an exclusive hover participant
 * (same pattern as MVT) so stage collected hover can resolve feature ids.
 * Per-layer `onHover` / `onClick` remain optional for demos that do not use
 * collected hits.
 *
 * Selection stroke follows UI theme chroma (near-black on light, near-white
 * on dark) so it matches chart selection (`var(--foreground)`). Hover stays
 * white. Fill, selection, and hover are separate deck slots so a highlight
 * change does not rebuild the pickable fill (stale picking FBO → ghost hits
 * far from the cursor). Stack indexes keep selection above the fill and hover
 * above selection when the fill slot is rebuilt. When hover and selection
 * point at the same feature, only the selection outline is drawn (no double
 * stroke).
 */
export function ChoroplethLayer<T>({
  id,
  boundaries,
  data,
  getFeatureId,
  getDataId,
  getValue,
  fillPolicy,
  noDataColor,
  getLineColor,
  getLineWidth,
  opacity,
  visible = true,
  highlightFeatureId = null,
  selectionFeatureId = null,
  uiChroma = 'light',
  hoverOutline,
  pickable,
  onHover,
  onClick,
  order = 0,
}: ChoroplethLayerProps<T>): null {
  const resolvedPickable = pickable ?? Boolean(onHover || onClick);
  const outlineStyles = choroplethOutlineStylesForUiChroma(uiChroma);
  const hoverStyle = hoverOutline ?? outlineStyles.hover;

  const fillRevision =
    !visible || !boundaries
      ? ''
      : [
          id,
          listChoroplethFeatures(boundaries).length,
          choroplethDataRevision(data, getDataId, getValue),
          fillPolicy?.updateTriggers?.join('|') ?? '',
          opacity ?? 1,
          getLineWidth ?? 1,
          getLineColor?.join(',') ?? '',
          noDataColor?.join(',') ?? '',
          resolvedPickable ? '1' : '0',
        ].join('|');

  const fillLayers = useStableDeckLayers(fillRevision, () => {
    if (!visible || !boundaries) {
      return EMPTY_DECK_LAYERS;
    }

    return [
      createChoroplethLayer({
        id,
        boundaries,
        data,
        getFeatureId,
        getDataId,
        getValue,
        fillPolicy,
        noDataColor,
        getLineColor,
        getLineWidth,
        opacity,
        pickable: resolvedPickable,
        onHover,
        onClick,
      }),
    ];
  });

  const selectionRevision =
    !visible || !boundaries || !selectionFeatureId
      ? ''
      : [
          id,
          selectionFeatureId,
          uiChroma,
          outlineStyles.selection.getLineColor.join(','),
          String(outlineStyles.selection.getLineWidth),
        ].join('|');

  const selectionLayers = useStableDeckLayers(selectionRevision, () => {
    if (!visible || !boundaries || !selectionFeatureId) {
      return EMPTY_DECK_LAYERS;
    }

    const selection = createChoroplethHighlightLayer({
      id: `${id}-selection`,
      boundaries,
      featureId: selectionFeatureId,
      getFeatureId,
      ...outlineStyles.selection,
    });
    return selection ? [selection] : EMPTY_DECK_LAYERS;
  });

  const showHoverOutline = Boolean(highlightFeatureId) && highlightFeatureId !== selectionFeatureId;

  const hoverRevision =
    !visible || !boundaries || !showHoverOutline || !highlightFeatureId
      ? ''
      : [
          id,
          highlightFeatureId,
          uiChroma,
          hoverStyle.getLineColor.join(','),
          String(hoverStyle.getLineWidth),
        ].join('|');

  const hoverLayers = useStableDeckLayers(hoverRevision, () => {
    if (!visible || !boundaries || !showHoverOutline || !highlightFeatureId) {
      return EMPTY_DECK_LAYERS;
    }

    const hover = createChoroplethHighlightLayer({
      id: `${id}-hover`,
      boundaries,
      featureId: highlightFeatureId,
      getFeatureId,
      ...hoverStyle,
    });
    return hover ? [hover] : EMPTY_DECK_LAYERS;
  });

  const resolver = useMemo(() => createFeatureIdResolver(id, getFeatureId), [getFeatureId, id]);

  // Resolver identity must stay stable — useDeckHoverSlot unregisters when
  // participation changes by reference.
  const participation = useMemo(
    () => (visible && resolvedPickable ? { exclusive: resolver } : null),
    [resolvedPickable, resolver, visible],
  );

  // Re-registering the fill puts it last in the slot Map. stackIndex is the
  // paint order, so selection and hover stay above that rebuilt fill.
  useDeckLayerSlot(id, fillLayers, { order, stackIndex: 0 });
  useDeckLayerSlot(`${id}-selection`, selectionLayers, {
    order,
    stackIndex: 1,
  });
  useDeckLayerSlot(`${id}-hover`, hoverLayers, { order, stackIndex: 2 });
  useDeckHoverSlot(id, participation);
  return null;
}
