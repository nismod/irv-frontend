import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';

import { ControlPanel } from './ControlPanel';

type ControlPanelStoryArgs = {
  itemCount: number;
};

const meta = {
  component: ControlPanel,
  title: 'components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children'],
    },
  },
  argTypes: {
    itemCount: {
      control: { type: 'number', min: 1, max: 6, step: 1 },
      description: 'Story demo — number of placeholder buttons.',
      table: { category: 'Story' },
    },
  },
  args: {
    itemCount: 3,
  },
  render: ({ itemCount }: ControlPanelStoryArgs) => {
    const count = Math.max(1, Math.min(itemCount, 6));

    return (
      <ControlPanel>
        {Array.from({ length: count }, (_, index) => (
          <ControlButton key={index} ariaLabel={`Control ${index + 1}`}>
            {index + 1}
          </ControlButton>
        ))}
      </ControlPanel>
    );
  },
} satisfies Omit<Meta<ControlPanelStoryArgs>, 'component'> & {
  component: typeof ControlPanel;
};

export default meta;
type Story = StoryObj<Meta<ControlPanelStoryArgs>>;

export const Default = {} satisfies Story;

export const SingleItem = {
  args: {
    itemCount: 1,
  },
} satisfies Story;
