import { DrawerCardStack } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerCardStack';

import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { CapitalStockCard } from '@/pages/national/exposure/capital-stock/CapitalStockCard';
import { EducationalFacilitiesCard } from '@/pages/national/exposure/educational-facilities/EducationalFacilitiesCard';
import { HealthcareFacilitiesCard } from '@/pages/national/exposure/healthcare-facilities/HealthcareFacilitiesCard';
import { PopulationCard } from '@/pages/national/exposure/population/PopulationCard';
import { PowerCard } from '@/pages/national/exposure/power/PowerCard';
import { RailCard } from '@/pages/national/exposure/rail/RailCard';
import { RoadsCard } from '@/pages/national/exposure/roads/RoadsCard';
import {
  nationalLayerCardChrome,
  type NationalStageCardChrome,
} from '@/pages/national/stage/nationalStageLayers';

/**
 * Exposure layer cards. Opening a card marks that layer visible.
 * Each card that paints owns its legend.
 */
export function ExposurePanel({ chrome }: { chrome: NationalStageCardChrome }) {
  const population = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.population);
  const capitalStock = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.capitalStock);
  const roads = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.roads);
  const rail = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.rail);
  const power = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.power);
  const healthcare = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.healthcareFacilities);
  const educational = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.educationalFacilities);
  return (
    <DrawerCardStack>
      <PopulationCard legend={population.legend} busy={population.busy} error={population.error} />
      <CapitalStockCard
        legend={capitalStock.legend}
        busy={capitalStock.busy}
        error={capitalStock.error}
      />
      <RoadsCard legend={roads.legend} busy={roads.busy} error={roads.error} />
      <RailCard legend={rail.legend} busy={rail.busy} error={rail.error} />
      <PowerCard legend={power.legend} busy={power.busy} error={power.error} />
      <HealthcareFacilitiesCard
        legend={healthcare.legend}
        busy={healthcare.busy}
        error={healthcare.error}
      />
      <EducationalFacilitiesCard
        legend={educational.legend}
        busy={educational.busy}
        error={educational.error}
      />
    </DrawerCardStack>
  );
}
