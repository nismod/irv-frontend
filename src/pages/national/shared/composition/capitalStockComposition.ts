import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';

import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import {
  CAPITAL_STOCK_SECTOR_BANDS,
  capitalStockSectorLabel,
  type CapitalStockSector,
} from '@/pages/national/shared/controls/capitalStockSectors';

/**
 * Exposure sector chart title — measure + split.
 * Risk loss charts use `RISK_CAPITAL_STOCK_SECTOR_CHART_TITLE` instead.
 * Place stays on the subtitle; map legend uses `CAPITAL_STOCK_TITLE`.
 */
export const CAPITAL_STOCK_SECTOR_CHART_TITLE = 'Capital Stock by Sector';

export const CAPITAL_STOCK_SECTOR_CHART_EMPTY = 'No sector values for this place.';

/** Percentage mode with no published total — a share needs that denominator. */
export const CAPITAL_STOCK_SECTOR_SHARE_EMPTY = 'Share needs a total.';

/** Every capital-stock sector. Exposure and risk charts both use this shape. */
export type CapitalStockSectorFacts = Record<CapitalStockSector, { value: number | null }>;

/**
 * Residential, Non-residential, Infrastructure.
 * Share is of the published total. A missing sector is omitted.
 * A null total drops every share. Zero stays a bar.
 */
export function buildCapitalStockSectorRows(
  sectors: CapitalStockSectorFacts,
): PlaceCompositionRow[] {
  const total = barMarkValue(sectors.total.value);
  const rows: PlaceCompositionRow[] = [];

  for (const sector of CAPITAL_STOCK_SECTOR_BANDS) {
    const value = barMarkValue(sectors[sector].value);
    if (value == null) {
      continue;
    }
    const label = capitalStockSectorLabel(sector);
    rows.push({
      id: sector,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: shareOfTotalPercent(value, total),
    });
  }

  return rows;
}

/** Three sector labels and no amounts. */
export function capitalStockSectorPendingSlots(): PlaceCompositionSlot[] {
  return CAPITAL_STOCK_SECTOR_BANDS.map((sector) => ({
    id: sector,
    axisLabel: capitalStockSectorLabel(sector),
  }));
}
