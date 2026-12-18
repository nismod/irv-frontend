import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

import type { FloodReturnPeriod } from '@/pages/national/risk/flood-return-period/floodReturnPeriod';
import { FLOOD_RETURN_PERIOD_OPTIONS } from '@/pages/national/shared/controls/returnPeriod';
import { USD_LABEL, USD_PER_YEAR_LABEL } from '@/pages/national/shared/format/usdFormat';

/**
 * Sidebar card and pane header. RP curve panels append `by RP` via
 * `chartTitleWithRp`. Does not repeat the dropdown (`RP50`).
 */
export const RISK_CAPITAL_STOCK_TITLE = 'Capital Stock Loss';

/**
 * RP-curve Y-axis — sentence-case measure + unit.
 * Keep `USD_LABEL` for tooltips and formatters.
 */
export const RISK_CAPITAL_STOCK_CURVE_Y_AXIS = 'Capital stock loss (USD)';

/**
 * Risk sector composition chart title — loss measure + split.
 * Exposure stock charts use `CAPITAL_STOCK_SECTOR_CHART_TITLE` instead.
 */
export const RISK_CAPITAL_STOCK_SECTOR_CHART_TITLE = 'Capital Stock Loss by Sector';

export const RISK_CAPITAL_STOCK_DESCRIPTION =
  'Estimated flood-related damage to capital stock across subnational areas.';

export type CapitalStockRiskMetric = 'average_annual_loss_protected' | FloodReturnPeriod;

/**
 * Sidebar metric home and Selected idle label when no RP year is pinned.
 * Matches the risk-metric control and map annual slice.
 */
export const RISK_CAPITAL_STOCK_ANNUAL_SLICE = 'Average Annual Loss';

/** Mix tooltip field name for Total sector loss Mix summary. */
export const RISK_CAPITAL_STOCK_MIX_TOTAL_LABEL = 'Total loss';

/** The spec names no default; the first option is the initial value. */
export const CAPITAL_STOCK_RISK_METRIC_OPTIONS: SelectOption<CapitalStockRiskMetric>[] = [
  {
    value: 'average_annual_loss_protected',
    label: RISK_CAPITAL_STOCK_ANNUAL_SLICE,
  },
  ...FLOOD_RETURN_PERIOD_OPTIONS,
];

/** Select label for the active risk metric. */
export function riskCapitalStockMetricLabel(metric: CapitalStockRiskMetric): string {
  return (
    CAPITAL_STOCK_RISK_METRIC_OPTIONS.find((option) => option.value === metric)?.label ?? metric
  );
}

/**
 * Choropleth legend / hover / ranking title: measure noun only.
 * Sector and return period stay on card controls / subtitles. `$` is on the ticks.
 */
export function riskCapitalStockSliceLabel(metric: CapitalStockRiskMetric): string {
  if (metric === 'average_annual_loss_protected') {
    return RISK_CAPITAL_STOCK_ANNUAL_SLICE;
  }
  return 'Loss';
}

/**
 * Ranking size-legend token and map/rank unit source via `mapInlineUnit`.
 * Average annual loss → `USD/year` (trails as `per year` after `$` on the
 * figure). Return-period loss stays `USD`. Label chrome uses `USD`, never `$`.
 */
export function riskCapitalStockSizeLegendLabel(metric: CapitalStockRiskMetric): string {
  return metric === 'average_annual_loss_protected' ? USD_PER_YEAR_LABEL : USD_LABEL;
}
