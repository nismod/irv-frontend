import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

/** Island site nav. Documentation is URL-only (`/docs`); not listed here. */
export const islandNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/', icon: 'home' },
  { name: 'Map', pathname: '/view', href: '/view/hazard', icon: 'map' },
  { name: 'National', pathname: '/national', icon: 'chart-column' },
];
