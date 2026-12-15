import { NumericInputField } from '@/lib/mukhda/components/bespoke/input/NumericInputField';
import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import { AppraisalParametersFields } from '@/pages/national/adaptation-outcomes/appraisal-parameters/AppraisalParametersFields';
import { useOutcomeDisplayControls } from '@/pages/national/adaptation-outcomes/outcome-display/outcomeDisplayAtoms';
import { OutcomeMetricFields } from '@/pages/national/adaptation-outcomes/outcome-metric/OutcomeMetricFields';
import {
  ADAPTATION_PARAMETERS_TITLE,
  COST_BENEFIT_PARAMETERS_TITLE,
  PLOT_SUBNATIONAL_METRICS_TITLE,
} from '@/pages/national/adaptation-outcomes/parameter-group/parameterGroupCopy';
import { ParameterGroupTitle } from '@/pages/national/adaptation-outcomes/parameter-group/ParameterGroupTitle';
import { useRelocationLayerControls } from '@/pages/national/adaptation-outcomes/relocation/relocationAtoms';
import {
  RELOCATION_COST_INFO,
  RELOCATION_COST_LABEL,
  URBANISATION_THRESHOLD_INFO,
  URBANISATION_THRESHOLD_LABEL,
} from '@/pages/national/adaptation-outcomes/relocation/relocationCopy';
import { URBANISATION_THRESHOLD_OPTIONS } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview relocation controls — same field groups as `RelocationCard`.
 * Metric / appraisal jotai is shared across Outcomes scenarios, same as the
 * drawer.
 */
export function RelocationControlsPanel() {
  const { urbanisation, setUrbanisation, costMultiplier, setCostMultiplier } =
    useRelocationLayerControls();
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
      ariaLabel="Relocation adaptation controls"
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
      </div>
      <div className="flex flex-col gap-(--muk-size-space-sm)">
        <ParameterGroupTitle>{COST_BENEFIT_PARAMETERS_TITLE}</ParameterGroupTitle>
        <NumericInputField
          label={RELOCATION_COST_LABEL}
          info={RELOCATION_COST_INFO}
          value={costMultiplier}
          onValueChange={setCostMultiplier}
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
