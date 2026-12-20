import { StagePanelGrid } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StagePanelGrid';

import {
  EXISTING_FLOOD_PROTECTION_DESCRIPTION,
  EXISTING_FLOOD_PROTECTION_TITLE,
} from '@/pages/national/adaptation-potential/existing-flood-protection/existingFloodProtectionCopy';
import { ExistingFloodProtectionOverview } from '@/pages/national/adaptation-potential/existing-flood-protection/ExistingFloodProtectionOverview';
import {
  MANGROVES_DESCRIPTION,
  MANGROVES_TITLE,
} from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import { NbsOpportunityOverview } from '@/pages/national/adaptation-potential/nbs/NbsOpportunityOverview';
import {
  RIVER_CATCHMENT_RESTORATION_DESCRIPTION,
  RIVER_CATCHMENT_RESTORATION_TITLE,
} from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationCopy';
import { RiverCatchmentRestorationOverview } from '@/pages/national/adaptation-potential/river-catchment-restoration/RiverCatchmentRestorationOverview';
import {
  RIVER_NETWORK_CONTEXT_DESCRIPTION,
  RIVER_NETWORK_CONTEXT_TITLE,
} from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';
import { RiverNetworkContextOverview } from '@/pages/national/adaptation-potential/river-network-context/RiverNetworkContextOverview';
import {
  SLOPE_VEGETATION_DESCRIPTION,
  SLOPE_VEGETATION_TITLE,
} from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { LayerIntro } from '@/pages/national/overview/LayerIntro';

/**
 * Where protection exists and where restoration could reduce risk.
 * Each layer pairs an Overview controls panel (except Existing Flood
 * Protection, whose Card has no fields) with the shared `*FiguresBody` used
 * by Detail. Place charts follow the overview admin level.
 */
export function AdaptationPotentialSection({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <StagePanelGrid>
      <LayerIntro
        title={SLOPE_VEGETATION_TITLE}
        description={SLOPE_VEGETATION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.slopeVegetation}
      />
      <NbsOpportunityOverview iso3={iso3} card={NATIONAL_LAYER_IDS.slopeVegetation} />
      <LayerIntro
        follow
        title={MANGROVES_TITLE}
        description={MANGROVES_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.mangroves}
      />
      <NbsOpportunityOverview iso3={iso3} card={NATIONAL_LAYER_IDS.mangroves} />
      <LayerIntro
        follow
        title={RIVER_CATCHMENT_RESTORATION_TITLE}
        description={RIVER_CATCHMENT_RESTORATION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.riverCatchmentRestoration}
      />
      <RiverCatchmentRestorationOverview iso3={iso3} />
      <LayerIntro
        follow
        title={EXISTING_FLOOD_PROTECTION_TITLE}
        description={EXISTING_FLOOD_PROTECTION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.existingFloodProtection}
      />
      <ExistingFloodProtectionOverview iso3={iso3} />
      <LayerIntro
        follow
        title={RIVER_NETWORK_CONTEXT_TITLE}
        description={RIVER_NETWORK_CONTEXT_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.riverNetworkContext}
      />
      <RiverNetworkContextOverview iso3={iso3} />
    </StagePanelGrid>
  );
}
