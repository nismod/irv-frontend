import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';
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
  RELOCATION_DESCRIPTION,
  RELOCATION_TITLE,
  URBANISATION_THRESHOLD_INFO,
  URBANISATION_THRESHOLD_LABEL,
} from '@/pages/national/adaptation-outcomes/relocation/relocationCopy';
import { URBANISATION_THRESHOLD_OPTIONS } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/** Metric and appraisal session is drawer-wide; urbanisation and cost multiplier are local. */
export function RelocationCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.relocation);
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
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={RELOCATION_TITLE}
      description={RELOCATION_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.relocation} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <ParameterGroupTitle>{ADAPTATION_PARAMETERS_TITLE}</ParameterGroupTitle>
          <SelectField
            label={URBANISATION_THRESHOLD_LABEL}
            info={URBANISATION_THRESHOLD_INFO}
            options={URBANISATION_THRESHOLD_OPTIONS}
            value={urbanisation}
            onValueChange={(value) => setUrbanisation(value)}
          />
        </ExpandableCardSections.Section>
        <ExpandableCardSections.Section>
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
