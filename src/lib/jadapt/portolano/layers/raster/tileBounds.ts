type GeoBounds = [west: number, south: number, east: number, north: number];

type TileBbox = {
  west?: number;
  south?: number;
  east?: number;
  north?: number;
  left?: number;
  bottom?: number;
  right?: number;
  top?: number;
};

/**
 * Normalizes a TileLayer bbox for BitmapLayer — deck.gl may supply geographic
 * or pixel keys.
 */
export function tileBoundsToBitmapBounds(bbox: TileBbox): GeoBounds {
  if (bbox.west != null && bbox.south != null && bbox.east != null && bbox.north != null) {
    return [bbox.west, bbox.south, bbox.east, bbox.north];
  }

  return [bbox.left ?? 0, bbox.bottom ?? 0, bbox.right ?? 0, bbox.top ?? 0];
}
