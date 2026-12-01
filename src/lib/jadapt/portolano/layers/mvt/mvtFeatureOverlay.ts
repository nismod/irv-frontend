import type { Color } from '@deck.gl/core';
import { DataFilterExtension, type DataFilterExtensionProps } from '@deck.gl/extensions';
import { GeoJsonLayer } from '@deck.gl/layers';
import type { Feature } from 'geojson';

import { mvtRgbaTuple } from '@/lib/portolano/layers/mvt/mvtColor';
import { readMvtFeatureId } from '@/lib/portolano/layers/mvt/mvtFeatureId';

type TileFeatures = Feature[];

const filterExtension = new DataFilterExtension({ filterSize: 1 });

/** Halo expands resting stroke/radius by this factor (IRV parity). */
const MVT_EMPHASIS_HALO_SCALE = 3;

type TileFilter = {
  keys: Map<string, number>;
  getFilterValue: (feature: Feature) => number;
};

/** Weak keys disappear when the tileset releases tile data. */
const tileFilters = new WeakMap<TileFeatures, Map<string, TileFilter>>();

function getTileFilter(data: TileFeatures, idProperty: string): TileFilter {
  let byProperty = tileFilters.get(data);
  if (!byProperty) {
    byProperty = new Map();
    tileFilters.set(data, byProperty);
  }

  let filter = byProperty.get(idProperty);
  if (!filter) {
    const keys = new Map<string, number>();
    for (const feature of data) {
      const id = readMvtFeatureId(feature, idProperty);
      if (id.length > 0 && !keys.has(id)) {
        keys.set(id, keys.size);
      }
    }
    // Compact per-tile keys avoid float32 rounding of large native IDs.
    filter = {
      keys,
      getFilterValue: (feature) => keys.get(readMvtFeatureId(feature, idProperty)) ?? -1,
    };
    byProperty.set(idProperty, filter);
  }

  return filter;
}

function scaleOrUndefined(value: number | undefined, scale: number): number | undefined {
  return value == null ? undefined : value * scale;
}

type OverlayPairOptions = {
  idSuffix: string;
  featureId: string;
  idProperty: string;
  haloColor: Color;
  beforeId?: string;
  /** Extra polygon offset (selection uses a stronger pull). */
  polygonOffset?: number;
};

/**
 * GPU-filtered halo + foreground for one feature in a tile.
 * Overlays are not pickable — the base tile layer remains the pick target.
 * Returns null when the tile has no data or the id is absent from this tile.
 */
function createMvtFeatureOverlayPair(
  tileProps: Record<string, unknown>,
  { idSuffix, featureId, idProperty, haloColor, beforeId, polygonOffset = 0 }: OverlayPairOptions,
): [GeoJsonLayer, GeoJsonLayer] | null {
  const data = tileProps.data;
  if (data == null || tileProps.visible === false || featureId.length === 0) {
    return null;
  }
  if (!Array.isArray(data)) {
    return null;
  }

  const filter = getTileFilter(data as TileFeatures, idProperty);
  const key = filter.keys.get(featureId);
  if (key == null) {
    return null;
  }

  const tileId = String(tileProps.id ?? 'tile');
  const overlayId = `${tileId}-${idSuffix}`;
  const haloRgba = mvtRgbaTuple(haloColor);

  const foreground = new GeoJsonLayer({
    ...(tileProps as ConstructorParameters<typeof GeoJsonLayer>[0]),
    id: overlayId,
    pickable: false,
    autoHighlight: false,
    beforeId,
    extensions: [filterExtension],
    getFilterValue: filter.getFilterValue,
    filterRange: [key, key],
    filterCategories: [],
    // Target changes only update the range, never the cached filter attribute.
    updateTriggers: {
      ...(tileProps.updateTriggers as object | undefined),
      getFilterValue: [filter.getFilterValue],
    },
    getPolygonOffset: ({ layerIndex }: { layerIndex: number }) => [
      0,
      -layerIndex * 100 + polygonOffset,
    ],
    // MapLibre interleaved rendering can reset legacy polygon offset via
    // depthBias: 0 — bias on the pipeline keeps the overlay above base vectors.
    parameters: {
      ...((tileProps.parameters as object | undefined) ?? {}),
      depthBias: -10_000,
      depthBiasSlopeScale: -10_000,
      depthWriteEnabled: true,
      depthCompare: 'less-equal',
    },
  } as ConstructorParameters<typeof GeoJsonLayer>[0] & DataFilterExtensionProps);

  const scale = MVT_EMPHASIS_HALO_SCALE;
  const halo = foreground.clone({
    id: `${overlayId}-halo`,
    filled: true,
    stroked: true,
    getLineColor: haloRgba,
    getFillColor: haloRgba,
    lineWidthScale: (foreground.props.lineWidthScale ?? 1) * scale,
    lineWidthMinPixels: scaleOrUndefined(foreground.props.lineWidthMinPixels, scale),
    lineWidthMaxPixels: scaleOrUndefined(foreground.props.lineWidthMaxPixels, scale),
    pointRadiusScale: (foreground.props.pointRadiusScale ?? 1) * scale,
    pointRadiusMinPixels: scaleOrUndefined(foreground.props.pointRadiusMinPixels, scale),
    pointRadiusMaxPixels: scaleOrUndefined(foreground.props.pointRadiusMaxPixels, scale),
    updateTriggers: {
      ...foreground.props.updateTriggers,
      getFillColor: haloRgba.join(','),
      getLineColor: haloRgba.join(','),
    },
    parameters: {
      ...foreground.props.parameters,
      depthBias: -9999,
      depthBiasSlopeScale: -9999,
    },
  } as Parameters<typeof foreground.clone>[0]);

  return [halo, foreground];
}

type EmphasisOverlaysOptions = {
  idProperty: string;
  highlightFeatureId?: string | null;
  selectionFeatureId?: string | null;
  emphasisHaloColor?: Color;
  beforeId?: string;
};

/**
 * Selection then hover overlays for a tile. When hover and selection point at
 * the same feature, only the selection pair is drawn (no double halo).
 */
function mvtFeatureEmphasisOverlays(
  tileProps: Record<string, unknown>,
  {
    idProperty,
    highlightFeatureId = null,
    selectionFeatureId = null,
    emphasisHaloColor,
    beforeId,
  }: EmphasisOverlaysOptions,
): GeoJsonLayer[] {
  if (!emphasisHaloColor) {
    return [];
  }

  const layers: GeoJsonLayer[] = [];

  if (selectionFeatureId) {
    const pair = createMvtFeatureOverlayPair(tileProps, {
      idSuffix: 'selection',
      featureId: selectionFeatureId,
      idProperty,
      haloColor: emphasisHaloColor,
      beforeId,
      polygonOffset: -1000,
    });
    if (pair) {
      layers.push(...pair);
    }
  }

  if (highlightFeatureId && highlightFeatureId !== selectionFeatureId) {
    const pair = createMvtFeatureOverlayPair(tileProps, {
      idSuffix: 'hover',
      featureId: highlightFeatureId,
      idProperty,
      haloColor: emphasisHaloColor,
      beforeId,
      polygonOffset: 0,
    });
    if (pair) {
      layers.push(...pair);
    }
  }

  return layers;
}

export type RenderMvtTileWithEmphasisOptions = EmphasisOverlaysOptions & {
  pickable: boolean;
};

/**
 * Base tile GeoJsonLayer plus optional hover/selection emphasis overlays.
 * Used by React MVT layers via `clone()` so the tile cache survives pointer moves.
 */
export function renderMvtTileWithEmphasis(
  tileProps: Record<string, unknown>,
  {
    pickable,
    idProperty,
    highlightFeatureId = null,
    selectionFeatureId = null,
    emphasisHaloColor,
  }: RenderMvtTileWithEmphasisOptions,
): GeoJsonLayer | GeoJsonLayer[] {
  const beforeId = tileProps.beforeId as string | undefined;
  const base = new GeoJsonLayer(tileProps, {
    pickable,
    autoHighlight: false,
    beforeId,
  } as ConstructorParameters<typeof GeoJsonLayer>[1]);

  if (!emphasisHaloColor) {
    return base;
  }

  return [
    base,
    ...mvtFeatureEmphasisOverlays(tileProps, {
      idProperty,
      highlightFeatureId,
      selectionFeatureId,
      emphasisHaloColor,
      beforeId,
    }),
  ];
}
