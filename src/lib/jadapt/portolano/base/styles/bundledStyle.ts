import type { StyleSpecification } from 'maplibre-gl';

import type { BasemapAttribution } from '@/lib/portolano/base/styles/basemapAttribution';

/** Background layer group within a bundled style (map geometry vs satellite imagery). */
export const STYLE_BACKGROUNDS = ['map', 'satellite'] as const;

export type StyleBackground = (typeof STYLE_BACKGROUNDS)[number];

/**
 * Effective light/dark palette for MapLibre label paint and deck interaction
 * strokes on the **active basemap surface** — not the app UI theme.
 *
 * Light map → `"light"`. Dark map → `"dark"`. Satellite → always `"dark"`.
 * The caller picks the basemap (and thus chroma); layer recipes only receive
 * the resulting surface chroma.
 */
export const MAP_CHROMAS = ['light', 'dark'] as const;

export type MapChroma = (typeof MAP_CHROMAS)[number];

/**
 * Derive surface chroma from UI theme chroma + background choice.
 * Map background follows UI theme; satellite is always `"dark"` so labels and
 * overlays stay readable on imagery.
 */
export function resolveMapChroma(uiTheme: MapChroma, background: StyleBackground): MapChroma {
  return background === 'satellite' ? 'dark' : uiTheme;
}

/** Which layer groups are visible in a bundled style. */
export type BundledStyleVisibility = {
  background: StyleBackground;
  showLabels: boolean;
};

/**
 * One light + one dark MapLibre style, plus shared visibility groups and credits.
 * Callers may ship another definition; portolano’s default is `defaultBundledDefinition`.
 */
export type BundledStyleDefinition = {
  themeStyles: Record<MapChroma, StyleSpecification>;
  visibilityGroups: {
    map: readonly string[];
    satellite: readonly string[];
    labels: readonly string[];
  };
  attributions: {
    shared: BasemapAttribution[];
    map: BasemapAttribution[];
    satellite: BasemapAttribution[];
  };
  /** Default visibility when the caller has not chosen otherwise. */
  initialVisibility: BundledStyleVisibility;
};

/**
 * Runnable MapLibre style after chroma + visibility.
 * `deckBeforeId` is the first label layer id when labels are on — pass to
 * `DeckLayers` so interleaved deck sits under labels.
 */
export type ResolvedBundledStyle = {
  style: StyleSpecification;
  deckBeforeId?: string;
  attributions: BasemapAttribution[];
};

const SATELLITE_LAYER_ID = 'satellite';
const SATELLITE_SOURCE_ID = 'satellite';

/**
 * Copy the satellite raster source + layer from the light bundle into a dark
 * theme style (dark JSON does not include satellite).
 */
export function withSatelliteFromLightStyle(
  target: StyleSpecification,
  lightStyle: StyleSpecification,
): StyleSpecification {
  const satelliteSource = target.sources?.[SATELLITE_SOURCE_ID]
    ? undefined
    : lightStyle.sources?.[SATELLITE_SOURCE_ID];
  const satelliteLayer = target.layers.some((layer) => layer.id === SATELLITE_LAYER_ID)
    ? undefined
    : lightStyle.layers.find((layer) => layer.id === SATELLITE_LAYER_ID);

  if (!satelliteSource || !satelliteLayer) {
    return target;
  }

  return {
    ...target,
    sources: {
      ...target.sources,
      [SATELLITE_SOURCE_ID]: satelliteSource,
    },
    layers: [satelliteLayer, ...target.layers],
  };
}

function baseStyleForTheme(
  definition: BundledStyleDefinition,
  chroma: MapChroma,
): StyleSpecification {
  const style = definition.themeStyles[chroma];

  if (chroma === 'dark') {
    return withSatelliteFromLightStyle(style, definition.themeStyles.light);
  }

  return style;
}

function layerVisibility(
  layerId: string,
  backgroundLayerIds: Set<string>,
  labelLayerIds: Set<string>,
  showLabels: boolean,
): 'visible' | 'none' {
  if (backgroundLayerIds.has(layerId)) {
    return 'visible';
  }

  if (showLabels && labelLayerIds.has(layerId)) {
    return 'visible';
  }

  return 'none';
}

function resolveAttributions(
  definition: BundledStyleDefinition,
  visibility: BundledStyleVisibility,
): BasemapAttribution[] {
  const attributions = [...definition.attributions.shared];
  const showMapCredits = visibility.background === 'map' || visibility.showLabels;

  if (showMapCredits) {
    attributions.push(...definition.attributions.map);
  }

  if (visibility.background === 'satellite') {
    attributions.push(...definition.attributions.satellite);
  }

  return attributions;
}

type ResolvedStyleCache = Map<string, ResolvedBundledStyle>;

const resolvedStyleCache = new WeakMap<BundledStyleDefinition, ResolvedStyleCache>();

function resolvedStyleCacheKey(visibility: BundledStyleVisibility, mapChroma: MapChroma): string {
  return `${mapChroma}:${visibility.background}:${visibility.showLabels ? '1' : '0'}`;
}

function computeResolvedBundledStyle(
  definition: BundledStyleDefinition,
  visibility: BundledStyleVisibility,
  mapChroma: MapChroma,
): ResolvedBundledStyle {
  const baseStyle = baseStyleForTheme(definition, mapChroma);
  const backgroundLayerIds = new Set(
    visibility.background === 'satellite'
      ? definition.visibilityGroups.satellite
      : definition.visibilityGroups.map,
  );
  const labelLayerIds = new Set(definition.visibilityGroups.labels);

  const style: StyleSpecification = {
    ...baseStyle,
    layers: baseStyle.layers.map((layer) => ({
      ...layer,
      layout: {
        ...layer.layout,
        visibility: layerVisibility(
          layer.id,
          backgroundLayerIds,
          labelLayerIds,
          visibility.showLabels,
        ),
      },
    })),
  };

  return {
    style,
    deckBeforeId: visibility.showLabels ? definition.visibilityGroups.labels[0] : undefined,
    attributions: resolveAttributions(definition, visibility),
  };
}

/**
 * Apply map chroma and visibility toggles to a bundled style definition.
 * Label paint comes from the chosen theme style (whole-style swap), not
 * per-layer recoloring.
 *
 * Same definition, visibility, and chroma return the same object. MapLibre
 * treats a new `mapStyle` reference as a reload; an interleaved deck overlay
 * cannot survive that on a live canvas.
 */
export function resolveBundledStyle(
  definition: BundledStyleDefinition,
  visibility: BundledStyleVisibility,
  mapChroma: MapChroma,
): ResolvedBundledStyle {
  let bucket = resolvedStyleCache.get(definition);
  if (!bucket) {
    bucket = new Map();
    resolvedStyleCache.set(definition, bucket);
  }

  const key = resolvedStyleCacheKey(visibility, mapChroma);
  const cached = bucket.get(key);
  if (cached) {
    return cached;
  }

  const resolved = computeResolvedBundledStyle(definition, visibility, mapChroma);
  bucket.set(key, resolved);
  return resolved;
}
