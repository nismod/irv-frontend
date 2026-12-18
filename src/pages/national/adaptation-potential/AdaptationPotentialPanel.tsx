import { DrawerSection } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSection';
import { DrawerSectionSeparator } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSectionSeparator';

import {
  FLOOD_PROTECTION_DESCRIPTION,
  FLOOD_PROTECTION_SECTION_TITLE,
  NATURE_BASED_SOLUTIONS_DESCRIPTION,
  NATURE_BASED_SOLUTIONS_SECTION_TITLE,
} from '@/pages/national/adaptation-potential/AdaptationPotentialPanelCopy';
import { ExistingFloodProtectionCard } from '@/pages/national/adaptation-potential/existing-flood-protection/ExistingFloodProtectionCard';
import { MangrovesCard } from '@/pages/national/adaptation-potential/mangroves/MangrovesCard';
import { RiverCatchmentRestorationCard } from '@/pages/national/adaptation-potential/river-catchment-restoration/RiverCatchmentRestorationCard';
import { RiverNetworkContextCard } from '@/pages/national/adaptation-potential/river-network-context/RiverNetworkContextCard';
import { SlopeVegetationCard } from '@/pages/national/adaptation-potential/slope-vegetation/SlopeVegetationCard';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import {
  nationalLayerCardChrome,
  type NationalStageCardChrome,
} from '@/pages/national/stage/nationalStageLayers';

/**
 * Adaptation Potential layer cards in two named sections.
 * Opening a card marks that layer visible. Only one Adaptation Potential layer can be on.
 * NBS and Flood Protection cards draw on the map.
 */
export function AdaptationPotentialPanel({ chrome }: { chrome: NationalStageCardChrome }) {
  const slopeVegetation = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.slopeVegetation);
  const mangroves = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.mangroves);
  const riverCatchment = nationalLayerCardChrome(
    chrome,
    NATIONAL_LAYER_IDS.riverCatchmentRestoration,
  );
  const existingFloodProtection = nationalLayerCardChrome(
    chrome,
    NATIONAL_LAYER_IDS.existingFloodProtection,
  );
  const riverNetwork = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.riverNetworkContext);
  return (
    <>
      <DrawerSection
        title={NATURE_BASED_SOLUTIONS_SECTION_TITLE}
        description={NATURE_BASED_SOLUTIONS_DESCRIPTION}
      >
        <SlopeVegetationCard
          legend={slopeVegetation.legend}
          busy={slopeVegetation.busy}
          error={slopeVegetation.error}
        />
        <MangrovesCard legend={mangroves.legend} busy={mangroves.busy} error={mangroves.error} />
        <RiverCatchmentRestorationCard
          legend={riverCatchment.legend}
          busy={riverCatchment.busy}
          error={riverCatchment.error}
        />
      </DrawerSection>
      <DrawerSectionSeparator />
      <DrawerSection
        title={FLOOD_PROTECTION_SECTION_TITLE}
        description={FLOOD_PROTECTION_DESCRIPTION}
      >
        <ExistingFloodProtectionCard
          legend={existingFloodProtection.legend}
          busy={existingFloodProtection.busy}
          error={existingFloodProtection.error}
        />
        <RiverNetworkContextCard
          legend={riverNetwork.legend}
          busy={riverNetwork.busy}
          error={riverNetwork.error}
        />
      </DrawerSection>
    </>
  );
}
