import type { PickingInfo } from '@deck.gl/core';

import type { RasterPick } from '@/lib/portolano/interaction/featurePickTypes';

type BitmapPickInfo = PickingInfo & {
  bitmap?: {
    pixel: [number, number];
  };
  sourceLayer?: {
    props?: {
      image?: unknown;
    };
  };
};

type DeviceWithReadPixels = {
  readPixelsToArrayWebGL: (
    image: unknown,
    options: {
      sourceX: number;
      sourceY: number;
      sourceWidth: number;
      sourceHeight: number;
    },
  ) => ArrayLike<number>;
};

/**
 * WebGL read of the picked BitmapLayer pixel. Null when the pick is not a
 * bitmap, the device is missing, or the pixel is transparent.
 * deck.gl still documents this read path — visgl/deck.gl#9493.
 */
export function readRasterPickColor(info: PickingInfo): RasterPick['color'] | null {
  const { bitmap, sourceLayer, layer } = info as BitmapPickInfo;
  if (!bitmap || !sourceLayer || !layer) {
    return null;
  }

  const device = layer.context?.device as DeviceWithReadPixels | undefined;
  if (!device?.readPixelsToArrayWebGL) {
    return null;
  }

  const image = sourceLayer.props?.image;
  if (image == null) {
    return null;
  }

  const pixelColor = device.readPixelsToArrayWebGL(image, {
    sourceX: bitmap.pixel[0],
    sourceY: bitmap.pixel[1],
    sourceWidth: 1,
    sourceHeight: 1,
  });

  if (!pixelColor[3]) {
    return null;
  }

  return [pixelColor[0], pixelColor[1], pixelColor[2], pixelColor[3]];
}
