import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

import { ContinuousSliderField } from './ContinuousSliderField';
import type { SliderFieldPresentation } from './sliderFieldStyles';

type ContinuousSliderFieldStoryArgs = {
  label: string;
  ariaLabel: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  srLabel: string;
  value: number;
  min: number;
  max: number;
  step: number;
  presentation?: SliderFieldPresentation;
};

const meta = {
  component: ContinuousSliderField,
  title: 'components/bespoke/slider/ContinuousSliderField',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    infoLayout: {
      control: 'select',
      options: ['edge', 'inline'],
      description: 'Info icon placement — requires non-empty info.',
    },
  },
  args: {
    label: 'Threshold',
    ariaLabel: 'Threshold',
    info: 'Raise for a looser setting; lower for a stricter one.',
    infoLayout: 'inline',
    srLabel: 'More information about threshold',
    value: 0.4,
    min: 0,
    max: 1,
    step: 0.01,
  },
  decorators: [
    (Story, { args }) => (
      <div className={args.presentation === 'reading' ? 'max-w-md' : 'max-w-sm'}>
        <Story />
      </div>
    ),
  ],
  render: ({ value, info, ...args }: ContinuousSliderFieldStoryArgs) => (
    <ContinuousSliderField
      {...args}
      info={info || undefined}
      value={value}
      onValueChange={() => undefined}
      formatValueReadout={(v) => v.toFixed(2)}
    />
  ),
} satisfies Omit<Meta<ContinuousSliderFieldStoryArgs>, 'component'> & {
  component: typeof ContinuousSliderField;
};

export default meta;
type Story = StoryObj<Meta<ContinuousSliderFieldStoryArgs>>;

export const Default = {} satisfies Story;

function ControlledStory({ value, info, ...args }: ContinuousSliderFieldStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="max-w-sm">
      <ContinuousSliderField
        {...args}
        info={info || undefined}
        value={current}
        onValueChange={setCurrent}
        formatValueReadout={(v) => v.toFixed(2)}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: ContinuousSliderFieldStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;

export const Disabled = {
  args: {
    value: 0.4,
  },
  render: ({ value, info, ...args }: ContinuousSliderFieldStoryArgs) => (
    <div className="max-w-sm">
      <ContinuousSliderField
        {...args}
        info={info || undefined}
        value={value}
        onValueChange={() => undefined}
        formatValueReadout={(v) => v.toFixed(2)}
        disabled
      />
    </div>
  ),
} satisfies Story;

const cutMarks = [
  { value: 0, label: '0' },
  { value: 0.25, label: '0.25' },
  { value: 0.5, label: '0.5' },
  { value: 0.75, label: '0.75' },
  { value: 1, label: '1' },
] as const;

function WithMarksStory({ value, info, ...args }: ContinuousSliderFieldStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <ContinuousSliderField
      {...args}
      info={info || undefined}
      value={current}
      onValueChange={setCurrent}
      formatValueReadout={(v) => v.toFixed(2)}
      marks={cutMarks}
    />
  );
}

export const WithMarks = {
  render: (args: ContinuousSliderFieldStoryArgs) => <WithMarksStory {...args} />,
} satisfies Story;

export const Reading = {
  args: {
    presentation: 'reading',
  },
  render: (args: ContinuousSliderFieldStoryArgs) => <WithMarksStory {...args} />,
} satisfies Story;
