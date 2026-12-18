import {
  NATIONAL_LAYER_IDS,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';

/**
 * Exposure network cards that share ``exposure_networks`` (dim ``card``).
 * Path segments match layer ids and API routes.
 */
export type NetworkCard = 'rail' | 'power';

/** Layer id for one network card — visibility + active-fill resolution. */
export const NETWORK_LAYER_ID = {
  rail: NATIONAL_LAYER_IDS.rail,
  power: NATIONAL_LAYER_IDS.power,
} as const satisfies Record<NetworkCard, NationalLayerId>;
