import type { DrawerDescriptionContent } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/drawerContentTypes';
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

/**
 * Short overlay blurbs for drawers without a dedicated panel yet.
 * Hazard / Exposure / Vulnerability / Risk use full blurbs from their
 * PanelCopy modules when those panels are mounted in NationalStage.
 */
export const nationalOverlayDescriptions: Record<
  Exclude<NationalDrawerId, 'overview'>,
  DrawerDescriptionContent
> = {
  hazard: 'Environmental hazards across subnational areas.',
  exposure: 'Population, capital stock, networks, and facilities.',
  vulnerability: 'Socioeconomic vulnerability and access to services.',
  risk: 'Combined hazard, exposure, and vulnerability impacts.',
  'adaptation-potential': 'Existing protection and adaptation opportunities.',
  'adaptation-outcomes': 'Economic and social outcomes of adaptation measures.',
};
