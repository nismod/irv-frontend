import { USD_LABEL } from '@/pages/national/shared/format/usdFormat';

export const CAPITAL_STOCK_TITLE = 'Capital Stock';

export const CAPITAL_STOCK_DESCRIPTION =
  'National capital stock values disaggregated over gridded building density and infrastructure data and summarised by administrative unit.';

/**
 * Map hover/callout unit (`mapInlineUnit`), color-legend paren
 * (`colorLegendUnit`), and ranking Size tip — `USD` / `%`.
 * Map / ranking / overview chrome use `CAPITAL_STOCK_TITLE`; sector stays on
 * the ranking subtitle and card control via `capitalStockSectorLabel`.
 * Leading `%` / `USD` drive empty inline trails (`$` / `%` already on the
 * figure). `$` stays on the figure only.
 */
export function capitalStockSizeLegendLabel(isPercentage: boolean): string {
  return isPercentage ? '%' : USD_LABEL;
}
