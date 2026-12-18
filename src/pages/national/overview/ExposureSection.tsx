import { StagePanelGrid } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StagePanelGrid';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import {
  CAPITAL_STOCK_DESCRIPTION,
  CAPITAL_STOCK_TITLE,
} from '@/pages/national/exposure/capital-stock/capitalStockCopy';
import { CapitalStockOverview } from '@/pages/national/exposure/capital-stock/CapitalStockOverview';
import {
  EDUCATIONAL_FACILITIES_DESCRIPTION,
  EDUCATIONAL_FACILITIES_TITLE,
} from '@/pages/national/exposure/educational-facilities/educationalFacilitiesCopy';
import { EducationalFacilitiesOverview } from '@/pages/national/exposure/educational-facilities/EducationalFacilitiesOverview';
import {
  HEALTHCARE_FACILITIES_DESCRIPTION,
  HEALTHCARE_FACILITIES_TITLE,
} from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesCopy';
import { HealthcareFacilitiesOverview } from '@/pages/national/exposure/healthcare-facilities/HealthcareFacilitiesOverview';
import {
  POPULATION_DESCRIPTION,
  POPULATION_TITLE,
} from '@/pages/national/exposure/population/populationCopy';
import { PopulationOverview } from '@/pages/national/exposure/population/PopulationOverview';
import { POWER_DESCRIPTION, POWER_TITLE } from '@/pages/national/exposure/power/powerCopy';
import { PowerOverview } from '@/pages/national/exposure/power/PowerOverview';
import { RAIL_DESCRIPTION, RAIL_TITLE } from '@/pages/national/exposure/rail/railCopy';
import { RailOverview } from '@/pages/national/exposure/rail/RailOverview';
import { ROADS_DESCRIPTION, ROADS_TITLE } from '@/pages/national/exposure/roads/roadsCopy';
import { RoadsOverview } from '@/pages/national/exposure/roads/RoadsOverview';
import { LayerIntro } from '@/pages/national/overview/LayerIntro';

/**
 * People, capital, roads, rail, power, healthcare, and educational facilities.
 * One `LayerIntro` + Overview block per layer, each deep-linking its own layer
 * id. Profiles use the same slot as the hazard profile. A chart beside a
 * profile takes the leftover width.
 */
export function ExposureSection({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <StagePanelGrid>
      <LayerIntro
        title={POPULATION_TITLE}
        description={POPULATION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.population}
      />
      <PopulationOverview iso3={iso3} />
      <LayerIntro
        follow
        title={CAPITAL_STOCK_TITLE}
        description={CAPITAL_STOCK_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.capitalStock}
      />
      <CapitalStockOverview iso3={iso3} />
      <LayerIntro
        follow
        title={ROADS_TITLE}
        description={ROADS_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.roads}
      />
      <RoadsOverview iso3={iso3} />
      <LayerIntro
        follow
        title={RAIL_TITLE}
        description={RAIL_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.rail}
      />
      <RailOverview iso3={iso3} />
      <LayerIntro
        follow
        title={POWER_TITLE}
        description={POWER_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.power}
      />
      <PowerOverview iso3={iso3} />
      <LayerIntro
        follow
        title={HEALTHCARE_FACILITIES_TITLE}
        description={HEALTHCARE_FACILITIES_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.healthcareFacilities}
      />
      <HealthcareFacilitiesOverview iso3={iso3} />
      <LayerIntro
        follow
        title={EDUCATIONAL_FACILITIES_TITLE}
        description={EDUCATIONAL_FACILITIES_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.educationalFacilities}
      />
      <EducationalFacilitiesOverview iso3={iso3} />
    </StagePanelGrid>
  );
}
