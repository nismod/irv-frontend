/** Layout modes for qualitative swatch + label legend lists. */

export type QualitativeLegendLayout = 'column' | 'grid';

export const QUALITATIVE_LEGEND_GRID_COLUMNS = 2;

/** Row count for column-first grid (fill down, then across). */
export function qualitativeLegendGridRowCount(
  itemCount: number,
  columns = QUALITATIVE_LEGEND_GRID_COLUMNS,
): number {
  if (itemCount <= 0) {
    return 0;
  }

  return Math.ceil(itemCount / columns);
}
