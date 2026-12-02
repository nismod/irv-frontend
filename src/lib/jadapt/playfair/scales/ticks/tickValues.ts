/** Scale-type-aware tick value extraction. */

import { getTicks as visxGetTicks } from '../engine/createScale';

type TickScale = {
  ticks?(count?: number): unknown[];
  domain?(): readonly unknown[];
};

function hasDomain(scale: TickScale): scale is { domain(): readonly unknown[] } {
  return typeof scale.domain === 'function';
}

/**
 * Returns tick values for a scale.
 * Continuous scales use scale.ticks; band/ordinal fall back to domain entries.
 */
export function tickValues(scale: TickScale, count?: number): number[] | string[] {
  const ticks = visxGetTicks(scale as Parameters<typeof visxGetTicks>[0], count);
  if (ticks.length > 0) {
    return ticks as number[] | string[];
  }

  if (hasDomain(scale)) {
    return [...scale.domain()] as number[] | string[];
  }

  return [];
}

/** Numeric tick values for continuous scales (linear, log). */
export function numericTickValues(scale: unknown, count?: number): number[] {
  const ticks = visxGetTicks(scale as Parameters<typeof visxGetTicks>[0], count);
  return ticks.filter((value): value is number => typeof value === 'number');
}
