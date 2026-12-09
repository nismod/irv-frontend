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
import type { NationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';
import type { AbsolutePercentageMode } from '@/pages/national/shared/controls/absolutePercentage';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { RoadClass } from '@/pages/national/shared/controls/roadClass';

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
};
