import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import { RiskPopulationFields } from '@/pages/national/risk/population/RiskPopulationFields';

/**
 * Overview Population Exposure controls (population layer, the active layer's
 * group, and risk metric). Same jotai atoms as `RiskPopulationCard` so Map
 * and Overview stay in sync. Rendered as the first mosaic tile via
 * `RiskPopulationFiguresBody` `controls`.
 */
export function RiskPopulationControlsPanel() {
  const {
    populationLayer,
    setPopulationLayer,
    wealthGroup,
    setWealthGroup,
    populationGroup,
    setPopulationGroup,
    riskMetric,
    setRiskMetric,
  } = useRiskPopulationLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Population exposure display controls">
      <RiskPopulationFields
        populationLayer={populationLayer}
        onPopulationLayerChange={setPopulationLayer}
        wealthGroup={wealthGroup}
        onWealthGroupChange={setWealthGroup}
        populationGroup={populationGroup}
        onPopulationGroupChange={setPopulationGroup}
        riskMetric={riskMetric}
        onRiskMetricChange={setRiskMetric}
      />
    </OverviewFigureControls>
  );
}
