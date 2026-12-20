import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  RISK_ACCESSIBILITY_ENCODING_HOME,
  type RiskAccessibilityDisruptionType,
  type RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import { TRAVEL_MODE_OPTIONS, type TravelMode } from '@/pages/national/shared/controls/travelMode';

/** Session: travel mode for the Risk Accessibility card. Not URL-mirrored. */
export const riskAccessibilityTravelModeAtom = atom<TravelMode>(TRAVEL_MODE_OPTIONS[0].id);

/** Session: demographic group for Risk Accessibility. Not URL-mirrored. */
export const riskAccessibilityPopulationGroupAtom = atom<DemographicGroup>(
  DEMOGRAPHIC_GROUP_OPTIONS[0].value,
);

const disruptionTypeBaseAtom = atom<RiskAccessibilityDisruptionType>(
  RISK_ACCESSIBILITY_ENCODING_HOME.disruptionType,
);

/** Session: people vs travel-time measure. Not URL-mirrored. */
export const riskAccessibilityMeasureAtom = atom<RiskAccessibilityMeasure>(
  RISK_ACCESSIBILITY_ENCODING_HOME.measure,
);

/**
 * Session: disruption type. Writing ``isolated`` also clamps measure to
 * people (no published travel-time row for that disruption).
 */
export const riskAccessibilityDisruptionTypeAtom = atom(
  (get) => get(disruptionTypeBaseAtom),
  (_get, set, next: RiskAccessibilityDisruptionType) => {
    set(disruptionTypeBaseAtom, next);
    if (next === 'isolated') {
      set(riskAccessibilityMeasureAtom, 'people');
    }
  },
);

/** Session controls for the Risk Accessibility card. */
export function useRiskAccessibilityLayerControls() {
  const travelMode = useAtomValue(riskAccessibilityTravelModeAtom);
  const setTravelMode = useSetAtom(riskAccessibilityTravelModeAtom);
  const populationGroup = useAtomValue(riskAccessibilityPopulationGroupAtom);
  const setPopulationGroup = useSetAtom(riskAccessibilityPopulationGroupAtom);
  const disruptionType = useAtomValue(riskAccessibilityDisruptionTypeAtom);
  const setDisruptionType = useSetAtom(riskAccessibilityDisruptionTypeAtom);
  const measure = useAtomValue(riskAccessibilityMeasureAtom);
  const setMeasure = useSetAtom(riskAccessibilityMeasureAtom);

  return useMemo(
    () => ({
      travelMode,
      setTravelMode,
      populationGroup,
      setPopulationGroup,
      disruptionType,
      setDisruptionType,
      measure,
      setMeasure,
    }),
    [
      disruptionType,
      measure,
      populationGroup,
      setDisruptionType,
      setMeasure,
      setPopulationGroup,
      setTravelMode,
      travelMode,
    ],
  );
}
