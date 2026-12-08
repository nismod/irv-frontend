import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

/** National site nav. Map uses `/view` for active match and opens hazard. */
export const nationalNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/', icon: 'home' },
  { name: 'Map', pathname: '/view', href: '/view/hazard', icon: 'map' },
  { name: 'National', pathname: '/national', icon: 'chart-column' },
];
