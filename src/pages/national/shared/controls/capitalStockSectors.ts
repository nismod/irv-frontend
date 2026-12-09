import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Capital-stock sectors shared by Exposure and Risk.
 * Labels are the sidebar option lines. Values are DB / API sector ids
 * (underscore on non_residential — matches loaded metrics, not the display label).
 * The first option is the initial value.
 */
export type CapitalStockSector = 'total' | 'residential' | 'non_residential' | 'infrastructure';

/** Sectors on the composition chart and Mix stack. Total stays off both. */
export const CAPITAL_STOCK_SECTOR_BANDS = [
  'residential',
  'non_residential',
  'infrastructure',
] as const satisfies readonly CapitalStockSector[];

export type CapitalStockSectorBand = (typeof CAPITAL_STOCK_SECTOR_BANDS)[number];

export const CAPITAL_STOCK_SECTOR_LABEL = 'Sector';

export const CAPITAL_STOCK_SECTOR_INFO = 'Select the capital stock sector to display.';

export const CAPITAL_STOCK_SECTOR_OPTIONS: SelectOption<CapitalStockSector>[] = [
  { value: 'total', label: 'Total' },
  { value: 'residential', label: 'Residential' },
  { value: 'non_residential', label: 'Non-residential' },
  { value: 'infrastructure', label: 'Infrastructure' },
];

/**
 * Short sector noun for selects, Mix stacks, profile cells, ranking
 * subtitle, and Risk copy. Map / ranking titles use `CAPITAL_STOCK_TITLE`.
 */
export function capitalStockSectorLabel(sector: CapitalStockSector): string {
  return CAPITAL_STOCK_SECTOR_OPTIONS.find((option) => option.value === sector)?.label ?? sector;
}

/** Non-total sectors get a share-of-total caption; total does not. */
export function capitalStockShowsShareOfTotal(sector: CapitalStockSector): boolean {
  return sector !== 'total';
}

/**
 * Categorical Mix stack / legend — same order as the sector chart.
 * Ranking Mix is Total-only; sector map modes stay Size.
 */
export const CAPITAL_STOCK_MIX_SEGMENTS = CAPITAL_STOCK_SECTOR_BANDS.map((id) => ({
  id,
  label: capitalStockSectorLabel(id),
}));

/**
 * Ranking Size|Mix is offered only for Total capital stock (sector
 * composition stack). Individual sectors stay Magnitude-only.
 */
export function capitalStockAllowsRankingMix(sector: CapitalStockSector): boolean {
  return sector === 'total';
}
