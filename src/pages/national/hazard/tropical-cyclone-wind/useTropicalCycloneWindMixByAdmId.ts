import { useMemo } from 'react';

import type { RankedStackPart } from '@/lib/playfair/charts/band/stacked/buildRankedStackedBarItems';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import {
  windMixSegmentsForThreshold,
  type WindBand,
  type WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import {
  exclusiveWindBandsFromThresholds,
  WIND_BAND_LADDER,
  WIND_THRESHOLD_LADDER,
  windBandsForThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindExclusiveBands';
import {
  useTropicalCycloneWindThresholdLadder,
  type WindThresholdLadder,
} from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindThresholdLadder';
import {
  mixPartsByAdmId,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';

export type TropicalCycloneWindMixByAdmId = MixFromMetricQueries & {
  /**
   * Exclusive band values in **area (km²)** for Mix tooltips.
   * Same adm ids / bands as `partsByAdmId`; Mix captions lead with these and
   * put stack share in a muted parenthesis. When display mode is area, this
   * aliases `partsByAdmId`.
   */
  areaPartsByAdmId: ReadonlyMap<string, readonly RankedStackPart[]>;
};

/**
 * Build exclusive Mix parts for the selected cumulative threshold from a
 * threshold ladder (one display mode).
 */
function mixPartsFromLadder(
  ladder: WindThresholdLadder,
  mixBands: readonly WindBand[],
  mixSegments: readonly { id: WindBand; label: string }[],
): Map<string, readonly RankedStackPart[]> {
  const ids = new Set<string>();
  for (const threshold of WIND_THRESHOLD_LADDER) {
    for (const id of ladder.byThreshold[threshold].keys()) {
      ids.add(id);
    }
  }

  const byBand = {} as Record<WindBand, Map<string, number>>;
  for (const band of mixBands) {
    byBand[band] = new Map();
  }

  for (const id of ids) {
    const nested: Partial<Record<WindThreshold, number | null>> = {};
    for (const threshold of WIND_THRESHOLD_LADDER) {
      nested[threshold] = ladder.byThreshold[threshold].has(id)
        ? (ladder.byThreshold[threshold].get(id) ?? null)
        : null;
    }
    const bands = exclusiveWindBandsFromThresholds(nested);
    for (const band of mixBands) {
      const value = bands[band];
      if (value != null && Number.isFinite(value)) {
        byBand[band].set(id, value);
      }
    }
  }

  return mixPartsByAdmId(mixBands, mixSegments, byBand, WIND_BAND_LADDER);
}

/**
 * Category Mix parts per admin id for Tropical Cyclone Wind.
 * Fetches nested threshold series at the card RP for the **active** display
 * mode (stack paint) and always for **area** (tooltip km²). Exclusive
 * `WindBand` values mirror the profile API. Mix stacks never feed
 * `setThreshold`. `enabled` is true while Mix is allowed, not only while shown.
 *
 * Mix segment % = share of selected exposed (sums ~100%). Display-mode % on
 * Size is share of admin area — different meanings; dual tooltips keep both.
 */
export function useTropicalCycloneWindMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): TropicalCycloneWindMixByAdmId {
  const { adminLevel } = useNationalAdminLevel();
  const { returnPeriod, displayMode, threshold } = useTropicalCycloneWindLayerControls();
  const mixBands = windBandsForThreshold(threshold);
  const mixSegments = windMixSegmentsForThreshold(threshold);
  const mixEnabled = enabled && mixBands.length >= 2;

  const areaLadder = useTropicalCycloneWindThresholdLadder(
    iso3,
    adminLevel,
    returnPeriod,
    'area',
    mixEnabled,
  );
  const percentLadder = useTropicalCycloneWindThresholdLadder(
    iso3,
    adminLevel,
    returnPeriod,
    'percentage',
    mixEnabled && displayMode === 'percentage',
  );

  return useMemo(() => {
    if (!mixEnabled) {
      return {
        partsByAdmId: new Map(),
        areaPartsByAdmId: new Map(),
        isFetching: false,
        isError: false,
      };
    }

    const areaParts = mixPartsFromLadder(areaLadder, mixBands, mixSegments);
    const activeLadder = displayMode === 'percentage' ? percentLadder : areaLadder;
    const partsByAdmId =
      displayMode === 'percentage'
        ? mixPartsFromLadder(percentLadder, mixBands, mixSegments)
        : areaParts;

    return {
      partsByAdmId,
      areaPartsByAdmId: areaParts,
      isFetching: areaLadder.isFetching || activeLadder.isFetching,
      isError: areaLadder.isError || activeLadder.isError,
    };
  }, [mixEnabled, mixBands, mixSegments, displayMode, areaLadder, percentLadder]);
}
