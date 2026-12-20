import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import { RiskCapitalStockFields } from '@/pages/national/risk/capital-stock/RiskCapitalStockFields';

/**
 * Overview Risk Capital Stock controls (sector, risk metric). Same jotai atoms
 * as `RiskCapitalStockCard` so Map and Overview stay in sync. Rendered as the
 * first mosaic tile via `RiskCapitalStockFiguresBody` `controls`.
 */
export function RiskCapitalStockControlsPanel() {
  const { sector, setSector, riskMetric, setRiskMetric } = useRiskCapitalStockLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Capital stock risk display controls">
      <RiskCapitalStockFields
        sector={sector}
        onSectorChange={setSector}
        riskMetric={riskMetric}
        onRiskMetricChange={setRiskMetric}
      />
    </OverviewFigureControls>
  );
}
