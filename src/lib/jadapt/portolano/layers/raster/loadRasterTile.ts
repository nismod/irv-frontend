import {
  getTransparentRasterTile,
  RASTER_IMAGE_BITMAP_OPTIONS,
} from '@/lib/portolano/layers/raster/transparentRasterTile';

export type LoadRasterTileOptions = {
  url?: string | null;
  signal?: AbortSignal;
};

/**
 * Fetches one XYZ PNG tile as ImageBitmap for deck.gl BitmapLayer.
 * `premultiplyAlpha: "none"` so hover WebGL reads match the PNG.
 *
 * Missing URL, HTTP error, and network error return a transparent placeholder
 * (tiles fail-soft). Abort is rethrown so deck can cancel in-flight loads.
 */
export async function loadRasterTile({ url, signal }: LoadRasterTileOptions): Promise<ImageBitmap> {
  if (!url) {
    return getTransparentRasterTile();
  }

  try {
    const response = await fetch(url, { signal });

    if (!response.ok) {
      return getTransparentRasterTile();
    }

    const blob = await response.blob();
    return createImageBitmap(blob, RASTER_IMAGE_BITMAP_OPTIONS);
  } catch (cause: unknown) {
    if (signal?.aborted || (cause instanceof DOMException && cause.name === 'AbortError')) {
      throw cause;
    }

    return getTransparentRasterTile();
  }
}
