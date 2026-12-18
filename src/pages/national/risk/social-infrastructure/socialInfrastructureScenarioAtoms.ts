import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  FLOOD_SCENARIO_OPTIONS,
  type FloodReturnPeriod,
} from '@/pages/national/risk/flood-return-period/floodReturnPeriod';
import {
  FACILITY_TYPE_OPTIONS,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';

/** Session: hospitals vs schools shared by Facility Damage and Disrupted Access. Not URL-mirrored. */
export const socialInfrastructureFacilityTypeAtom = atom<FacilityType>(FACILITY_TYPE_OPTIONS[0].id);

/**
 * Session: flood return period for Facility Damage counts.
 * Disrupted Access does not use RP; the atom stays shared so switching cards
 * keeps the last Facility Damage scenario. Not URL-mirrored.
 * Hazard is river flood only (implicit in card copy — no session control).
 */
export const socialInfrastructureFloodScenarioAtom = atom<FloodReturnPeriod>(
  FLOOD_SCENARIO_OPTIONS[0].value,
);

/**
 * Session controls for the shared Risk Social Infrastructure scenario.
 * Facility type is shared; flood RP is Facility Damage UI only.
 */
export function useSocialInfrastructureScenarioControls() {
  const facilityType = useAtomValue(socialInfrastructureFacilityTypeAtom);
  const setFacilityType = useSetAtom(socialInfrastructureFacilityTypeAtom);
  const floodScenario = useAtomValue(socialInfrastructureFloodScenarioAtom);
  const setFloodScenario = useSetAtom(socialInfrastructureFloodScenarioAtom);

  return useMemo(
    () => ({
      facilityType,
      setFacilityType,
      floodScenario,
      setFloodScenario,
    }),
    [facilityType, floodScenario, setFacilityType, setFloodScenario],
  );
}
