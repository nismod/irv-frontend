import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import {
  CAPITAL_STOCK_RISK_METRIC_OPTIONS,
  type CapitalStockRiskMetric,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import {
  RISK_METRIC_INFO,
  RISK_METRIC_LABEL,
} from '@/pages/national/risk/flood-return-period/floodReturnPeriod';
import {
  CAPITAL_STOCK_SECTOR_INFO,
  CAPITAL_STOCK_SECTOR_LABEL,
  CAPITAL_STOCK_SECTOR_OPTIONS,
  type CapitalStockSector,
} from '@/pages/national/shared/controls/capitalStockSectors';

/**
 * Sector and risk-metric selects. Shared by the drawer `RiskCapitalStockCard`
 * and the Overview `RiskCapitalStockControlsPanel`; both bind the same jotai
 * atoms via `useRiskCapitalStockLayerControls`.
 */
export function RiskCapitalStockFields({
  sector,
  onSectorChange,
  riskMetric,
  onRiskMetricChange,
}: {
  sector: CapitalStockSector;
  onSectorChange: (sector: CapitalStockSector) => void;
  riskMetric: CapitalStockRiskMetric;
  onRiskMetricChange: (riskMetric: CapitalStockRiskMetric) => void;
}) {
  return (
    <>
      <SelectField
        label={CAPITAL_STOCK_SECTOR_LABEL}
        info={CAPITAL_STOCK_SECTOR_INFO}
        options={CAPITAL_STOCK_SECTOR_OPTIONS}
        value={sector}
        onValueChange={onSectorChange}
      />
      <SelectField
        label={RISK_METRIC_LABEL}
        info={RISK_METRIC_INFO}
        options={CAPITAL_STOCK_RISK_METRIC_OPTIONS}
        value={riskMetric}
        onValueChange={onRiskMetricChange}
      />
    </>
  );
}
