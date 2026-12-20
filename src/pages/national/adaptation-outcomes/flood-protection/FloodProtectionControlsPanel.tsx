import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { DiscreteSliderField } from '@/lib/mukhda/components/bespoke/slider/DiscreteSliderField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import { AppraisalParametersFields } from '@/pages/national/adaptation-outcomes/appraisal-parameters/AppraisalParametersFields';
import { useFloodProtectionLayerControls } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionAtoms';
import {
  DESIGN_FLOOD_INFO,
  DESIGN_FLOOD_LABELS,
  DESIGN_FLOOD_PROTECTION_LABEL,
  FLOOD_PROTECTION_COST_INFO,
  FLOOD_PROTECTION_COST_LABEL,
  FLOOD_PROTECTION_COST_OPTIONS,
  URBANISATION_THRESHOLD_INFO,
  URBANISATION_THRESHOLD_LABEL,
} from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import { useOutcomeDisplayControls } from '@/pages/national/adaptation-outcomes/outcome-display/outcomeDisplayAtoms';
import { OutcomeMetricFields } from '@/pages/national/adaptation-outcomes/outcome-metric/OutcomeMetricFields';
import {
  ADAPTATION_PARAMETERS_TITLE,
  COST_BENEFIT_PARAMETERS_TITLE,
  PLOT_SUBNATIONAL_METRICS_TITLE,
} from '@/pages/national/adaptation-outcomes/parameter-group/parameterGroupCopy';
import { ParameterGroupTitle } from '@/pages/national/adaptation-outcomes/parameter-group/ParameterGroupTitle';
import { URBANISATION_THRESHOLD_OPTIONS } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import { DESIGN_FLOOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';

/**
 * Overview flood-protection controls — same field groups as
 * `FloodProtectionCard`. Metric / appraisal jotai is shared across Outcomes
 * scenarios, same as the drawer.
 */
export function FloodProtectionControlsPanel() {
  const { urbanisation, setUrbanisation, designFlood, setDesignFlood, cost, setCost } =
    useFloodProtectionLayerControls();
  const {
    metric,
    setMetric,
    benefitKind,
    setBenefitKind,
    sector,
    setSector,
    wealthGroup,
    setWealthGroup,
    discountRate,
    setDiscountRate,
    appraisalPeriod,
    setAppraisalPeriod,
  } = useOutcomeDisplayControls();

  return (
    <OverviewFigureControls
      ariaLabel="Flood-protection adaptation controls"
      className="gap-(--muk-size-space-base)"
    >
      <div className="flex flex-col gap-(--muk-size-space-sm)">
        <ParameterGroupTitle>{ADAPTATION_PARAMETERS_TITLE}</ParameterGroupTitle>
        <SelectField
          label={URBANISATION_THRESHOLD_LABEL}
          info={URBANISATION_THRESHOLD_INFO}
          options={URBANISATION_THRESHOLD_OPTIONS}
          value={urbanisation}
          onValueChange={(value) => setUrbanisation(value)}
        />
        <DiscreteSliderField
          label={DESIGN_FLOOD_PROTECTION_LABEL}
          info={DESIGN_FLOOD_INFO}
          ariaLabel={DESIGN_FLOOD_PROTECTION_LABEL}
          stepCount={DESIGN_FLOOD_YEARS.length}
          labels={DESIGN_FLOOD_LABELS}
          value={DESIGN_FLOOD_YEARS.indexOf(designFlood)}
          onValueChange={(index) => setDesignFlood(DESIGN_FLOOD_YEARS[index])}
        />
      </div>
      <div className="flex flex-col gap-(--muk-size-space-sm)">
        <ParameterGroupTitle>{COST_BENEFIT_PARAMETERS_TITLE}</ParameterGroupTitle>
        <SegmentedControlField
          label={FLOOD_PROTECTION_COST_LABEL}
          info={FLOOD_PROTECTION_COST_INFO}
          ariaLabel={FLOOD_PROTECTION_COST_LABEL}
          options={FLOOD_PROTECTION_COST_OPTIONS}
          value={cost}
          onValueChange={(value) => setCost(value)}
        />
        <AppraisalParametersFields
          discountRate={discountRate}
          onDiscountRateChange={setDiscountRate}
          appraisalPeriod={appraisalPeriod}
          onAppraisalPeriodChange={setAppraisalPeriod}
        />
      </div>
      <div className="flex flex-col gap-(--muk-size-space-sm)">
        <ParameterGroupTitle>{PLOT_SUBNATIONAL_METRICS_TITLE}</ParameterGroupTitle>
        <OutcomeMetricFields
          metric={metric}
          onMetricChange={setMetric}
          benefitKind={benefitKind}
          onBenefitKindChange={setBenefitKind}
          sector={sector}
          onSectorChange={setSector}
          wealthGroup={wealthGroup}
          onWealthGroupChange={setWealthGroup}
        />
      </div>
    </OverviewFigureControls>
  );
}
