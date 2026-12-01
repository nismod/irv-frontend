import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '../../generic/ControlPanel';
import { panelToggleControls, type PanelToggleControlsProps } from './PanelToggleControls';

/** Story-only wrapper — documents panelToggleControls composition in ControlPanel. */
function PanelToggleControlsDemo(props: PanelToggleControlsProps) {
  return <ControlPanel>{panelToggleControls(props)}</ControlPanel>;
}

const meta = {
  component: PanelToggleControlsDemo,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/panel/PanelToggleControls',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['onVisibilityToggle', 'onPlacementToggle'],
    },
  },
  argTypes: {
    panelOpen: { control: 'boolean' },
    placement: {
      control: 'select',
      options: ['right', 'bottom'],
    },
    placementDisabled: { control: 'boolean' },
    visibilityAriaLabel: { control: 'text' },
  },
  args: {
    panelOpen: true,
    placement: 'right',
    placementDisabled: false,
    visibilityAriaLabel: 'Toggle detail panel',
    onVisibilityToggle: () => undefined,
    onPlacementToggle: () => undefined,
  },
  render: (args: PanelToggleControlsProps) => <PanelToggleControlsDemo {...args} />,
} satisfies Omit<Meta<PanelToggleControlsProps>, 'component'> & {
  component: typeof PanelToggleControlsDemo;
};

export default meta;
type Story = StoryObj<Meta<PanelToggleControlsProps>>;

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

export const PlacementDisabled = {
  args: {
    placementDisabled: true,
  },
} satisfies Story;

/** Visibility only — no placement handler, so the flip button is absent. */
export const VisibilityOnly = {
  render: (args: PanelToggleControlsProps) => (
    <PanelToggleControlsDemo
      panelOpen={args.panelOpen}
      placement={args.placement}
      onVisibilityToggle={args.onVisibilityToggle}
      placementDisabled={args.placementDisabled}
      visibilityAriaLabel={args.visibilityAriaLabel}
    />
  ),
} satisfies Story;

function ControlledStory(args: PanelToggleControlsProps) {
  const [panelOpen, setPanelOpen] = useState(args.panelOpen);
  const [placement, setPlacement] = useState(args.placement);

  return (
    <PanelToggleControlsDemo
      {...args}
      panelOpen={panelOpen}
      placement={placement}
      onVisibilityToggle={() => setPanelOpen((open) => !open)}
      onPlacementToggle={() =>
        setPlacement((current) => (current === 'right' ? 'bottom' : 'right'))
      }
    />
  );
}

export const Controlled = {
  render: (args: PanelToggleControlsProps) => <ControlledStory {...args} />,
} satisfies Story;
