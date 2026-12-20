import { DrawerCardStack } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerCardStack';

import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { RiverFloodingCard } from '@/pages/national/hazard/river-flooding/RiverFloodingCard';
import { TropicalCycloneWindCard } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindCard';
import {
  nationalLayerCardChrome,
  type NationalStageCardChrome,
} from '@/pages/national/stage/nationalStageLayers';

/**
 * Hazard layer cards. Opening a card marks that layer visible.
 * Each card that paints owns its legend.
 */
export function HazardPanel({ chrome }: { chrome: NationalStageCardChrome }) {
  const riverFlooding = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.riverFlooding);
  const tropicalCycloneWind = nationalLayerCardChrome(
    chrome,
    NATIONAL_LAYER_IDS.tropicalCycloneWind,
  );
  return (
    <DrawerCardStack>
      <RiverFloodingCard
        legend={riverFlooding.legend}
        busy={riverFlooding.busy}
        error={riverFlooding.error}
      />
      <TropicalCycloneWindCard
        legend={tropicalCycloneWind.legend}
        busy={tropicalCycloneWind.busy}
        error={tropicalCycloneWind.error}
      />
    </DrawerCardStack>
  );
}
