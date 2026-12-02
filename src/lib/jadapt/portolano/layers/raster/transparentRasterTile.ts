/** Decode without premultiply so hover WebGL reads match the PNG. */
export const RASTER_IMAGE_BITMAP_OPTIONS = {
  premultiplyAlpha: 'none',
  colorSpaceConversion: 'none',
} as const satisfies ImageBitmapOptions;

/** Cached 1×1 fully transparent tile — returned when a real tile fetch fails. */
let transparentRasterTile: Promise<ImageBitmap> | null = null;

export function getTransparentRasterTile(): Promise<ImageBitmap> {
  if (!transparentRasterTile) {
    transparentRasterTile = createImageBitmap(
      new ImageData(new Uint8ClampedArray([0, 0, 0, 0]), 1, 1),
      RASTER_IMAGE_BITMAP_OPTIONS,
    );
  }

  return transparentRasterTile;
}
