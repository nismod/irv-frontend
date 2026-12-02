import type { Meta, StoryObj } from '@storybook/react-vite';

import { DocsArticle } from './DocsArticle';

const meta = {
  component: DocsArticle,
  title: 'components/bespoke/site/docs/DocsArticle',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof DocsArticle>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIXTURE_MARKDOWN = `## Install

Install the kit, then [open a guide](/docs/guides).

### Requirements

- Node 20+
- A package manager

See the [external reference](https://example.com) for details.

## Configure

Use a short table for token names:

| Token | Role |
| --- | --- |
| \`body\` | Dense UI |
| \`label\` | Chrome labels |
`;

export const Default: Story = {
  args: {
    markdown: FIXTURE_MARKDOWN,
  },
};
