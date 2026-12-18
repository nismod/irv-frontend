import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useRiskAccessibilityLayerControls } from '@/pages/national/risk/social-infrastructure/riskAccessibilityAtoms';
import {
  RISK_ACCESSIBILITY_DESCRIPTION,
  RISK_ACCESSIBILITY_TITLE,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { RiskAccessibilityFields } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityFields';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/**
 * Disrupted Access card. Facility type is shared with Facility Damage (flood
 * is implicit — river flood only). Mode, group, disruption, and measure are
 * Accessibility-only; detail charts are the primary disruption encoding,
 * these selects remain the fallback. Measure is hidden when disruption is
 * Isolated (no published travel-time row). Fields live in
 * `RiskAccessibilityFields`, shared with the Overview controls panel.
 */
export function RiskAccessibilityCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.riskAccessibility);
  const { facilityType, setFacilityType } = useSocialInfrastructureScenarioControls();
  const {
    travelMode,
    setTravelMode,
    populationGroup,
    setPopulationGroup,
    disruptionType,
    setDisruptionType,
    measure,
    setMeasure,
  } = useRiskAccessibilityLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={RISK_ACCESSIBILITY_TITLE}
      description={RISK_ACCESSIBILITY_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.riskAccessibility} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RiskAccessibilityFields
            facilityType={facilityType}
            onFacilityTypeChange={setFacilityType}
            travelMode={travelMode}
            onTravelModeChange={setTravelMode}
            populationGroup={populationGroup}
            onPopulationGroupChange={setPopulationGroup}
            disruptionType={disruptionType}
            onDisruptionTypeChange={setDisruptionType}
            measure={measure}
            onMeasureChange={setMeasure}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
