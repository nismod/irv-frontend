import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import type { SocialFacilitiesProfileThresholds } from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import { DAMAGE_THRESHOLD_OPTIONS } from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { socialFacilitiesThresholdProfileKey } from '@/pages/national/risk/social-infrastructure/socialFacilitiesProfile';
import {
  FACILITY_TYPE_COLOR,
  FACILITY_TYPE_OPTIONS,
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/**
 * Cumulative nested damage cutoffs in card order (Moderate+ ⊃ Extensive+ ⊃
 * Complete). Ids are `DamageThreshold` map controls. Omit `thresholds` for
 * labelled empty rows while the profile fetches. Bars are magnitudes, not
 * shares of one total — do not doughnut these.
 */
export function buildSocialFacilitiesThresholdItems(
  thresholds?: SocialFacilitiesProfileThresholds | null,
  color?: string,
): BarItem[] {
  return DAMAGE_THRESHOLD_OPTIONS.map(({ value, label }) => {
    const key = socialFacilitiesThresholdProfileKey(value);
    return {
      id: value,
      label,
      value: barMarkValue(thresholds?.[key]?.value),
      ...(color != null ? { color } : {}),
    };
  });
}

/**
 * Expected Annual Damages for hospitals and schools (two peer bars).
 * Omit a fact for a labelled null row while that profile settles. Magnitudes,
 * not shares of one total.
 */
export function buildSocialFacilitiesEadByFacilityItems(
  eaByFacility: Partial<Record<FacilityType, MetricFact | null | undefined>>,
): BarItem[] {
  return FACILITY_TYPE_OPTIONS.map((option) => ({
    id: option.id,
    label: facilityTypeLabel(option.id),
    value: barMarkValue(eaByFacility[option.id]?.value),
    color: FACILITY_TYPE_COLOR[option.id],
  }));
}
