import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useSocialFacilitiesLayerControls } from '@/pages/national/risk/social-infrastructure/socialFacilitiesAtoms';
import {
  SOCIAL_FACILITIES_DESCRIPTION,
  SOCIAL_FACILITIES_TITLE,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { SocialFacilitiesFields } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesFields';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/**
 * Facility Damage card. Facility type and flood RP are shared with Disrupted
 * Access (flood is implicit — river flood only). Metric and damage threshold
 * are Facilities-only. The return-period curve and threshold chart select
 * Damaged Facility Count. Fields live in `SocialFacilitiesFields`, shared
 * with the Overview controls panel.
 */
export function SocialFacilitiesCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.socialFacilities);
  const { facilityType, setFacilityType, floodScenario, setFloodScenario } =
    useSocialInfrastructureScenarioControls();
  const { metric, setMetric, damageThreshold, setDamageThreshold } =
    useSocialFacilitiesLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={SOCIAL_FACILITIES_TITLE}
      description={SOCIAL_FACILITIES_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.socialFacilities} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <SocialFacilitiesFields
            facilityType={facilityType}
            onFacilityTypeChange={setFacilityType}
            floodScenario={floodScenario}
            onFloodScenarioChange={setFloodScenario}
            metric={metric}
            onMetricChange={setMetric}
            damageThreshold={damageThreshold}
            onDamageThresholdChange={setDamageThreshold}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
