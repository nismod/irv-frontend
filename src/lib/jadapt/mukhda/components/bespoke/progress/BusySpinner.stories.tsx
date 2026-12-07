import type { Meta, StoryObj } from '@storybook/react-vite';

import { BusySpinner } from './BusySpinner';

const meta = {
  component: BusySpinner,
  title: 'components/bespoke/progress/BusySpinner',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof BusySpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;
