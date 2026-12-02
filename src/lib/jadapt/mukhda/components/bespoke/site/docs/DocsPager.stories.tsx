import type { Meta, StoryObj } from '@storybook/react-vite';

import { docsAdjacentLinks } from './docsAdjacentLinks';
import { DOCS_NAV_TREE_FIXTURE } from './docsNav.fixtures';
import { DocsPager } from './DocsPager';

const meta = {
  component: DocsPager,
  title: 'components/bespoke/site/docs/DocsPager',
  tags: ['autodocs'],
} satisfies Meta<typeof DocsPager>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Both neighbours from the guides install leaf. */
export const BothSides: Story = {
  args: docsAdjacentLinks(DOCS_NAV_TREE_FIXTURE, '/docs/guides/install'),
};

/** First catalogue entry — next only. */
export const NextOnly: Story = {
  args: docsAdjacentLinks(DOCS_NAV_TREE_FIXTURE, '/docs'),
};

/** Last catalogue entry — previous only. */
export const PrevOnly: Story = {
  args: docsAdjacentLinks(DOCS_NAV_TREE_FIXTURE, '/docs/reference/tokens'),
};
