import type {
  TerracottaColormapEntry,
  TerracottaColormapStop,
} from '@/lib/portolano/layers/terracotta/terracottaTypes';

function rgbaToCss(rgba: readonly [number, number, number, number]): string {
  const [r, g, b] = rgba;
  return `rgb(${r},${g},${b})`;
}

/**
 * Stretches normalized Terracotta stops to a layer data range.
 * `color` is exact `rgb(r,g,b)` from the stop RGBA (alpha dropped).
 */
export function stretchTerracottaColormapStops(
  stops: readonly TerracottaColormapStop[],
  range: readonly [number, number],
): TerracottaColormapEntry[] {
  const [rangeMin, rangeMax] = range;
  const rangeSize = rangeMax - rangeMin;

  return stops.map(({ value, rgba }) => ({
    value: rangeMin + value * rangeSize,
    color: rgbaToCss(rgba),
  }));
}
