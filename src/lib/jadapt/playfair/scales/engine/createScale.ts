/**
 * Playfair scale construction via @visx/scale.
 * Returns d3-compatible instances usable by @visx/axis, channels, or any renderer.
 */

import { createScale as visxCreateScale, updateScale as visxUpdateScale } from '@visx/scale';

import type { ScaleConfig } from '../spec/scaleConfig';

/** Creates a d3-compatible scale from a typed visx ScaleConfig. */
export function createScale<T extends ScaleConfig>(config: T) {
  return visxCreateScale(config as Parameters<typeof visxCreateScale>[0]);
}

/** Immutable partial update — preferred when only range or domain changes on resize. */
export function updateScale<T extends ScaleConfig>(
  scale: ReturnType<typeof createScale<T>>,
  config: Partial<T>,
) {
  return visxUpdateScale(scale as never, config as never);
}

export { getTicks } from '@visx/scale';
