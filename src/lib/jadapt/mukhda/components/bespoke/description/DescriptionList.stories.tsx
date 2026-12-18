import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert } from 'lucide-react';

import { LoadingNote, StatusNote } from '@/lib/mukhda/components/bespoke/status/StatusNote';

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

/**
 * Values not known yet. Labels stay, the note sits where the values start,
 * and the list keeps the height of Default.
 */
export const Pending = {
  args: {
    labels: ['Code', 'Kind', 'Name'],
    status: <LoadingNote />,
  },
} satisfies Story;

/** The load failed. The note replaces the wait in the same place. */
export const Unavailable = {
  args: {
    labels: ['Code', 'Kind', 'Name'],
    status: (
      <StatusNote icon={<CircleAlert />} role="status">
        Unavailable
      </StatusNote>
    ),
  },
} satisfies Story;

/** Long values wrap in the value column; the label column stays put. */
export const LongValue = {
  args: {
    rows: [
      {
        label: 'Owner Source',
        value: 'https://example.com/sources/inventory-register',
      },
      { label: 'Country', value: 'Poland' },
    ],
  },
} satisfies Story;

/** Inline info tip beside a label. */
export const WithInfo = {
  args: {
    rows: [
      {
        label: 'Code',
        value: 'NW-12',
        info: 'Internal site identifier used in exports.',
      },
      { label: 'Kind', value: 'Warehouse' },
      { label: 'Name', value: 'North site' },
    ],
  },
} satisfies Story;
