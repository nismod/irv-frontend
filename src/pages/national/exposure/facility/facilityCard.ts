import {
  NATIONAL_LAYER_IDS,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';

/**
 * Exposure facility cards that share ``exposure_facilities`` (dim ``card``).
 * Path segments match layer ids and hyphenated API routes.
 * DB / CSV ``card`` values use underscores — see ``FACILITY_DB_CARD``.
 */
export type FacilityCard = 'healthcare-facilities' | 'educational-facilities';

/** Underscore card id stored in ``exposure_facilities.card``. */
export type FacilityDbCard = 'healthcare_facilities' | 'educational_facilities';

/** Layer id for one facility card — visibility + active-fill resolution. */
export const FACILITY_LAYER_ID: Record<FacilityCard, NationalLayerId> = {
  'healthcare-facilities': NATIONAL_LAYER_IDS.healthcareFacilities,
  'educational-facilities': NATIONAL_LAYER_IDS.educationalFacilities,
};

/** Path card → DB / CSV card (underscore). */
export const FACILITY_DB_CARD: Record<FacilityCard, FacilityDbCard> = {
  'healthcare-facilities': 'healthcare_facilities',
  'educational-facilities': 'educational_facilities',
};
