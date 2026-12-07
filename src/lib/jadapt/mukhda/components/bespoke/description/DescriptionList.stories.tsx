import type { Meta, StoryObj } from '@storybook/react-vite';

import { DescriptionList } from './DescriptionList';

const meta = {
  component: DescriptionList,
  title: 'components/bespoke/description/DescriptionList',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  args: {
    rows: [
      { label: 'Code', value: 'NW-12' },
      { label: 'Kind', value: 'Warehouse' },
      { label: 'Name', value: 'North site' },
    ],
  },
} satisfies Story;

/** Long values wrap in the value column; the label column stays put. */
export const LongValue = {
  args: {
    rows: [
      { label: 'Owner Source', value: 'https://example.com/sources/inventory-register' },
      { label: 'Country', value: 'Poland' },
    ],
  },
} satisfies Story;
