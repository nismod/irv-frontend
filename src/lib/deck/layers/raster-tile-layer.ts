import type { BitmapLayerProps, TileLayerProps } from 'deck.gl';

import { ConfigTree } from '@/lib/nested-config/config-tree';

import { bitmapLayer, tileLayer } from './base';
import { Tileset2DCentered } from './tileset-2d-centered';

function getBoundsForTile(tileProps): BitmapLayerProps['bounds'] {
  const {
    bbox: { west, south, east, north },
  } = tileProps;

  return [west, south, east, north];
}

/**
 * A deck.gl layer factory to draw a raster tile layer (TileLayer with BitmapLayer for each tile)
 */
export function rasterTileLayer<DataT = any>(
  bitmapProps: Partial<BitmapLayerProps>,
  ...props: ConfigTree<Partial<TileLayerProps<DataT>>>
) {
  return tileLayer<DataT>(...props, {
    TilesetClass: Tileset2DCentered,
    renderSubLayers: (
      tileProps: any /** TODO: remove `any` when deck.gl type for `renderSubLayers` props has correct type for `data` prop */,
    ) => {
      return bitmapLayer(
        copyTilePropsWithoutData(tileProps),
        {
          image: tileProps.data,
          bounds: getBoundsForTile(tileProps.tile),
        },
        bitmapProps,
      );
    },
  });
}

function copyTilePropsWithoutData(tileProps) {
  const tilePropsCopy = { ...tileProps };
  delete tilePropsCopy.data;

  return tilePropsCopy;
}
