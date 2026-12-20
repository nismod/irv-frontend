import { atom } from 'jotai';

import { DEFAULT_NATIONAL_ISO3, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

/**
 * Session-only last visited ISO3 for bare `/national`.
 * Not URL-mirrored — the path is the country identity.
 */
export const nationalLastIso3Atom = atom<NationalIso3>(DEFAULT_NATIONAL_ISO3);
