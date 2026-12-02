import type { ReactElement } from 'react';

import {
  RasterTileLayer,
  type RasterTileLayerProps,
} from '@/lib/portolano/layers/raster/RasterTileLayer';
import { buildTerracottaTileUrl } from '@/lib/portolano/layers/terracotta/buildTerracottaTileUrl';
import type { TerracottaColormapSpec } from '@/lib/portolano/layers/terracotta/terracottaTypes';

export type TerracottaRasterLayerProps = Omit<RasterTileLayerProps, 'data'> & {
  /** Origin + tiles prefix, e.g. `/api/tiles`. Trailing slashes are stripped. */
  baseUrl: string;
  /** Caller-owned dataset path. No product catalogue lives here. */
  datasetPath: string;
  colormap: TerracottaColormapSpec;
};

/**
 * Terracotta tiled PNG on `DeckLayers`.
 *
 * Builds the Terracotta query URL and paints via `RasterTileLayer`. Additive
 * hover when pickable. Callers own `baseUrl` and `datasetPath` — this module
 * has no dataset catalogue.
 */
export function TerracottaRasterLayer({
  baseUrl,
  datasetPath,
  colormap,
  ...rasterProps
}: TerracottaRasterLayerProps): ReactElement {
  return (
    <RasterTileLayer
      {...rasterProps}
      data={buildTerracottaTileUrl({ baseUrl, datasetPath, colormap })}
    />
  );
}
