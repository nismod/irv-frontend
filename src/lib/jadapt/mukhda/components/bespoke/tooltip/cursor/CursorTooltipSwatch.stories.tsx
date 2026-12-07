import type { Meta, StoryObj } from '@storybook/react-vite';

import { CursorTooltipSwatch } from './CursorTooltipSwatch';

const meta = {
  component: CursorTooltipSwatch,
  title: 'components/bespoke/tooltip/cursor/CursorTooltipSwatch',
  tags: ['autodocs'],
  args: {
    color: 'oklch(0.55 0.12 250)',
  },
  argTypes: {
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof CursorTooltipSwatch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Solid tile — typical for a sampled fill. */
export const Chip: Story = {
  args: { geometry: 'chip' },
};

/** Rotated square — typical for an area unit. */
export const Diamond: Story = {
  args: { geometry: 'diamond' },
};

/** Short filled bar — typical for a path. */
export const Line: Story = {
  args: { geometry: 'line' },
};

/** Disc — typical for a point. */
export const Circle: Story = {
  args: { geometry: 'circle' },
};
