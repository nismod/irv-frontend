import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  DAMAGE_THRESHOLD_OPTIONS,
  SOCIAL_FACILITY_METRIC_OPTIONS,
  type DamageThreshold,
  type SocialFacilityMetric,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';

/** Session: metric for the Risk Facilities card. Not URL-mirrored. */
export const socialFacilitiesMetricAtom = atom<SocialFacilityMetric>(
  SOCIAL_FACILITY_METRIC_OPTIONS[0].id,
);

/** Session: damage threshold for the Risk Facilities card. Not URL-mirrored. */
export const socialFacilitiesDamageThresholdAtom = atom<DamageThreshold>(
  DAMAGE_THRESHOLD_OPTIONS[0].value,
);

/** Session controls for the Risk Facilities card. Cards should use this hook. */
export function useSocialFacilitiesLayerControls() {
  const metric = useAtomValue(socialFacilitiesMetricAtom);
  const setMetric = useSetAtom(socialFacilitiesMetricAtom);
  const damageThreshold = useAtomValue(socialFacilitiesDamageThresholdAtom);
  const setDamageThreshold = useSetAtom(socialFacilitiesDamageThresholdAtom);

  return useMemo(
    () => ({
      metric,
      setMetric,
      damageThreshold,
      setDamageThreshold,
    }),
    [damageThreshold, metric, setDamageThreshold, setMetric],
  );
}
