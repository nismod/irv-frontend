import type { Meta, StoryObj } from '@storybook/react-vite';

import { storyAttributionEntries } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/slotFrameStoryFixtures';

import { AttributionOverlay } from './AttributionOverlay';

const meta = {
  component: AttributionOverlay,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/attribution/AttributionOverlay',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['className'],
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AttributionOverlay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    entries: storyAttributionEntries,
  },
};

export const Collapsed: Story = {
  args: {
    entries: storyAttributionEntries,
    defaultExpanded: false,
  },
};

export const LongTextTruncate: Story = {
  args: {
    entries: [
      {
        label: 'Very long attribution label that should truncate in narrow slots',
        url: 'https://example.com/a',
      },
      {
        label: 'Second source with an equally verbose credit line',
        url: 'https://example.com/b',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
};

export const Empty: Story = {
  args: {
    entries: [],
  },
};
