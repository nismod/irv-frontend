import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

/**
 * Zero-based value domain spanning every finite bar length across series.
 * Pass as each sibling `BarChart`’s `xDomain` (horizontal) so bar lengths stay
 * comparable under one figure. Horizontal gutters are stable in the lib (not
 * tied to each subplot’s local max), so a shared domain maps to the same
 * pixel scale. Empty or all-null series resolve to `[0, 1]`, matching a lone
 * BarChart with no painted values.
 */
export function sharedBarValueDomain(...series: readonly (readonly BarItem[])[]): [number, number] {
  const values = series
    .flat()
    .map((item) => item.value)
    .filter((value): value is number => value != null && Number.isFinite(value));
  const max = Math.max(0, ...values);
  return [0, max > 0 ? max : 1];
}
