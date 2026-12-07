const GEOJSON_SUBLAYER_MARKERS = [
  '-polygons-fill',
  '-polygons-stroke',
  '-linestrings',
  '-points-circle',
  '-points-icon',
  '-points-text',
] as const;

/**
 * deck.gl composite layer ids use `@`; GeoJsonLayer sublayers use `-polygons-*`
 * (and similar) suffixes. Returns the caller-facing root layer id.
 */
export function lookupDeckLayerRootId(deckLayerId: string): string {
  const root = deckLayerId.split('@')[0] ?? deckLayerId;

  for (const marker of GEOJSON_SUBLAYER_MARKERS) {
    const index = root.indexOf(marker);
    if (index > 0) {
      return root.slice(0, index);
    }
  }

  return root;
}
