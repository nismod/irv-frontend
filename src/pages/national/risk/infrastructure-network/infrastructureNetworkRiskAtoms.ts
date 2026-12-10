import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  hazardForInfrastructureType,
  INFRASTRUCTURE_TYPE_OPTIONS,
  infrastructureTypesForHazard,
  NETWORK_HAZARD_OPTIONS,
  type InfrastructureType,
  type NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';

/** Session: hazard shared by Direct Damage and Indirect Impacts. Not URL-mirrored. */
export const infrastructureNetworkHazardAtom = atom<NetworkHazard>(NETWORK_HAZARD_OPTIONS[0].id);

/** Session: infrastructure type shared by Direct Damage and Indirect Impacts. Not URL-mirrored. */
export const infrastructureNetworkTypeAtom = atom<InfrastructureType>(
  INFRASTRUCTURE_TYPE_OPTIONS[0].value,
);

/** Sets hazard and resets the type when that hazard does not allow it. */
export const setInfrastructureNetworkHazardAtom = atom(null, (get, set, next: NetworkHazard) => {
  set(infrastructureNetworkHazardAtom, next);
  const current = get(infrastructureNetworkTypeAtom);
  const allowed = infrastructureTypesForHazard(next);
  if (!allowed.includes(current)) {
    set(infrastructureNetworkTypeAtom, allowed[0]);
  }
});

/** Sets type and switches hazard when the current hazard does not allow it. */
export const setInfrastructureNetworkTypeAtom = atom(null, (get, set, next: InfrastructureType) => {
  set(infrastructureNetworkTypeAtom, next);
  const hazard = get(infrastructureNetworkHazardAtom);
  if (!infrastructureTypesForHazard(hazard).includes(next)) {
    set(infrastructureNetworkHazardAtom, hazardForInfrastructureType(next));
  }
});

/**
 * Session controls shared by Direct Damage and Indirect Impacts.
 * Cards should use this hook.
 */
export function useInfrastructureNetworkRiskControls() {
  const hazard = useAtomValue(infrastructureNetworkHazardAtom);
  const setHazard = useSetAtom(setInfrastructureNetworkHazardAtom);
  const infrastructureType = useAtomValue(infrastructureNetworkTypeAtom);
  const setInfrastructureType = useSetAtom(setInfrastructureNetworkTypeAtom);

  return useMemo(
    () => ({
      hazard,
      setHazard,
      infrastructureType,
      setInfrastructureType,
    }),
    [hazard, infrastructureType, setHazard, setInfrastructureType],
  );
}
