import type { OutcomesScenarioDims } from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import type { OutcomesSeriesEncoding } from '@/pages/national/adaptation-outcomes/shared/outcomesSeriesEncoding';
import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import type { ImplementationApproach } from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import type { ShorelineCondition } from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import type { UrbanisationClass } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';
import type { LandUse } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import type {
  RiverFloodMetric,
  RiverFloodReturnPeriod,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import type {
  WindDisplayMode,
  WindReturnPeriod,
  WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import type { CapitalStockRiskMetric } from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import type {
  InfrastructureType,
  NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';
import type { RiskPopulationGroup } from '@/pages/national/risk/population/fetchRiskPopulation';
import type {
  PopulationLayer,
  PopulationRiskMetric,
} from '@/pages/national/risk/population/riskPopulationCopy';
import type {
  RiskAccessibilityDisruptionType,
  RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import type {
  DamageThreshold,
  SocialFacilityMetric,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import type { AbsolutePercentageMode } from '@/pages/national/shared/controls/absolutePercentage';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { FloodReturnPeriod } from '@/pages/national/shared/controls/returnPeriod';
import type { RoadClass } from '@/pages/national/shared/controls/roadClass';
import type { TravelMode } from '@/pages/national/shared/controls/travelMode';
import type { WealthGroup } from '@/pages/national/shared/controls/wealthGroups';
import type { AccessibilitySeriesMetric } from '@/pages/national/vulnerability/accessibility/accessibilityCopy';
import type { RwiMeasure } from '@/pages/national/vulnerability/relative-wealth-index/relativeWealthIndexCopy';

/**
 * TanStack query keys for national fetches.
 * Hooks must use these so map and charts share one cache entry.
 */
export const nationalQueryKeys = {
  boundaries: (iso3: NationalIso3, level: NationalAdminLevel) =>
    ['national', 'boundaries', iso3, level] as const,
  exposurePopulation: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    demographicGroup: DemographicGroup,
    displayMode: AbsolutePercentageMode,
  ) =>
    [
      'national',
      'metrics',
      'exposure',
      'population',
      iso3,
      adminLevel,
      demographicGroup,
      displayMode,
    ] as const,
  /** Absolute demographic profile for one ``adm_id`` (country ISO3 or pin). */
  exposurePopulationProfile: (iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'exposure', 'population', 'profile', iso3, admId] as const,
  exposureCapitalStock: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    sector: CapitalStockSector,
  ) => ['national', 'metrics', 'exposure', 'capital-stock', iso3, adminLevel, sector] as const,
  /** Absolute capital stock profile for one ``adm_id`` (country ISO3 or pin). */
  exposureCapitalStockProfile: (iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'exposure', 'capital-stock', 'profile', iso3, admId] as const,
  exposureRoads: (iso3: NationalIso3, adminLevel: NationalAdminLevel, roadClass: RoadClass) =>
    ['national', 'metrics', 'exposure', 'roads', iso3, adminLevel, roadClass] as const,
  /** Absolute road-length profile for one ``adm_id`` (country ISO3 or pin). */
  exposureRoadsProfile: (iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'exposure', 'roads', 'profile', iso3, admId] as const,
  exposureRail: (iso3: NationalIso3, adminLevel: NationalAdminLevel) =>
    ['national', 'metrics', 'exposure', 'rail', iso3, adminLevel] as const,
  /** Absolute rail length for one ``adm_id`` (country ISO3 or pin). */
  exposureRailProfile: (iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'exposure', 'rail', 'profile', iso3, admId] as const,
  exposurePower: (iso3: NationalIso3, adminLevel: NationalAdminLevel) =>
    ['national', 'metrics', 'exposure', 'power', iso3, adminLevel] as const,
  /** Absolute power-line length for one ``adm_id`` (country ISO3 or pin). */
  exposurePowerProfile: (iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'exposure', 'power', 'profile', iso3, admId] as const,
  exposureFacilities: (
    card: FacilityCard,
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    metric: FacilityMetric,
    demographicGroup: DemographicGroup,
  ) =>
    ['national', 'metrics', 'exposure', card, iso3, adminLevel, metric, demographicGroup] as const,
  /** Count + all per_100k rates for one ``adm_id`` (country ISO3 or pin). */
  exposureFacilitiesProfile: (card: FacilityCard, iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'exposure', card, 'profile', iso3, admId] as const,
  hazardRiverFlooding: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    returnPeriodYears: RiverFloodReturnPeriod,
    metric: RiverFloodMetric,
  ) =>
    [
      'national',
      'metrics',
      'hazard',
      'river-flooding',
      iso3,
      adminLevel,
      returnPeriodYears,
      metric,
    ] as const,
  /** Return-period ladder for one ``adm_id`` and metric (country ISO3 or pin). */
  hazardRiverFloodingLadder: (iso3: NationalIso3, admId: string, metric: RiverFloodMetric) =>
    ['national', 'metrics', 'hazard', 'river-flooding', 'ladder', iso3, admId, metric] as const,
  /** All metrics at one RP for one ``adm_id`` (country ISO3 or pin). */
  hazardRiverFloodingProfile: (
    iso3: NationalIso3,
    admId: string,
    returnPeriodYears: RiverFloodReturnPeriod,
  ) =>
    [
      'national',
      'metrics',
      'hazard',
      'river-flooding',
      'profile',
      iso3,
      admId,
      returnPeriodYears,
    ] as const,
  hazardTropicalCycloneWind: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    returnPeriodYears: WindReturnPeriod,
    windThreshold: WindThreshold,
    displayMode: WindDisplayMode,
  ) =>
    [
      'national',
      'metrics',
      'hazard',
      'tropical-cyclone-wind',
      iso3,
      adminLevel,
      returnPeriodYears,
      windThreshold,
      displayMode,
    ] as const,
  /** Return-period ladder for one ``adm_id``, threshold, and mode. */
  hazardTropicalCycloneWindLadder: (
    iso3: NationalIso3,
    admId: string,
    windThreshold: WindThreshold,
    displayMode: WindDisplayMode,
  ) =>
    [
      'national',
      'metrics',
      'hazard',
      'tropical-cyclone-wind',
      'ladder',
      iso3,
      admId,
      windThreshold,
      displayMode,
    ] as const,
  /** All thresholds at one RP × mode for one ``adm_id``. */
  hazardTropicalCycloneWindProfile: (
    iso3: NationalIso3,
    admId: string,
    returnPeriodYears: WindReturnPeriod,
    displayMode: WindDisplayMode,
  ) =>
    [
      'national',
      'metrics',
      'hazard',
      'tropical-cyclone-wind',
      'profile',
      iso3,
      admId,
      returnPeriodYears,
      displayMode,
    ] as const,
  vulnerabilityRelativeWealthIndex: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    measure: RwiMeasure,
  ) =>
    [
      'national',
      'metrics',
      'vulnerability',
      'relative-wealth-index',
      iso3,
      adminLevel,
      measure,
    ] as const,
  /** Both RWI measures for one ``adm_id`` (country ISO3 or pin). */
  vulnerabilityRelativeWealthIndexProfile: (iso3: NationalIso3, admId: string) =>
    [
      'national',
      'metrics',
      'vulnerability',
      'relative-wealth-index',
      'profile',
      iso3,
      admId,
    ] as const,
  vulnerabilityWealthDistribution: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    wealthGroup: WealthGroup,
    displayMode: AbsolutePercentageMode,
  ) =>
    [
      'national',
      'metrics',
      'vulnerability',
      'wealth-distribution',
      iso3,
      adminLevel,
      wealthGroup,
      displayMode,
    ] as const,
  /** Absolute counts for every wealth group on one ``adm_id``. */
  vulnerabilityWealthDistributionProfile: (iso3: NationalIso3, admId: string) =>
    [
      'national',
      'metrics',
      'vulnerability',
      'wealth-distribution',
      'profile',
      iso3,
      admId,
    ] as const,
  vulnerabilityAccessibility: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    facility: FacilityType,
    mode: TravelMode,
    demographicGroup: DemographicGroup,
    metric: AccessibilitySeriesMetric,
  ) =>
    [
      'national',
      'metrics',
      'vulnerability',
      'accessibility',
      iso3,
      adminLevel,
      facility,
      mode,
      demographicGroup,
      metric,
    ] as const,
  /** Facility × mode × group bag of all five metrics for one place. */
  vulnerabilityAccessibilityProfile: (iso3: NationalIso3, admId: string) =>
    ['national', 'metrics', 'vulnerability', 'accessibility', 'profile', iso3, admId] as const,
  riskPopulation: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    layer: PopulationLayer,
    group: RiskPopulationGroup,
    metric: PopulationRiskMetric,
  ) =>
    ['national', 'metrics', 'risk', 'population', iso3, adminLevel, layer, group, metric] as const,
  /**
   * Every group for one layer at one risk metric. The group dropdown is not
   * part of the key.
   */
  riskPopulationProfile: (
    iso3: NationalIso3,
    admId: string,
    layer: PopulationLayer,
    metric: PopulationRiskMetric,
  ) =>
    ['national', 'metrics', 'risk', 'population', 'profile', iso3, admId, layer, metric] as const,
  /** All flood return periods for one group. The selected RP is not in the key. */
  riskPopulationLadder: (
    iso3: NationalIso3,
    admId: string,
    layer: PopulationLayer,
    group: RiskPopulationGroup,
  ) => ['national', 'metrics', 'risk', 'population', 'ladder', iso3, admId, layer, group] as const,
  /** One sector and risk metric. Distinct from exposure capital stock. */
  riskCapitalStock: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    sector: CapitalStockSector,
    metric: CapitalStockRiskMetric,
  ) => ['national', 'metrics', 'risk', 'capital-stock', iso3, adminLevel, sector, metric] as const,
  /**
   * Every sector at one risk metric. The sector dropdown is not part of
   * the key.
   */
  riskCapitalStockProfile: (iso3: NationalIso3, admId: string, metric: CapitalStockRiskMetric) =>
    ['national', 'metrics', 'risk', 'capital-stock', 'profile', iso3, admId, metric] as const,
  /** All flood return periods for one sector. The selected RP is not in the key. */
  riskCapitalStockLadder: (iso3: NationalIso3, admId: string, sector: CapitalStockSector) =>
    ['national', 'metrics', 'risk', 'capital-stock', 'ladder', iso3, admId, sector] as const,
  /** One hazard, infrastructure type, and asset class. */
  directDamage: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    hazard: NetworkHazard,
    infrastructureType: InfrastructureType,
    assetClass: RoadClass,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'direct-damage',
      iso3,
      adminLevel,
      hazard,
      infrastructureType,
      assetClass,
    ] as const,
  /**
   * Every asset class on one admin unit. The road-class dropdown is not
   * part of the key.
   */
  directDamageProfile: (
    iso3: NationalIso3,
    admId: string,
    hazard: NetworkHazard,
    infrastructureType: InfrastructureType,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'direct-damage',
      'profile',
      iso3,
      admId,
      hazard,
      infrastructureType,
    ] as const,
  /**
   * One facility type and metric mode. Count mode keys include RP and
   * threshold; EAD leaves those null.
   */
  socialFacilities: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    infrastructureType: FacilityType,
    metric: SocialFacilityMetric,
    returnPeriodYears: FloodReturnPeriod | null,
    damageThreshold: DamageThreshold | null,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'social-facilities',
      iso3,
      adminLevel,
      infrastructureType,
      metric,
      returnPeriodYears,
      damageThreshold,
    ] as const,
  /**
   * Place readout for one facility type: EAD plus every threshold at RP.
   * Map metric is not in the key (profile is independent of choropleth mode).
   */
  socialFacilitiesProfile: (
    iso3: NationalIso3,
    admId: string,
    infrastructureType: FacilityType,
    returnPeriodYears: FloodReturnPeriod,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'social-facilities',
      'profile',
      iso3,
      admId,
      infrastructureType,
      returnPeriodYears,
    ] as const,
  /**
   * Damaged-facility counts at every flood year and threshold.
   * EAD is not in this key — that stays on the profile.
   */
  socialFacilitiesCountLadder: (
    iso3: NationalIso3,
    admId: string,
    infrastructureType: FacilityType,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'social-facilities',
      'ladder',
      iso3,
      admId,
      infrastructureType,
    ] as const,
  /** One facility, mode, group, disruption type, and measure. */
  riskAccessibility: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    infrastructureType: FacilityType,
    mode: TravelMode,
    demographicGroup: DemographicGroup,
    disruptionType: RiskAccessibilityDisruptionType,
    measure: RiskAccessibilityMeasure,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'social-accessibility',
      iso3,
      adminLevel,
      infrastructureType,
      mode,
      demographicGroup,
      disruptionType,
      measure,
    ] as const,
  /**
   * Profile for one facility, mode, and group — all five published metrics.
   * Map disruption/measure are not in the key (pane is encoding-independent).
   */
  riskAccessibilityProfile: (
    iso3: NationalIso3,
    admId: string,
    infrastructureType: FacilityType,
    mode: TravelMode,
    demographicGroup: DemographicGroup,
  ) =>
    [
      'national',
      'metrics',
      'risk',
      'social-accessibility',
      'profile',
      iso3,
      admId,
      infrastructureType,
      mode,
      demographicGroup,
    ] as const,
  /**
   * Country concentration figure (curve + CI). Baseline-only when
   * `adaptedScenario` is null; relocation needs DUC; flood-protection needs
   * DUC + design RP years.
   */
  concentration: (
    iso3: NationalIso3,
    adaptedScenario: string | null = null,
    urbanisationThresholdCode: string | null = null,
    designReturnPeriodYears: string | null = null,
  ) =>
    [
      'national',
      'metrics',
      'concentration',
      iso3,
      adaptedScenario,
      urbanisationThresholdCode,
      designReturnPeriodYears,
    ] as const,
  /**
   * One NBS card encoding. Approach is keyed only for cost; land-use /
   * shoreline are null for catchment.
   */
  nbs: (
    card: NbsCardId,
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    metric: AdaptationMetric,
    landUse: LandUse | null,
    shoreline: ShorelineCondition | null,
    approach: ImplementationApproach | null,
  ) =>
    [
      'national',
      'metrics',
      'adaptation-potential',
      card,
      iso3,
      adminLevel,
      metric,
      landUse,
      shoreline,
      approach,
    ] as const,
  /**
   * Profile for one NBS card. Catchment omits class, metric, and approach
   * (the scoreboard does not depend on them). Slope and Mangroves include
   * the class that scopes the scoreboard, the measure on the chart, and the
   * approach when that measure is cost.
   */
  nbsProfile: (
    card: NbsCardId,
    iso3: NationalIso3,
    admId: string,
    metric: AdaptationMetric | null,
    landUse: LandUse | null,
    shoreline: ShorelineCondition | null,
    approach: ImplementationApproach | null,
  ) =>
    [
      'national',
      'metrics',
      'adaptation-potential',
      card,
      'profile',
      iso3,
      admId,
      metric,
      landUse,
      shoreline,
      approach,
    ] as const,
  /**
   * Existing flood protection (FLOPROS) — fixed metric
   * ``protection_standard_mode`` on the server (no metric query param).
   * Named for the layer id; not Adaptation Outcomes ``floodProtection``.
   */
  existingFloodProtection: (iso3: NationalIso3, adminLevel: NationalAdminLevel) =>
    [
      'national',
      'metrics',
      'adaptation-potential',
      NATIONAL_LAYER_IDS.existingFloodProtection,
      iso3,
      adminLevel,
    ] as const,
  /** Thin protection-standard profile for one ``adm_id``. */
  existingFloodProtectionProfile: (iso3: NationalIso3, admId: string) =>
    [
      'national',
      'metrics',
      'adaptation-potential',
      NATIONAL_LAYER_IDS.existingFloodProtection,
      'profile',
      iso3,
      admId,
    ] as const,
  /** River length for one urbanisation class (fixed metric ``river_length``). */
  riverNetwork: (
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    urbanisation: UrbanisationClass,
  ) =>
    [
      'national',
      'metrics',
      'adaptation-potential',
      NATIONAL_LAYER_IDS.riverNetworkContext,
      iso3,
      adminLevel,
      urbanisation,
    ] as const,
  /**
   * Every urbanisation class on one admin unit. The class dropdown is not
   * part of the key.
   */
  riverNetworkProfile: (iso3: NationalIso3, admId: string) =>
    [
      'national',
      'metrics',
      'adaptation-potential',
      NATIONAL_LAYER_IDS.riverNetworkContext,
      'profile',
      iso3,
      admId,
    ] as const,
  /**
   * One adaptation-outcomes published series encoding (plus scenario dims).
   * Client-derived Metric views (cost / BCR) reuse these keys for the
   * underlying quantity / avoided series.
   */
  outcomesSeries: (
    card: OutcomesCardId,
    iso3: NationalIso3,
    adminLevel: NationalAdminLevel,
    encoding: OutcomesSeriesEncoding,
    scenario: OutcomesScenarioDims,
  ) =>
    [
      'national',
      'metrics',
      'adaptation-outcomes',
      card,
      iso3,
      adminLevel,
      encoding.metric,
      encoding.statistic,
      encoding.sector ?? null,
      encoding.wealthGroup ?? null,
      scenario.urbanisation ?? null,
      scenario.designFlood ?? null,
    ] as const,
  /** ADM0/unit stacks: cost quantity + economic/social adapted–avoided. */
  outcomesProfile: (
    card: OutcomesCardId,
    iso3: NationalIso3,
    admId: string,
    scenario: OutcomesScenarioDims,
  ) =>
    [
      'national',
      'metrics',
      'adaptation-outcomes',
      card,
      'profile',
      iso3,
      admId,
      scenario.urbanisation ?? null,
      scenario.designFlood ?? null,
    ] as const,
};
