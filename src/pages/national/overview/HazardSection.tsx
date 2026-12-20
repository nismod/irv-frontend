import { StagePanelGrid } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StagePanelGrid';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import {
  RIVER_FLOODING_DESCRIPTION,
  RIVER_FLOODING_TITLE,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { RiverFloodingOverview } from '@/pages/national/hazard/river-flooding/RiverFloodingOverview';
import {
  TROPICAL_CYCLONE_WIND_DESCRIPTION,
  TROPICAL_CYCLONE_WIND_TITLE,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { TropicalCycloneWindOverview } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindOverview';
import { LayerIntro } from '@/pages/national/overview/LayerIntro';

/**
 * River flooding and tropical-cyclone wind for the country.
 * Wind with no series is one sentence.
 */
export function HazardSection({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <StagePanelGrid>
      <LayerIntro
        title={RIVER_FLOODING_TITLE}
        description={RIVER_FLOODING_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.riverFlooding}
      />
      <RiverFloodingOverview iso3={iso3} />
      <LayerIntro
        follow
        title={TROPICAL_CYCLONE_WIND_TITLE}
        description={TROPICAL_CYCLONE_WIND_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.tropicalCycloneWind}
      />
      <TropicalCycloneWindOverview iso3={iso3} />
    </StagePanelGrid>
  );
}
