import { createDrawerSessionParamDef } from '@/lib/pawehe/session/drawerParam';

/** Session key for this route. Not a country id. */
export const NATIONAL_SCOPE = 'national';

export const NATIONAL_DRAWER_IDS = [
  'overview',
  'hazard',
  'exposure',
  'vulnerability',
  'risk',
  'adaptation-potential',
  'adaptation-outcomes',
] as const;

export type NationalDrawerId = (typeof NATIONAL_DRAWER_IDS)[number];

export const nationalDrawerParam = createDrawerSessionParamDef<NationalDrawerId>(
  'overview',
  NATIONAL_DRAWER_IDS,
);

export const NATIONAL_SCROLL_DRAWERS: ReadonlySet<NationalDrawerId> = new Set(['overview']);

export const nationalDrawerLabels: Record<NationalDrawerId, string> = {
  overview: 'Overview',
  hazard: 'Hazard',
  exposure: 'Exposure',
  vulnerability: 'Vulnerability',
  risk: 'Risk',
  'adaptation-potential': 'Adaptation Potential',
  'adaptation-outcomes': 'Adaptation Outcomes',
};
