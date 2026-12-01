import type { Color } from '@deck.gl/core';

/** Normalize deck `Color` (3 or 4 channels) to an opaque RGBA tuple. */
export function mvtRgbaTuple(color: Color): [number, number, number, number] {
  const channels = [...color];
  return [channels[0] ?? 0, channels[1] ?? 0, channels[2] ?? 0, channels[3] ?? 255];
}
