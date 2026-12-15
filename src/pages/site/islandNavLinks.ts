import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/** Island site nav. Documentation is URL-only (`/docs`); not listed here. */
export const islandNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/', icon: 'home' },
  { name: 'Map', pathname: '/view', href: '/view/hazard', icon: 'map' },
  { name: PRODUCT_SURFACE_NAME, pathname: '/national', icon: 'chart-column' },
];
