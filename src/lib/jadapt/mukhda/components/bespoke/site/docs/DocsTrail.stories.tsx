import type { Meta, StoryObj } from '@storybook/react-vite';

import { DocsTrail } from './DocsTrail';

const meta = {
  component: DocsTrail,
  title: 'components/bespoke/site/docs/DocsTrail',
  tags: ['autodocs'],
  args: {
    items: [
      { href: '/docs', label: 'Documentation' },
      { href: '/docs/guides', label: 'Guides' },
      { label: 'Install' },
    ],
  },
} satisfies Meta<typeof DocsTrail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ScopeHub: Story = {
  args: {
    items: [{ href: '/docs', label: 'Documentation' }, { label: 'Guides' }],
  },
};
