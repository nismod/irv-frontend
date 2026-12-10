import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';

import type { SocialFacilitiesProfileThresholds } from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import type { DamageThreshold } from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { longUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/** Profile JSON keys → FE damage-threshold session ids. */
const THRESHOLD_PROFILE_KEYS = [
  ['moderate', 'moderate_plus'],
  ['extensive', 'extensive_plus'],
  ['complete', 'complete'],
] as const satisfies readonly (readonly [
  DamageThreshold,
  keyof SocialFacilitiesProfileThresholds,
])[];

/** Profile JSON key for one damage-threshold session id. */
export function socialFacilitiesThresholdProfileKey(
  threshold: DamageThreshold,
): keyof SocialFacilitiesProfileThresholds {
  return THRESHOLD_PROFILE_KEYS.find(([id]) => id === threshold)?.[1] ?? 'moderate_plus';
}

/** Formatted EAD figure, or null when the fact is missing. */
export function socialFacilitiesEadValueText(eaDamages: MetricFact): string | null {
  const amount = barMarkValue(eaDamages.value);
  return amount == null ? null : longUsdFormatter(amount);
}
