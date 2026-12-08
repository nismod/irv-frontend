import type { Meta, StoryObj } from '@storybook/react-vite';
import { Layers } from 'lucide-react';

import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';

import { ControlButton } from './ControlButton';

type ControlButtonStoryArgs = {
  ariaLabel: string;
  tooltipLabel: string;
  disabled: boolean;
};

const meta = {
  component: ControlButton,
  title: 'components/bespoke/stage-dashboard/controls/ControlButton',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children', 'className', 'onClick', 'type'],
    },
  },
  argTypes: {
    ariaLabel: { control: 'text' },
    tooltipLabel: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    ariaLabel: 'Open tool',
    tooltipLabel: 'Open tool',
    disabled: false,
  },
  render: ({ ariaLabel, tooltipLabel, disabled }: ControlButtonStoryArgs) => (
    <ControlPanel>
      <ControlButton ariaLabel={ariaLabel} tooltipLabel={tooltipLabel} disabled={disabled}>
        <Layers />
      </ControlButton>
    </ControlPanel>
  ),
} satisfies Omit<Meta<ControlButtonStoryArgs>, 'component'> & {
  component: typeof ControlButton;
};

export default meta;
type Story = StoryObj<Meta<ControlButtonStoryArgs>>;

export const Default = {} satisfies Story;

export const Disabled = {
  args: {
    disabled: true,
  },
} satisfies Story;
