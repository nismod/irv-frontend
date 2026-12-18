import type { ComponentType, ReactNode } from 'react';

import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import { DryProofingDetailPanel } from '@/pages/national/adaptation-outcomes/dry-proofing/DryProofingDetailPanel';
import { FloodProtectionDetailPanel } from '@/pages/national/adaptation-outcomes/flood-protection/FloodProtectionDetailPanel';
import { RelocationDetailPanel } from '@/pages/national/adaptation-outcomes/relocation/RelocationDetailPanel';
import {
  useDryProofingFill,
  useOutcomesFloodProtectionFill,
  useRelocationFill,
} from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import { ExistingFloodProtectionDetailPanel } from '@/pages/national/adaptation-potential/existing-flood-protection/ExistingFloodProtectionDetailPanel';
import {
  useFloodProtectionFill,
  useRiverNetworkFill,
} from '@/pages/national/adaptation-potential/flood/useFloodFill';
import { MangrovesDetailPanel } from '@/pages/national/adaptation-potential/mangroves/MangrovesDetailPanel';
import {
  useMangrovesFill,
  useRiverCatchmentFill,
  useSlopeVegetationFill,
} from '@/pages/national/adaptation-potential/nbs/useNbsFill';
import { RiverCatchmentRestorationDetailPanel } from '@/pages/national/adaptation-potential/river-catchment-restoration/RiverCatchmentRestorationDetailPanel';
import { RiverNetworkContextDetailPanel } from '@/pages/national/adaptation-potential/river-network-context/RiverNetworkContextDetailPanel';
import { SlopeVegetationDetailPanel } from '@/pages/national/adaptation-potential/slope-vegetation/SlopeVegetationDetailPanel';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';
import { CapitalStockDetailPanel } from '@/pages/national/exposure/capital-stock/CapitalStockDetailPanel';
import { useCapitalStockFill } from '@/pages/national/exposure/capital-stock/useCapitalStockFill';
import { EducationalFacilitiesDetailPanel } from '@/pages/national/exposure/educational-facilities/EducationalFacilitiesDetailPanel';
import {
  useEducationalFacilitiesFill,
  useHealthcareFacilitiesFill,
} from '@/pages/national/exposure/facility/useFacilityFill';
import { HealthcareFacilitiesDetailPanel } from '@/pages/national/exposure/healthcare-facilities/HealthcareFacilitiesDetailPanel';
import { usePowerFill, useRailFill } from '@/pages/national/exposure/network/useNetworkFill';
import { PopulationDetailPanel } from '@/pages/national/exposure/population/PopulationDetailPanel';
import { usePopulationFill } from '@/pages/national/exposure/population/usePopulationFill';
import { PowerDetailPanel } from '@/pages/national/exposure/power/PowerDetailPanel';
import { RailDetailPanel } from '@/pages/national/exposure/rail/RailDetailPanel';
import { RoadsDetailPanel } from '@/pages/national/exposure/roads/RoadsDetailPanel';
import { useRoadsFill } from '@/pages/national/exposure/roads/useRoadsFill';
import { RiverFloodingDetailPanel } from '@/pages/national/hazard/river-flooding/RiverFloodingDetailPanel';
import { useRiverFloodingFill } from '@/pages/national/hazard/river-flooding/useRiverFloodingFill';
import { TropicalCycloneWindDetailPanel } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindDetailPanel';
import { useTropicalCycloneWindFill } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindFill';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { RiskCapitalStockDetailPanel } from '@/pages/national/risk/capital-stock/RiskCapitalStockDetailPanel';
import { useRiskCapitalStockFill } from '@/pages/national/risk/capital-stock/useRiskCapitalStockFill';
import { DirectDamageDetailPanel } from '@/pages/national/risk/infrastructure-network/DirectDamageDetailPanel';
import { useDirectDamageFill } from '@/pages/national/risk/infrastructure-network/useDirectDamageFill';
import { RiskPopulationDetailPanel } from '@/pages/national/risk/population/RiskPopulationDetailPanel';
import { useRiskPopulationFill } from '@/pages/national/risk/population/useRiskPopulationFill';
import { RiskAccessibilityDetailPanel } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityDetailPanel';
import { SocialFacilitiesDetailPanel } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesDetailPanel';
import { useRiskAccessibilityFill } from '@/pages/national/risk/social-infrastructure/useRiskAccessibilityFill';
import { useSocialFacilitiesFill } from '@/pages/national/risk/social-infrastructure/useSocialFacilitiesFill';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';
import { AccessibilityDetailPanel } from '@/pages/national/vulnerability/accessibility/AccessibilityDetailPanel';
import { useAccessibilityFill } from '@/pages/national/vulnerability/accessibility/useAccessibilityFill';
import { RelativeWealthIndexDetailPanel } from '@/pages/national/vulnerability/relative-wealth-index/RelativeWealthIndexDetailPanel';
import { useRelativeWealthIndexFill } from '@/pages/national/vulnerability/relative-wealth-index/useRelativeWealthIndexFill';
import { useWealthDistributionFill } from '@/pages/national/vulnerability/wealth-distribution/useWealthDistributionFill';
import { WealthDistributionDetailPanel } from '@/pages/national/vulnerability/wealth-distribution/WealthDistributionDetailPanel';

/**
 * Overlay layer that paints a choropleth and an opaque pane.
 * Excludes Indirect Impacts (card-only placeholder; no fill).
 */
export type NationalStageLayerId = Exclude<
  NationalLayerId,
  typeof NATIONAL_LAYER_IDS.indirectImpacts
>;

/**
 * Choropleth encoding the stage reads from every overlay fill.
 * `sliceLabel` is the color-legend measure, the default map hover/callout
 * measure, and the typical ranking title. Optional `mapMeasureTitle`
 * replaces `sliceLabel` on hover/callout only.
 */
export type NationalStageFill = {
  data: readonly NationalAdminRow[];
  scale: ContinuousColorScale | null;
  sliceLabel: string;
  mapMeasureTitle?: string;
  sizeLegendLabel: string;
  mapLegendUnit?: string;
  isPercentage?: boolean;
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

export type NationalStageLayer = {
  id: NationalStageLayerId;
  useFill: (iso3: NationalIso3) => NationalStageFill;
  DetailPanel: ComponentType<{ iso3: NationalIso3 }>;
};

/** Legend, busy, and error for one layer card. */
export type NationalLayerCardChrome = {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
};

/** Card chrome keyed by overlay layer id. */
export type NationalStageCardChrome = Partial<Record<NationalLayerId, NationalLayerCardChrome>>;

/** Overlay layers that paint a map fill and an opaque pane. */
export const NATIONAL_STAGE_LAYERS: readonly NationalStageLayer[] = [
  {
    id: NATIONAL_LAYER_IDS.riverFlooding,
    useFill: useRiverFloodingFill,
    DetailPanel: RiverFloodingDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.tropicalCycloneWind,
    useFill: useTropicalCycloneWindFill,
    DetailPanel: TropicalCycloneWindDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.population,
    useFill: usePopulationFill,
    DetailPanel: PopulationDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.capitalStock,
    useFill: useCapitalStockFill,
    DetailPanel: CapitalStockDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.roads,
    useFill: useRoadsFill,
    DetailPanel: RoadsDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.rail,
    useFill: useRailFill,
    DetailPanel: RailDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.power,
    useFill: usePowerFill,
    DetailPanel: PowerDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.healthcareFacilities,
    useFill: useHealthcareFacilitiesFill,
    DetailPanel: HealthcareFacilitiesDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.educationalFacilities,
    useFill: useEducationalFacilitiesFill,
    DetailPanel: EducationalFacilitiesDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.relativeWealthIndex,
    useFill: useRelativeWealthIndexFill,
    DetailPanel: RelativeWealthIndexDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.wealthDistribution,
    useFill: useWealthDistributionFill,
    DetailPanel: WealthDistributionDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.accessibility,
    useFill: useAccessibilityFill,
    DetailPanel: AccessibilityDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.riskPopulation,
    useFill: useRiskPopulationFill,
    DetailPanel: RiskPopulationDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.riskCapitalStock,
    useFill: useRiskCapitalStockFill,
    DetailPanel: RiskCapitalStockDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.directDamage,
    useFill: useDirectDamageFill,
    DetailPanel: DirectDamageDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.socialFacilities,
    useFill: useSocialFacilitiesFill,
    DetailPanel: SocialFacilitiesDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.riskAccessibility,
    useFill: useRiskAccessibilityFill,
    DetailPanel: RiskAccessibilityDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.slopeVegetation,
    useFill: useSlopeVegetationFill,
    DetailPanel: SlopeVegetationDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.mangroves,
    useFill: useMangrovesFill,
    DetailPanel: MangrovesDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.riverCatchmentRestoration,
    useFill: useRiverCatchmentFill,
    DetailPanel: RiverCatchmentRestorationDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.existingFloodProtection,
    useFill: useFloodProtectionFill,
    DetailPanel: ExistingFloodProtectionDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.riverNetworkContext,
    useFill: useRiverNetworkFill,
    DetailPanel: RiverNetworkContextDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.dryProofing,
    useFill: useDryProofingFill,
    DetailPanel: DryProofingDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.floodProtection,
    useFill: useOutcomesFloodProtectionFill,
    DetailPanel: FloodProtectionDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.relocation,
    useFill: useRelocationFill,
    DetailPanel: RelocationDetailPanel,
  },
];

export type NationalStageFills = Record<NationalStageLayerId, NationalStageFill>;

/**
 * Every overlay fill, same length every render.
 * `NATIONAL_STAGE_LAYERS` is a module constant — hook count cannot change.
 */
export function useNationalStageFills(iso3: NationalIso3): NationalStageFills {
  const fills = {} as NationalStageFills;
  for (const layer of NATIONAL_STAGE_LAYERS) {
    fills[layer.id] = layer.useFill(iso3);
  }
  return fills;
}

export function nationalStageLayerById(id: NationalLayerId | null): NationalStageLayer | undefined {
  if (id == null) {
    return undefined;
  }
  return NATIONAL_STAGE_LAYERS.find((layer) => layer.id === id);
}

export function nationalLayerCardChrome(
  chrome: NationalStageCardChrome,
  id: NationalLayerId,
): NationalLayerCardChrome {
  return chrome[id] ?? {};
}
