import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '../../generic/ControlPanel';
import { PanelPlacementToggle } from './PanelPlacementToggle';

type PanelPlacementToggleStoryArgs = {
  placement: 'right' | 'bottom';
  disabled: boolean;
};

const meta = {
  component: PanelPlacementToggle,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/panel/PanelPlacementToggle',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['onToggle', 'ariaLabel', 'tooltipLabel'],
    },
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['right', 'bottom'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    placement: 'right',
    disabled: false,
  },
  render: ({ placement, disabled }: PanelPlacementToggleStoryArgs) => (
    <ControlPanel>
      <PanelPlacementToggle placement={placement} disabled={disabled} onToggle={() => undefined} />
    </ControlPanel>
  ),
} satisfies Omit<Meta<PanelPlacementToggleStoryArgs>, 'component'> & {
  component: typeof PanelPlacementToggle;
};

export default meta;
type Story = StoryObj<Meta<PanelPlacementToggleStoryArgs>>;

export const Default = {} satisfies Story;

export const BottomPlacement = {
  args: {
    placement: 'bottom',
  },
} satisfies Story;

export const Disabled = {
  args: {
    disabled: true,
  },
} satisfies Story;

function ControlledStory({ disabled }: PanelPlacementToggleStoryArgs) {
  const [placement, setPlacement] = useState<'right' | 'bottom'>('right');

  return (
    <ControlPanel>
      <PanelPlacementToggle
        placement={placement}
        disabled={disabled}
        onToggle={() => setPlacement((current) => (current === 'right' ? 'bottom' : 'right'))}
      />
    </ControlPanel>
  );
}

export const Controlled = {
  render: (args: PanelPlacementToggleStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
