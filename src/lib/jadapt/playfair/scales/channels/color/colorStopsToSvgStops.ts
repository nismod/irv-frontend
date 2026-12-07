/** Maps channel color stops to SVG linearGradient stop offsets. */

import type { ColorStop } from './colorScaleTypes';

export type SvgGradientStop = {
  offset: string;
  color: string;
};

/** Converts sampled color stops to percentage offsets along the legend bar domain. */
export function colorStopsToSvgStops(
  stops: readonly ColorStop[],
  domain: [number, number],
): SvgGradientStop[] {
  const [min, max] = domain;
  const span = max - min;

  if (stops.length === 0) {
    return [];
  }

  if (span === 0) {
    return stops.map((stop) => ({ offset: '0%', color: stop.color }));
  }

  return stops.map((stop) => {
    const t = (stop.value - min) / span;
    const clamped = Math.min(1, Math.max(0, t));
    return {
      offset: `${clamped * 100}%`,
      color: stop.color,
    };
  });
}
