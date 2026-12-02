import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '../../generic/ControlPanel';
import { PanelVisibilityToggle } from './PanelVisibilityToggle';

type PanelVisibilityToggleStoryArgs = {
  panelOpen: boolean;
  placement: 'right' | 'bottom';
  ariaLabel: string;
  disabled: boolean;
};

const meta = {
  component: PanelVisibilityToggle,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/panel/PanelVisibilityToggle',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['onToggle', 'tooltipLabel'],
    },
  },
  argTypes: {
    panelOpen: { control: 'boolean' },
    placement: {
      control: 'select',
      options: ['right', 'bottom'],
    },
    ariaLabel: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    panelOpen: true,
    placement: 'right',
    ariaLabel: 'Toggle detail panel',
    disabled: false,
  },
  render: ({ panelOpen, placement, ariaLabel, disabled }: PanelVisibilityToggleStoryArgs) => (
    <ControlPanel>
      <PanelVisibilityToggle
        panelOpen={panelOpen}
        placement={placement}
        ariaLabel={ariaLabel}
        disabled={disabled}
        onToggle={() => undefined}
      />
    </ControlPanel>
  ),
} satisfies Omit<Meta<PanelVisibilityToggleStoryArgs>, 'component'> & {
  component: typeof PanelVisibilityToggle;
};

export default meta;
type Story = StoryObj<Meta<PanelVisibilityToggleStoryArgs>>;

export const Default = {} satisfies Story;

export const PanelHidden = {
  args: {
    panelOpen: false,
  },
} satisfies Story;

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

function ControlledStory({
  panelOpen,
  placement,
  ariaLabel,
  disabled,
}: PanelVisibilityToggleStoryArgs) {
  const [open, setOpen] = useState(panelOpen);

  return (
    <ControlPanel>
      <PanelVisibilityToggle
        panelOpen={open}
        placement={placement}
        ariaLabel={ariaLabel}
        disabled={disabled}
        onToggle={() => setOpen((current) => !current)}
      />
    </ControlPanel>
  );
}

export const Controlled = {
  render: (args: PanelVisibilityToggleStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
