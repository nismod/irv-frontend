import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { CursorTooltipShell } from './CursorTooltipShell';

const meta = {
  title: 'components/bespoke/tooltip/cursor/CursorTooltipShell',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <CursorTooltipShell>
      <TypeText as="span" step="meta">
        42.5 units
      </TypeText>
    </CursorTooltipShell>
  ),
};
