import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';
import { NumericInputField } from '@/lib/mukhda/components/bespoke/input/NumericInputField';

import { AppraisalParametersFields } from '@/pages/national/adaptation-outcomes/appraisal-parameters/AppraisalParametersFields';
import { useDryProofingLayerControls } from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingAtoms';
import {
  DRY_PROOFING_DESCRIPTION,
  DRY_PROOFING_TITLE,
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
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/** Metric and appraisal session is drawer-wide; only unit cost is local. */
export function DryProofingCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.dryProofing);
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
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={DRY_PROOFING_TITLE}
      description={DRY_PROOFING_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.dryProofing} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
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
        </ExpandableCardSections.Section>
        <ExpandableCardSections.Section>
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
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
