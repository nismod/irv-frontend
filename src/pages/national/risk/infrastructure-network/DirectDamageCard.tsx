import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useDirectDamageLayerControls } from '@/pages/national/risk/infrastructure-network/directDamageAtoms';
import {
  DIRECT_DAMAGE_DESCRIPTION,
  DIRECT_DAMAGE_TITLE,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { DirectDamageFields } from '@/pages/national/risk/infrastructure-network/DirectDamageFields';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/**
 * Direct Damage card. Hazard and infrastructure type are shared with
 * Indirect Impacts. Road class is Direct Damage only. Fields live in
 * `DirectDamageFields`, shared with the Overview controls panel.
 */
export function DirectDamageCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.directDamage);
  const { hazard, setHazard, infrastructureType, setInfrastructureType } =
    useInfrastructureNetworkRiskControls();
  const { roadClass, setRoadClass } = useDirectDamageLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={DIRECT_DAMAGE_TITLE}
      description={DIRECT_DAMAGE_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.directDamage} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <DirectDamageFields
            hazard={hazard}
            onHazardChange={setHazard}
            infrastructureType={infrastructureType}
            onInfrastructureTypeChange={setInfrastructureType}
            roadClass={roadClass}
            onRoadClassChange={setRoadClass}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
