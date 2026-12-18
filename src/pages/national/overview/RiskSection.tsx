import { StagePanelGrid } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StagePanelGrid';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { LayerIntro } from '@/pages/national/overview/LayerIntro';
import {
  RISK_CAPITAL_STOCK_DESCRIPTION,
  RISK_CAPITAL_STOCK_TITLE,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { RiskCapitalStockOverview } from '@/pages/national/risk/capital-stock/RiskCapitalStockOverview';
import {
  DIRECT_DAMAGE_DESCRIPTION,
  DIRECT_DAMAGE_TITLE,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { DirectDamageOverview } from '@/pages/national/risk/infrastructure-network/DirectDamageOverview';
import {
  RISK_POPULATION_DESCRIPTION,
  RISK_POPULATION_TITLE,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { RiskPopulationOverview } from '@/pages/national/risk/population/RiskPopulationOverview';
import {
  RISK_ACCESSIBILITY_DESCRIPTION,
  RISK_ACCESSIBILITY_TITLE,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { RiskAccessibilityOverview } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityOverview';
import {
  SOCIAL_FACILITIES_DESCRIPTION,
  SOCIAL_FACILITIES_TITLE,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { SocialFacilitiesOverview } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesOverview';

/** Combined hazard–exposure–vulnerability impacts for the country. */
export function RiskSection({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <StagePanelGrid>
      <LayerIntro
        title={RISK_POPULATION_TITLE}
        description={RISK_POPULATION_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.riskPopulation}
      />
      <RiskPopulationOverview iso3={iso3} />
      <LayerIntro
        follow
        title={RISK_CAPITAL_STOCK_TITLE}
        description={RISK_CAPITAL_STOCK_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.riskCapitalStock}
      />
      <RiskCapitalStockOverview iso3={iso3} />
      <LayerIntro
        follow
        title={DIRECT_DAMAGE_TITLE}
        description={DIRECT_DAMAGE_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.directDamage}
      />
      <DirectDamageOverview iso3={iso3} />
      <LayerIntro
        follow
        title={SOCIAL_FACILITIES_TITLE}
        description={SOCIAL_FACILITIES_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.socialFacilities}
      />
      <SocialFacilitiesOverview iso3={iso3} />
      <LayerIntro
        follow
        title={RISK_ACCESSIBILITY_TITLE}
        description={RISK_ACCESSIBILITY_DESCRIPTION}
        layerId={NATIONAL_LAYER_IDS.riskAccessibility}
      />
      <RiskAccessibilityOverview iso3={iso3} />
    </StagePanelGrid>
  );
}
