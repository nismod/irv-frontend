import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  RISK_METRIC_INFO,
  RISK_METRIC_LABEL,
} from '@/pages/national/risk/flood-return-period/floodReturnPeriod';
import {
  POPULATION_LAYER_INFO,
  POPULATION_LAYER_LABEL,
  POPULATION_LAYER_OPTIONS,
  POPULATION_RISK_METRIC_OPTIONS,
  RISK_POPULATION_GROUP_INFO,
  type PopulationLayer,
  type PopulationRiskMetric,
} from '@/pages/national/risk/population/riskPopulationCopy';
import {
  DEMOGRAPHIC_GROUP_LABEL,
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import {
  WEALTH_GROUP_INFO,
  WEALTH_GROUP_LABEL,
  WEALTH_GROUP_OPTIONS,
  type WealthGroup,
} from '@/pages/national/shared/controls/wealthGroups';

/**
 * Population layer (demographics vs wealth), the group select that matches
 * the active layer (wealth group on Wealth, population group on
 * Demographics — the inactive one is kept in session), and the risk metric.
 * Shared by the drawer `RiskPopulationCard` and the Overview
 * `RiskPopulationControlsPanel`; both bind the same jotai atoms via
 * `useRiskPopulationLayerControls`.
 */
export function RiskPopulationFields({
  populationLayer,
  onPopulationLayerChange,
  wealthGroup,
  onWealthGroupChange,
  populationGroup,
  onPopulationGroupChange,
  riskMetric,
  onRiskMetricChange,
}: {
  populationLayer: PopulationLayer;
  onPopulationLayerChange: (populationLayer: PopulationLayer) => void;
  wealthGroup: WealthGroup;
  onWealthGroupChange: (wealthGroup: WealthGroup) => void;
  populationGroup: DemographicGroup;
  onPopulationGroupChange: (populationGroup: DemographicGroup) => void;
  riskMetric: PopulationRiskMetric;
  onRiskMetricChange: (riskMetric: PopulationRiskMetric) => void;
}) {
  return (
    <>
      <SegmentedControlField
        label={POPULATION_LAYER_LABEL}
        info={POPULATION_LAYER_INFO}
        ariaLabel={POPULATION_LAYER_LABEL}
        options={POPULATION_LAYER_OPTIONS}
        value={populationLayer}
        onValueChange={onPopulationLayerChange}
      />
      {populationLayer === 'wealth' ? (
        <SelectField
          label={WEALTH_GROUP_LABEL}
          info={WEALTH_GROUP_INFO}
          options={WEALTH_GROUP_OPTIONS}
          value={wealthGroup}
          onValueChange={onWealthGroupChange}
        />
      ) : (
        <SelectField
          label={DEMOGRAPHIC_GROUP_LABEL}
          info={RISK_POPULATION_GROUP_INFO}
          options={DEMOGRAPHIC_GROUP_OPTIONS}
          value={populationGroup}
          onValueChange={onPopulationGroupChange}
        />
      )}
      <SelectField
        label={RISK_METRIC_LABEL}
        info={RISK_METRIC_INFO}
        options={POPULATION_RISK_METRIC_OPTIONS}
        value={riskMetric}
        onValueChange={onRiskMetricChange}
      />
    </>
  );
}
