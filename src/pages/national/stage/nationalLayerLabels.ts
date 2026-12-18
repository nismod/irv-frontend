import { DRY_PROOFING_TITLE } from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingCopy';
import { FLOOD_PROTECTION_TITLE } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import { RELOCATION_TITLE } from '@/pages/national/adaptation-outcomes/relocation/relocationCopy';
import { EXISTING_FLOOD_PROTECTION_TITLE } from '@/pages/national/adaptation-potential/existing-flood-protection/existingFloodProtectionCopy';
import { MANGROVES_TITLE } from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import { RIVER_CATCHMENT_RESTORATION_TITLE } from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationCopy';
import { RIVER_NETWORK_CONTEXT_TITLE } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';
import { SLOPE_VEGETATION_TITLE } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import {
  NATIONAL_LAYER_IDS,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';
import { CAPITAL_STOCK_TITLE } from '@/pages/national/exposure/capital-stock/capitalStockCopy';
import { EDUCATIONAL_FACILITIES_TITLE } from '@/pages/national/exposure/educational-facilities/educationalFacilitiesCopy';
import { HEALTHCARE_FACILITIES_TITLE } from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesCopy';
import { POPULATION_TITLE } from '@/pages/national/exposure/population/populationCopy';
import { POWER_TITLE } from '@/pages/national/exposure/power/powerCopy';
import { RAIL_TITLE } from '@/pages/national/exposure/rail/railCopy';
import { ROADS_TITLE } from '@/pages/national/exposure/roads/roadsCopy';
import { RIVER_FLOODING_TITLE } from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { TROPICAL_CYCLONE_WIND_TITLE } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { RISK_CAPITAL_STOCK_TITLE } from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { DIRECT_DAMAGE_TITLE } from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { INDIRECT_IMPACTS_TITLE } from '@/pages/national/risk/infrastructure-network/indirectImpactsCopy';
import { RISK_POPULATION_TITLE } from '@/pages/national/risk/population/riskPopulationCopy';
import { RISK_ACCESSIBILITY_TITLE } from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { SOCIAL_FACILITIES_TITLE } from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { ACCESSIBILITY_TITLE } from '@/pages/national/vulnerability/accessibility/accessibilityCopy';
import { RELATIVE_WEALTH_INDEX_TITLE } from '@/pages/national/vulnerability/relative-wealth-index/relativeWealthIndexCopy';
import { WEALTH_DISTRIBUTION_TITLE } from '@/pages/national/vulnerability/wealth-distribution/wealthDistributionCopy';

/** Layer id → card title for registered stage layers. */
export const NATIONAL_LAYER_LABELS: Partial<Record<NationalLayerId, string>> = {
  [NATIONAL_LAYER_IDS.riverFlooding]: RIVER_FLOODING_TITLE,
  [NATIONAL_LAYER_IDS.tropicalCycloneWind]: TROPICAL_CYCLONE_WIND_TITLE,
  [NATIONAL_LAYER_IDS.population]: POPULATION_TITLE,
  [NATIONAL_LAYER_IDS.capitalStock]: CAPITAL_STOCK_TITLE,
  [NATIONAL_LAYER_IDS.roads]: ROADS_TITLE,
  [NATIONAL_LAYER_IDS.rail]: RAIL_TITLE,
  [NATIONAL_LAYER_IDS.power]: POWER_TITLE,
  [NATIONAL_LAYER_IDS.healthcareFacilities]: HEALTHCARE_FACILITIES_TITLE,
  [NATIONAL_LAYER_IDS.educationalFacilities]: EDUCATIONAL_FACILITIES_TITLE,
  [NATIONAL_LAYER_IDS.relativeWealthIndex]: RELATIVE_WEALTH_INDEX_TITLE,
  [NATIONAL_LAYER_IDS.wealthDistribution]: WEALTH_DISTRIBUTION_TITLE,
  [NATIONAL_LAYER_IDS.accessibility]: ACCESSIBILITY_TITLE,
  [NATIONAL_LAYER_IDS.riskPopulation]: RISK_POPULATION_TITLE,
  [NATIONAL_LAYER_IDS.riskCapitalStock]: RISK_CAPITAL_STOCK_TITLE,
  [NATIONAL_LAYER_IDS.directDamage]: DIRECT_DAMAGE_TITLE,
  [NATIONAL_LAYER_IDS.indirectImpacts]: INDIRECT_IMPACTS_TITLE,
  [NATIONAL_LAYER_IDS.socialFacilities]: SOCIAL_FACILITIES_TITLE,
  [NATIONAL_LAYER_IDS.riskAccessibility]: RISK_ACCESSIBILITY_TITLE,
  [NATIONAL_LAYER_IDS.slopeVegetation]: SLOPE_VEGETATION_TITLE,
  [NATIONAL_LAYER_IDS.mangroves]: MANGROVES_TITLE,
  [NATIONAL_LAYER_IDS.riverCatchmentRestoration]: RIVER_CATCHMENT_RESTORATION_TITLE,
  [NATIONAL_LAYER_IDS.existingFloodProtection]: EXISTING_FLOOD_PROTECTION_TITLE,
  [NATIONAL_LAYER_IDS.riverNetworkContext]: RIVER_NETWORK_CONTEXT_TITLE,
  [NATIONAL_LAYER_IDS.dryProofing]: DRY_PROOFING_TITLE,
  [NATIONAL_LAYER_IDS.floodProtection]: FLOOD_PROTECTION_TITLE,
  [NATIONAL_LAYER_IDS.relocation]: RELOCATION_TITLE,
};
