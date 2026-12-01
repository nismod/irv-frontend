import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  mockSiteBrand,
  mockSiteNavLinks,
  mockSiteThemeToggle,
  siteStoryPathnameControl,
  siteStoryPathnameDecorator,
  type SiteStoryPathname,
} from '@/.storybook/siteStoryFixtures';

import { SiteNavBar } from './SiteNavBar';

type SiteNavBarStoryArgs = {
  pathname: SiteStoryPathname;
};

const meta = {
  component: SiteNavBar,
  title: 'components/bespoke/site/nav/SiteNavBar',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: {
      exclude: ['brand', 'themeToggle', 'navLinks'],
    },
  },
  argTypes: {
    pathname: siteStoryPathnameControl,
  },
  args: {
    pathname: '/',
  },
  decorators: [siteStoryPathnameDecorator],
  render: () => (
    <SiteNavBar
      brand={mockSiteBrand}
      navLinks={mockSiteNavLinks}
      themeToggle={mockSiteThemeToggle()}
    />
  ),
} satisfies Omit<Meta<SiteNavBarStoryArgs>, 'component'> & {
  component: typeof SiteNavBar;
};

export default meta;
type Story = StoryObj<Meta<SiteNavBarStoryArgs>>;

export const Default = {} satisfies Story;

export const ActiveChildRoute = {
  args: {
    pathname: '/reference/ui',
  },
} satisfies Story;
