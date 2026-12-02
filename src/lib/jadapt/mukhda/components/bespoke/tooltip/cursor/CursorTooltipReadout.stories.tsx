import type { Meta, StoryObj } from '@storybook/react-vite';

import { CursorTooltipReadout } from './CursorTooltipReadout';
import { CursorTooltipShell } from './CursorTooltipShell';

const meta = {
  component: CursorTooltipReadout,
  title: 'components/bespoke/tooltip/cursor/CursorTooltipReadout',
  tags: ['autodocs'],
  args: {
    value: '0.72',
  },
  decorators: [
    (Story) => (
      <CursorTooltipShell className="p-(--muk-cursor-tooltip-section-padding-x)">
        <Story />
      </CursorTooltipShell>
    ),
  ],
} satisfies Meta<typeof CursorTooltipReadout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Title, chip, and formatted value. */
export const TitledChip: Story = {
  args: {
    title: 'Human Development Index',
    swatch: { color: 'oklch(0.62 0.14 145)', geometry: 'chip' },
  },
};

/** Mark and value when a card title already names the subject. */
export const ValueOnly: Story = {
  args: {
    swatch: { color: 'oklch(0.55 0.12 250)', geometry: 'diamond' },
    value: '12,345',
  },
};

/** Value with no mark. */
export const NoSwatch: Story = {
  args: {
    title: 'Count',
    value: '—',
  },
};

/** Layer title, one mark, then extra facts — not a second section. */
export const ExtraRows: Story = {
  args: {
    title: 'Healthcare',
    swatch: { color: 'oklch(0.50 0.16 20)', geometry: 'circle' },
    value: 'ID: 98',
    rows: [{ label: 'Name', value: 'Kenyatta National Hospital' }],
  },
};
