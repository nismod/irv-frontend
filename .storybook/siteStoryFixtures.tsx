import type { Decorator } from '@storybook/react-vite';

import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';
import { ThemeModeToggle } from '@/lib/mukhda/components/bespoke/site/theme/ThemeModeToggle';

export type SiteStoryPathname = '/' | '/reference/ui';

export const siteStoryPathnameControl = {
  control: 'select' as const,
  options: ['/', '/reference/ui'] satisfies SiteStoryPathname[],
};

/**
 * Site chrome story surface. Pathname comes from the story `pathname` arg via
 * the shared preview MemoryRouter.
 */
export const siteStoryPathnameDecorator: Decorator = (Story) => (
  <div className="bg-background text-foreground">
    <Story />
  </div>
);

export const mockSiteNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/', icon: 'home' },
  {
    name: 'Reference',
    pathname: '/reference',
    icon: 'book-open',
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
