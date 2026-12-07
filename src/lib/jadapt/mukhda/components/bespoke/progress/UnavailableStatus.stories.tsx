import type { Meta, StoryObj } from '@storybook/react-vite';

import { UnavailableStatus } from './UnavailableStatus';

const meta = {
  component: UnavailableStatus,
  title: 'components/bespoke/progress/UnavailableStatus',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    detail: 'Could not load this item.',
  },
} satisfies Meta<typeof UnavailableStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;
