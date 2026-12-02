import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Slider } from '@/lib/mukhda/components/shadcn/slider';

import { MarkedSlider } from './MarkedSlider';

type MarkedSliderStoryArgs = {
  count: number;
  size: 'default' | 'compact';
  ariaLabel: string;
  showLabels: boolean;
  value: number;
};

const meta = {
  component: MarkedSlider,
  title: 'components/bespoke/slider/MarkedSlider',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    count: 5,
    size: 'default',
    ariaLabel: 'Zoom level',
    showLabels: true,
    value: 1,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: ({ count, size, ariaLabel, showLabels, value }: MarkedSliderStoryArgs) => {
    const labels = showLabels
      ? Array.from({ length: count }, (_, index) => `${index + 1}×`)
      : undefined;

    return (
      <MarkedSlider
        value={value}
        onValueChange={() => undefined}
        count={count}
        labels={labels}
        ariaLabel={ariaLabel}
        size={size}
      />
    );
  },
} satisfies Omit<Meta<MarkedSliderStoryArgs>, 'component'> & {
  component: typeof MarkedSlider;
};

export default meta;
type Story = StoryObj<Meta<MarkedSliderStoryArgs>>;

export const Default = {} satisfies Story;

export const Compact = {
  args: {
    size: 'compact',
  },
} satisfies Story;

export const WithoutLabels = {
  args: {
    showLabels: false,
  },
} satisfies Story;

function ControlledStory({ count, size, ariaLabel, showLabels, value }: MarkedSliderStoryArgs) {
  const [current, setCurrent] = useState(value);
  const labels = showLabels
    ? Array.from({ length: count }, (_, index) => `${index + 1}×`)
    : undefined;

  return (
    <div className="max-w-sm">
      <MarkedSlider
        value={current}
        onValueChange={setCurrent}
        count={count}
        labels={labels}
        ariaLabel={ariaLabel}
        size={size}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: MarkedSliderStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;

function WithContinuousSliderStory() {
  const [continuous, setContinuous] = useState([40]);
  const [discrete, setDiscrete] = useState(1);

  return (
    <div className="flex max-w-sm flex-col gap-6">
      <Slider
        value={continuous}
        onValueChange={(next) => {
          setContinuous(Array.isArray(next) ? [...next] : [next]);
        }}
        max={100}
        step={1}
        aria-label="Continuous opacity"
      />
      <MarkedSlider
        value={discrete}
        onValueChange={setDiscrete}
        count={5}
        labels={['1×', '2×', '4×', '8×', '16×']}
        ariaLabel="Discrete zoom level"
      />
    </div>
  );
}

export const WithContinuousSlider = {
  render: () => <WithContinuousSliderStory />,
} satisfies Story;
