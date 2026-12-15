import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';
import { drawerParamHref } from '@/lib/pawehe/session/drawerParam';

import {
  NATIONAL_DRAWER_IDS,
  nationalDrawerLabels,
  nationalDrawerParam,
  type NationalDrawerId,
} from '@/pages/national/nationalDrawers';
import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/**
 * Metrics drawer leaves for one national base path (`/national` or
 * `/national/:iso3`). `pathname` stays `/national` for prefix active matching.
 */
export function metricsNavChildren(basePath: string): SiteNavLink[] {
  return NATIONAL_DRAWER_IDS.map((drawer) => metricsNavChild(basePath, drawer));
}

function metricsNavChild(basePath: string, drawer: NationalDrawerId): SiteNavLink {
  return {
    name: nationalDrawerLabels[drawer],
    pathname: '/national',
    href: drawerParamHref(basePath, drawer, nationalDrawerParam.defaultValue),
  };
}

/**
 * Island site nav (`/national`, `/docs`). Map children match `/view/:view`.
 * Metrics children are drawer deep-links; rebuild hrefs with
 * `metricsNavChildren` when the country base changes (see `useIslandNavLinks`).
 */
export const islandNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/', icon: 'home' },
  { name: 'About', pathname: '/about', icon: 'info' },
  { name: 'Guide', pathname: '/guide', icon: 'book-open' },
  { name: 'Articles', pathname: '/articles', icon: 'newspaper' },
  {
    name: 'Map',
    pathname: '/view',
    icon: 'map',
    children: [
      { name: 'Hazard', pathname: '/view/hazard' },
      { name: 'Exposure', pathname: '/view/exposure' },
      { name: 'Vulnerability', pathname: '/view/vulnerability' },
      { name: 'Risk', pathname: '/view/risk' },
      { name: 'Adaptation', pathname: '/view/adaptation' },
    ],
  },
  {
    name: PRODUCT_SURFACE_NAME,
    pathname: '/national',
    icon: 'chart-column',
    children: metricsNavChildren('/national'),
  },
  { name: 'Sources', pathname: '/data', icon: 'database' },
  { name: 'Downloads', pathname: '/downloads', icon: 'download' },
  { name: 'Documentation', pathname: '/docs', icon: 'library' },
];
