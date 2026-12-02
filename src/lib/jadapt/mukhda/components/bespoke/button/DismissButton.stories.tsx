import type { Meta, StoryObj } from '@storybook/react-vite';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import { DismissButton } from './DismissButton';

const meta = {
  component: DismissButton,
  title: 'components/bespoke/button/DismissButton',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    ariaLabel: {
      control: 'text',
    },
    onClick: {
      action: 'dismissed',
    },
  },
  args: {
    ariaLabel: 'Remove',
    onClick: () => {},
  },
} satisfies Meta<typeof DismissButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const BesideLabel = {
  render: (args) => (
    <div className={cn('flex items-center gap-2', typeClassName({ step: 'body' }))}>
      <span>Selected item</span>
      <DismissButton {...args} />
    </div>
  ),
} satisfies Story;

export const CustomLabel = {
  args: {
    ariaLabel: 'Clear selection',
  },
} satisfies Story;
