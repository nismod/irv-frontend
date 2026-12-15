import { NumericInputField } from '@/lib/mukhda/components/bespoke/input/NumericInputField';

import { AppraisalParametersFields } from '@/pages/national/adaptation-outcomes/appraisal-parameters/AppraisalParametersFields';
import { useDryProofingLayerControls } from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingAtoms';
import {
  UNIT_COST_INFO,
  UNIT_COST_LABEL,
} from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingCopy';
import { useOutcomeDisplayControls } from '@/pages/national/adaptation-outcomes/outcome-display/outcomeDisplayAtoms';
import { OutcomeMetricFields } from '@/pages/national/adaptation-outcomes/outcome-metric/OutcomeMetricFields';
import {
  COST_BENEFIT_PARAMETERS_TITLE,
  PLOT_SUBNATIONAL_METRICS_TITLE,
} from '@/pages/national/adaptation-outcomes/parameter-group/parameterGroupCopy';
import { ParameterGroupTitle } from '@/pages/national/adaptation-outcomes/parameter-group/ParameterGroupTitle';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview dry-proofing controls — same field groups as `DryProofingCard`
 * (unit cost + appraisal, then plot metrics). Metric / appraisal jotai is
 * shared across Outcomes scenarios, same as the drawer.
 */
export function DryProofingControlsPanel() {
  const { unitCost, setUnitCost } = useDryProofingLayerControls();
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
      ariaLabel="Dry-proofing adaptation controls"
      className="gap-(--muk-size-space-base)"
    >
      <div className="flex flex-col gap-(--muk-size-space-sm)">
        <ParameterGroupTitle>{COST_BENEFIT_PARAMETERS_TITLE}</ParameterGroupTitle>
        <NumericInputField
          label={UNIT_COST_LABEL}
          info={UNIT_COST_INFO}
          value={unitCost}
          onValueChange={setUnitCost}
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
