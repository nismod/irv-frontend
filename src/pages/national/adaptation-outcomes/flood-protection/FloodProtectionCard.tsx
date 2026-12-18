import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';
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
  FLOOD_PROTECTION_DESCRIPTION,
  FLOOD_PROTECTION_TITLE,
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
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { DESIGN_FLOOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/** Metric and appraisal session is drawer-wide; urbanisation, design flood, and cost band are local. */
export function FloodProtectionCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.floodProtection);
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
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={FLOOD_PROTECTION_TITLE}
      description={FLOOD_PROTECTION_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.floodProtection} />}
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
          <DiscreteSliderField
            label={DESIGN_FLOOD_PROTECTION_LABEL}
            info={DESIGN_FLOOD_INFO}
            ariaLabel={DESIGN_FLOOD_PROTECTION_LABEL}
            stepCount={DESIGN_FLOOD_YEARS.length}
            labels={DESIGN_FLOOD_LABELS}
            value={DESIGN_FLOOD_YEARS.indexOf(designFlood)}
            onValueChange={(index) => setDesignFlood(DESIGN_FLOOD_YEARS[index])}
          />
        </ExpandableCardSections.Section>
        <ExpandableCardSections.Section>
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
