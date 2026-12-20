import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';
import { ThemeModeToggle } from '@/lib/mukhda/components/bespoke/site/theme/ThemeModeToggle';

export type SiteStoryPathname = '/' | '/reference/ui';

/** Pathname arg control; preview MemoryRouter reads the story `pathname` arg. */
export const siteStoryPathnameControl = {
  control: 'select' as const,
  options: ['/', '/reference/ui'] satisfies SiteStoryPathname[],
};

export const mockSiteNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/' },
  {
    name: 'Reference',
    pathname: '/reference',
    children: [
      { name: 'UI', pathname: '/reference/ui' },
      { name: 'Charts', pathname: '/reference/charts' },
    ],
  },
];

export const mockSiteBrand = <span className="text-lg font-semibold tracking-tight">Example</span>;

export function mockSiteThemeToggle() {
  return <ThemeModeToggle />;
}
