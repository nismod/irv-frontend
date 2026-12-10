import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import type { DamageThreshold } from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { socialFacilitiesThresholdProfileKey } from '@/pages/national/risk/social-infrastructure/socialFacilitiesProfile';
import type { SocialFacilitiesCountLadderEntry } from '@/pages/national/risk/social-infrastructure/useSocialFacilitiesCountLadder';
import {
  FACILITY_TYPE_COLOR,
  FACILITY_TYPE_OPTIONS,
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';

const FACILITY_TYPES = FACILITY_TYPE_OPTIONS.map((option) => option.id);

/**
 * Healthcare and schools at one damage level, across flood years.
 * A missing count is omitted. Zero stays a point. Expected annual damage
 * is not on this curve.
 */
export function buildSocialFacilitiesReturnPeriodSeries(
  ladders: readonly SocialFacilitiesCountLadderEntry[],
  threshold: DamageThreshold,
): ContinuousSeries[] {
  const key = socialFacilitiesThresholdProfileKey(threshold);
  return FACILITY_TYPES.map((facility) => {
    const years = ladders.find((entry) => entry.facility === facility)?.data?.thresholds[key];
    const points = FLOOD_RETURN_PERIOD_YEARS.flatMap((year) => {
      const value = barMarkValue(years?.[year]);
      if (value == null) {
        return [];
      }
      return [{ x: Number(year), y: value }];
    });
    return {
      id: facility,
      label: facilityTypeLabel(facility),
      stroke: FACILITY_TYPE_COLOR[facility],
      points,
    };
  });
}
