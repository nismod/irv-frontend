import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  mockSiteBrand,
  mockSiteNavLinks,
  mockSiteThemeToggle,
  siteStoryPathnameControl,
  siteStoryPathnameDecorator,
  type SiteStoryPathname,
} from '@/.storybook/siteStoryFixtures';

import { SiteFooter } from './footer/SiteFooter';
import { SiteLayout } from './SiteLayout';

type SiteLayoutStoryArgs = {
  pathname: SiteStoryPathname;
  showFooter: boolean;
  mainLabel: string;
};

function SiteLayoutStory({ showFooter, mainLabel }: SiteLayoutStoryArgs) {
  return (
    <SiteLayout
      brand={mockSiteBrand}
      navLinks={mockSiteNavLinks}
      themeToggle={mockSiteThemeToggle()}
      footer={
        showFooter ? (
          <SiteFooter
            columns={[
              {
                title: 'Explore',
                links: [{ href: '/docs', label: 'Documentation' }],
              },
            ]}
            legal="© Example"
          />
        ) : undefined
      }
    >
      <div className="flex flex-1 items-center justify-center p-8 text-muted-foreground">
        {mainLabel}
      </div>
    </SiteLayout>
  );
}

const meta = {
  component: SiteLayout,
  title: 'components/bespoke/site/SiteLayout',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: {
      exclude: ['brand', 'themeToggle', 'children', 'footer', 'navLinks'],
    },
  },
  argTypes: {
    pathname: siteStoryPathnameControl,
    showFooter: {
      control: 'boolean',
    },
    mainLabel: {
      control: 'text',
    },
  },
  args: {
    pathname: '/',
    showFooter: true,
    mainLabel: 'Page content',
  },
  decorators: [siteStoryPathnameDecorator],
  render: (args: SiteLayoutStoryArgs) => <SiteLayoutStory {...args} />,
} satisfies Omit<Meta<SiteLayoutStoryArgs>, 'component'> & {
  component: typeof SiteLayout;
};

export default meta;
type Story = StoryObj<Meta<SiteLayoutStoryArgs>>;

export const Default = {} satisfies Story;

export const ActiveChildRoute = {
  args: {
    pathname: '/reference/ui',
  },
} satisfies Story;

export const NoFooter = {
  args: {
    showFooter: false,
  },
} satisfies Story;
