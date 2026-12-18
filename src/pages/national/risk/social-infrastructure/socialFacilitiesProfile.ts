import type { SocialFacilitiesProfileThresholds } from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import type { DamageThreshold } from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';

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
