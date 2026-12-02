import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '../generic/ControlPanel';
import { MapStyleControlButton, type MapStyle } from './MapStyleControlButton';

type MapStyleControlButtonStoryArgs = {
  value: MapStyle;
  showLabels: boolean;
};

const meta = {
  component: MapStyleControlButton,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/MapStyleControlButton',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['onValueChange', 'onShowLabelsChange', 'defaultOpen'],
    },
  },
  argTypes: {
    value: { control: 'select', options: ['streets', 'satellite'] },
    showLabels: { control: 'boolean' },
  },
  args: {
    value: 'streets',
    showLabels: true,
  },
  render: ({ value, showLabels }: MapStyleControlButtonStoryArgs) => (
    <ControlPanel>
      <MapStyleControlButton
        value={value}
        onValueChange={() => undefined}
        showLabels={showLabels}
        onShowLabelsChange={() => undefined}
      />
    </ControlPanel>
  ),
} satisfies Omit<Meta<MapStyleControlButtonStoryArgs>, 'component'> & {
  component: typeof MapStyleControlButton;
};

export default meta;
type Story = StoryObj<Meta<MapStyleControlButtonStoryArgs>>;

export const Default = {} satisfies Story;

export const Open = {
  render: ({ value, showLabels }: MapStyleControlButtonStoryArgs) => (
    <ControlPanel>
      <MapStyleControlButton
        value={value}
        onValueChange={() => undefined}
        showLabels={showLabels}
        onShowLabelsChange={() => undefined}
        defaultOpen
      />
    </ControlPanel>
  ),
} satisfies Story;

function ControlledStory({ value, showLabels }: MapStyleControlButtonStoryArgs) {
  const [style, setStyle] = useState(value);
  const [labelsVisible, setLabelsVisible] = useState(showLabels);

  return (
    <ControlPanel>
      <MapStyleControlButton
        value={style}
        onValueChange={setStyle}
        showLabels={labelsVisible}
        onShowLabelsChange={setLabelsVisible}
      />
    </ControlPanel>
  );
}

export const Controlled = {
  render: (args: MapStyleControlButtonStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
