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
 * `color` is `rgb(r,g,b)` for exact reverse lookup — no nearest-color match.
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

/**
 * Exact RGB reverse lookup from a picked pixel. Miss (nodata / dither) →
 * `undefined`. Does not invent a nearest colour.
 */
export function lookupTerracottaValueFromColor(
  color: readonly [number, number, number, number],
  entries: readonly TerracottaColormapEntry[],
): number | undefined {
  const key = rgbaToCss(color);
  return entries.find((entry) => entry.color === key)?.value;
}
