import type { Meta, StoryObj } from '@storybook/react-vite';

import { DocsPageList } from './DocsPageList';

const meta = {
  component: DocsPageList,
  title: 'components/bespoke/site/docs/DocsPageList',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof DocsPageList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    pages: [
      { href: '/docs/guides/install', title: 'Install' },
      { href: '/docs/guides/configure', title: 'Configure' },
      { href: '/docs/reference/tokens', title: 'Tokens' },
    ],
  },
};
