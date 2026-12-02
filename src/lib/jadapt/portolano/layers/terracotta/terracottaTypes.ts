/**
 * Terracotta query contract for a tiled PNG — not a product dataset catalogue.
 * `stretch` paints a continuous ramp; `explicit` uses the dataset's own colours.
 */
export type TerracottaColormapSpec =
  | {
      kind: 'stretch';
      scheme: string;
      range: readonly [number, number];
    }
  | { kind: 'explicit' };

/** One stop from Terracotta `/colormap` (`value` is normalized to `[0, 1]`). */
export type TerracottaColormapStop = {
  value: number;
  rgba: readonly [number, number, number, number];
};

/** Stretched stop for exact RGB reverse lookup. */
export type TerracottaColormapEntry = {
  value: number;
  color: string;
};
