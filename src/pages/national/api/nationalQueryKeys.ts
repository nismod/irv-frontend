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

/**
 * TanStack query keys for national fetches.
 * Hooks must use these so map and charts share one cache entry.
 */
export const nationalQueryKeys = {
  boundaries: (iso3: NationalIso3, level: NationalAdminLevel) =>
    ['national', 'boundaries', iso3, level] as const,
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
