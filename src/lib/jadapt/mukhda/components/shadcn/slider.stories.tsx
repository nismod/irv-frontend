import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Slider } from './slider';
import type { SliderVariant } from './sliderVariants';

type SliderStoryArgs = {
  variant: SliderVariant;
  value: number;
};

const meta = {
  component: Slider,
  title: 'components/shadcn/slider',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    variant: 'default',
    value: 40,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'shadcn-legacy'],
    },
    value: { control: { type: 'number', min: 0, max: 100, step: 1 } },
  },
  render: ({ variant, value }: SliderStoryArgs) => (
    <div className="max-w-sm">
      <Slider
        variant={variant}
        value={[value]}
        onValueChange={() => undefined}
        max={100}
        step={1}
        aria-label="Volume"
      />
    </div>
  ),
} satisfies Omit<Meta<SliderStoryArgs>, 'component'> & {
  component: typeof Slider;
};

export default meta;
type Story = StoryObj<Meta<SliderStoryArgs>>;

export const Default = {} satisfies Story;

export const ShadcnLegacy = {
  args: {
    variant: 'shadcn-legacy',
  },
} satisfies Story;

function ControlledStory({ variant, value }: SliderStoryArgs) {
  const [sliderValue, setSliderValue] = useState([value]);

  return (
    <div className="max-w-sm">
      <Slider
        variant={variant}
        value={sliderValue}
        onValueChange={(next) => {
          setSliderValue(Array.isArray(next) ? [...next] : [next]);
        }}
        max={100}
        step={1}
        aria-label="Volume"
      />
    </div>
  );
}

export const Controlled = {
  render: (args: SliderStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
