import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { SiteFooter } from '../footer/SiteFooter';
import { docsAdjacentLinks } from './docsAdjacentLinks';
import { DOCS_NAV_TREE_FIXTURE } from './docsNav.fixtures';
import { DocsOutline } from './DocsOutline';
import { DocsPager } from './DocsPager';
import { DocsProse } from './DocsProse';
import { DocsShell } from './DocsShell';
import { DocsTrail } from './DocsTrail';

/** Slots are fixed in `render`. */
type DocsShellStoryArgs = Record<string, never>;

const meta = {
  component: DocsShell,
  title: 'components/bespoke/site/docs/DocsShell',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    pathname: '/docs/guides/install',
    controls: { exclude: ['tree', 'footer', 'children'] },
  },
} satisfies Omit<Meta<DocsShellStoryArgs>, 'component'> & {
  component: typeof DocsShell;
};

export default meta;
type Story = StoryObj<Meta<DocsShellStoryArgs>>;

function shell(children: ReactNode) {
  return (
    <DocsShell
      tree={DOCS_NAV_TREE_FIXTURE}
      footer={
        <SiteFooter
          columns={[
            {
              title: 'Explore',
              links: [
                { href: '/docs', label: 'Documentation' },
                { href: '/docs/guides', label: 'Guides' },
              ],
            },
          ]}
          legal="© Example docs kit"
        />
      }
    >
      {children}
    </DocsShell>
  );
}

function guide() {
  const pathname = '/docs/guides/install';
  const adjacent = docsAdjacentLinks(DOCS_NAV_TREE_FIXTURE, pathname);
  return (
    <DocsProse>
      <div className="flex flex-col gap-(--muk-size-space-md)">
        <DocsTrail
          items={[
            { href: '/docs', label: 'Documentation' },
            { href: '/docs/guides', label: 'Guides' },
            { label: 'Install' },
          ]}
        />
        <p>Install the package, then open a guide.</p>
      </div>
      <DocsPager prev={adjacent.prev} next={adjacent.next} />
    </DocsProse>
  );
}

/** Docs page recipe: rail + prose + full-width footer after the row. */
export const Default: Story = {
  render: () => shell(guide()),
};

/**
 * Docs page with prose centered in the main track beside on-this-page.
 * Use a wide Storybook canvas (≥ xl).
 */
export const WithOutline: Story = {
  render: () =>
    shell(
      <>
        {guide()}
        <DocsOutline
          items={[
            { id: 'install', label: 'Install', depth: 2 },
            { id: 'requirements', label: 'Requirements', depth: 3 },
            { id: 'configure', label: 'Configure', depth: 2 },
          ]}
        />
      </>,
    ),
};

/** Hub-style reading column without outline. */
export const Hub: Story = {
  parameters: {
    pathname: '/docs',
  },
  render: () =>
    shell(
      <DocsProse>
        <p>Documentation hub. Pick a section from the catalogue.</p>
      </DocsProse>,
    ),
};
