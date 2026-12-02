/** d3-format wrapper for axis ticks, SI prefixes, and Vega/Superset-style patterns. */

import { format as d3Format } from 'd3-format';

const d3FormatterCache = new Map<string, (value: number) => string>();

/**
 * Returns a cached d3-format function for the given pattern string.
 * Pattern syntax: https://d3js.org/d3-format
 */
export function createD3Formatter(pattern: string): (value: number) => string {
  let formatter = d3FormatterCache.get(pattern);

  if (!formatter) {
    const created = d3Format(pattern);
    formatter = (value: number) => created(value);
    d3FormatterCache.set(pattern, formatter);
  }

  return formatter;
}
