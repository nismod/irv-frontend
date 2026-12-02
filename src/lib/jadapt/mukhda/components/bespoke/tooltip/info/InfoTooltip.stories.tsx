import type { Meta, StoryObj } from '@storybook/react-vite';

import { InfoTooltip } from './InfoTooltip';

const meta = {
  component: InfoTooltip,
  title: 'components/bespoke/tooltip/info/InfoTooltip',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    content: {
      control: 'text',
    },
    srLabel: {
      control: 'text',
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
    },
    triggerClassName: {
      control: 'text',
    },
  },
  args: {
    content: 'Standalone usage with default top placement.',
    srLabel: 'More information',
    side: 'top',
  },
} satisfies Meta<typeof InfoTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const RightSide = {
  args: {
    side: 'right',
    content: 'Tooltip opens to the right of the icon.',
  },
} satisfies Story;
