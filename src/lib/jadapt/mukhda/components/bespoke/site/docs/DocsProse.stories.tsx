import type { Meta, StoryObj } from '@storybook/react-vite';

import { DocsProse } from './DocsProse';

/** The column is fixed in `render`. */
type DocsProseStoryArgs = Record<string, never>;

const meta = {
  component: DocsProse,
  title: 'components/bespoke/site/docs/DocsProse',
  tags: ['autodocs'],
  parameters: {
    controls: { exclude: ['children'] },
  },
} satisfies Omit<Meta<DocsProseStoryArgs>, 'component'> & {
  component: typeof DocsProse;
};

export default meta;
type Story = StoryObj<Meta<DocsProseStoryArgs>>;

export const Default: Story = {
  render: () => (
    <DocsProse>
      <p>Install the package, then open a guide.</p>
    </DocsProse>
  ),
};
