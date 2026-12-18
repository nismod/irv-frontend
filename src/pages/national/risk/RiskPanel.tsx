import { DrawerSection } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSection';
import { DrawerSectionSeparator } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSectionSeparator';

import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { RiskCapitalStockCard } from '@/pages/national/risk/capital-stock/RiskCapitalStockCard';
import { InfrastructureNetworkCards } from '@/pages/national/risk/infrastructure-network/InfrastructureNetworkCards';
import { RiskPopulationCard } from '@/pages/national/risk/population/RiskPopulationCard';
import {
  INFRASTRUCTURE_NETWORKS_DESCRIPTION,
  INFRASTRUCTURE_NETWORKS_SECTION_TITLE,
  SOCIAL_INFRASTRUCTURE_DESCRIPTION,
  SOCIAL_INFRASTRUCTURE_SECTION_TITLE,
  SOCIOECONOMIC_DESCRIPTION,
  SOCIOECONOMIC_SECTION_TITLE,
} from '@/pages/national/risk/RiskPanelCopy';
import { RiskAccessibilityCard } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityCard';
import { SocialFacilitiesCard } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesCard';
import {
  nationalLayerCardChrome,
  type NationalStageCardChrome,
} from '@/pages/national/stage/nationalStageLayers';

/**
 * Risk layer cards in three named sections.
 * Opening a card marks that layer visible. Only one Risk layer can be on.
 * Population, capital stock, direct damage, facilities, and accessibility
 * draw on the map.
 */
export function RiskPanel({ chrome }: { chrome: NationalStageCardChrome }) {
  const population = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.riskPopulation);
  const capitalStock = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.riskCapitalStock);
  const directDamage = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.directDamage);
  const socialFacilities = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.socialFacilities);
  const riskAccessibility = nationalLayerCardChrome(chrome, NATIONAL_LAYER_IDS.riskAccessibility);
  return (
    <>
      <DrawerSection title={SOCIOECONOMIC_SECTION_TITLE} description={SOCIOECONOMIC_DESCRIPTION}>
        <RiskPopulationCard
          legend={population.legend}
          busy={population.busy}
          error={population.error}
        />
        <RiskCapitalStockCard
          legend={capitalStock.legend}
          busy={capitalStock.busy}
          error={capitalStock.error}
        />
      </DrawerSection>
      <DrawerSectionSeparator />
      <DrawerSection
        title={INFRASTRUCTURE_NETWORKS_SECTION_TITLE}
        description={INFRASTRUCTURE_NETWORKS_DESCRIPTION}
      >
        <InfrastructureNetworkCards
          directDamageLegend={directDamage.legend}
          directDamageBusy={directDamage.busy}
          directDamageError={directDamage.error}
        />
      </DrawerSection>
      <DrawerSectionSeparator />
      <DrawerSection
        title={SOCIAL_INFRASTRUCTURE_SECTION_TITLE}
        description={SOCIAL_INFRASTRUCTURE_DESCRIPTION}
      >
        <SocialFacilitiesCard
          legend={socialFacilities.legend}
          busy={socialFacilities.busy}
          error={socialFacilities.error}
        />
        <RiskAccessibilityCard
          legend={riskAccessibility.legend}
          busy={riskAccessibility.busy}
          error={riskAccessibility.error}
        />
      </DrawerSection>
    </>
  );
}
