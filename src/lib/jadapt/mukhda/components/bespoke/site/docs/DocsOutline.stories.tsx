import type { Meta, StoryObj } from '@storybook/react-vite';

import { DocsOutline } from './DocsOutline';
import { docsReadingRowClassName } from './docsReadingPad';

const shortItems = [
  { id: 'install', label: 'Install', depth: 2 as const },
  { id: 'requirements', label: 'Requirements', depth: 3 as const },
  { id: 'configure', label: 'Configure', depth: 2 as const },
];

/** Enough headings to exercise the outline `ScrollArea` in a short viewport. */
const tallItems = Array.from({ length: 24 }, (_, index) => ({
  id: `section-${index + 1}`,
  label: `Section ${index + 1}`,
  depth: (index % 3 === 1 ? 3 : 2) as 2 | 3,
}));

const meta = {
  component: DocsOutline,
  title: 'components/bespoke/site/docs/DocsOutline',
  tags: ['autodocs'],
  args: {
    items: shortItems,
  },
} satisfies Meta<typeof DocsOutline>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Reading-row grid host (main + OTP track). Shows title above an inset
 * border-s list with a nested depth-3 row. Force the nav visible — it is
 * `hidden` below xl in product. No article headings — first id stays current.
 */
export const Default: Story = {
  render: (args) => (
    <div className={`${docsReadingRowClassName} h-[28rem] min-w-[80rem] [&_nav]:flex!`}>
      <div className="min-w-0" aria-hidden />
      <DocsOutline {...args} />
    </div>
  ),
};

/** Long outline list inside the sticky `ScrollArea`. */
export const LongOutline: Story = {
  args: {
    items: tallItems,
  },
  render: (args) => (
    <div className={`${docsReadingRowClassName} h-[28rem] min-w-[80rem] [&_nav]:flex!`}>
      <div className="min-w-0" aria-hidden />
      <DocsOutline {...args} />
    </div>
  ),
};
