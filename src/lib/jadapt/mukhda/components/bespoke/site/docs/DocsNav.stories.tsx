import type { Meta, StoryObj } from '@storybook/react-vite';

import { DocsNav } from './DocsNav';
import { DOCS_NAV_DEEP_TREE_FIXTURE, DOCS_NAV_TREE_FIXTURE } from './docsNav.fixtures';

/** Slots are fixed in `render`. Stories only switch the current path. */
type DocsNavStoryArgs = Record<string, never>;

const meta = {
  component: DocsNav,
  title: 'components/bespoke/site/docs/DocsNav',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    pathname: '/docs/guides',
    controls: { exclude: ['tree', 'variant', 'onNavigate'] },
  },
  render: () => (
    <div className="flex h-[24rem] md:flex">
      <DocsNav tree={DOCS_NAV_TREE_FIXTURE} variant="rail" />
    </div>
  ),
} satisfies Omit<Meta<DocsNavStoryArgs>, 'component'> & {
  component: typeof DocsNav;
};

export default meta;
type Story = StoryObj<Meta<DocsNavStoryArgs>>;

/** Documentation hub leaf is the current page. */
export const DocumentationCurrent: Story = {
  parameters: {
    pathname: '/docs',
  },
};

/** A nested page in the scrolling list is current. */
export const PageCurrent: Story = {
  parameters: {
    pathname: '/docs/guides/deploy',
  },
};

/** Three-level catalogue (group → section → page). */
export const DeepTree: Story = {
  parameters: {
    pathname: '/docs/alpha/one/a',
  },
  render: () => (
    <div className="flex h-[28rem]">
      <DocsNav tree={DOCS_NAV_DEEP_TREE_FIXTURE} variant="rail" />
    </div>
  ),
};

/** Mobile Sheet body variant. */
export const Panel: Story = {
  parameters: {
    pathname: '/docs/guides/install',
  },
  render: () => (
    <div className="flex h-[28rem] w-[20rem] flex-col border border-border">
      <DocsNav tree={DOCS_NAV_TREE_FIXTURE} variant="panel" />
    </div>
  ),
};
