/** One discrete feature: owning layer plus that feature's id. */
export type FeaturePick = {
  layerId: string;
  featureId: string;
};

/**
 * One raster layer's pixel at the pointer. `color` is RGBA 0–255.
 * Several may exist at once — rasters stack; they do not displace
 * a discrete feature pick.
 */
export type RasterPick = {
  layerId: string;
  color: readonly [number, number, number, number];
};

/** Maps a deck pick object to a FeaturePick, or null when unresolved. */
export type FeatureRefResolver = (object: unknown) => FeaturePick | null;

/**
 * Exclusive click pin. Identity is `layerId` + `featureId`.
 * `attributes` is the pick-time property snapshot — tiles may unload.
 */
export type FeatureClickHit = FeaturePick & {
  attributes: Readonly<Record<string, string>>;
};
