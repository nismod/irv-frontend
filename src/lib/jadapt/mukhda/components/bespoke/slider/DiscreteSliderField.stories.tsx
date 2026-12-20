import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

import { DiscreteSliderField } from './DiscreteSliderField';
import type { SliderFieldPresentation } from './sliderFieldStyles';

const labels = ['1×', '2×', '4×', '8×', '16×'];

type DiscreteSliderFieldStoryArgs = {
  label: string;
  stepCount: number;
  ariaLabel: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  srLabel: string;
  value: number;
  presentation?: SliderFieldPresentation;
};

const meta = {
  component: DiscreteSliderField,
  title: 'components/bespoke/slider/DiscreteSliderField',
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
    label: 'Zoom level',
    stepCount: 5,
    ariaLabel: 'Zoom level',
    info: 'Discrete steps with tick labels below the track.',
    infoLayout: 'edge',
    srLabel: 'More information about zoom level',
    value: 1,
  },
  decorators: [
    (Story, { args }) => (
      <div className={args.presentation === 'reading' ? 'max-w-md' : 'max-w-sm'}>
        <Story />
      </div>
    ),
  ],
  render: ({ value, info, ...args }: DiscreteSliderFieldStoryArgs) => (
    <DiscreteSliderField
      {...args}
      info={info || undefined}
      value={value}
      onValueChange={() => undefined}
      labels={labels}
    />
  ),
} satisfies Omit<Meta<DiscreteSliderFieldStoryArgs>, 'component'> & {
  component: typeof DiscreteSliderField;
};

export default meta;
type Story = StoryObj<Meta<DiscreteSliderFieldStoryArgs>>;

export const Default = {} satisfies Story;

export const Reading = {
  args: {
    presentation: 'reading',
  },
} satisfies Story;

export const WithInfoInline = {
  args: {
    label: 'Zoom level',
    info: 'Discrete steps with tick labels below the track.',
    infoLayout: 'inline',
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Story;

function WithFormattedReadoutStory() {
  const [current, setCurrent] = useState(1);

  return (
    <div className="max-w-sm">
      <DiscreteSliderField
        label="Zoom level"
        ariaLabel="Zoom level"
        stepCount={labels.length}
        labels={labels}
        value={current}
        onValueChange={setCurrent}
        formatValueReadout={(label) => `${label} zoom`}
      />
    </div>
  );
}

export const WithFormattedReadout = {
  render: () => <WithFormattedReadoutStory />,
} satisfies Story;

function ControlledStory({ value, info, ...args }: DiscreteSliderFieldStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="max-w-sm">
      <DiscreteSliderField
        {...args}
        info={info || undefined}
        value={current}
        onValueChange={setCurrent}
        labels={labels}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: DiscreteSliderFieldStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;

/** Dense steps with sparse under-track numbers (cyclone RP pattern). */
const denseStepLabels = [
  '10',
  '20',
  '30',
  '40',
  '50',
  '60',
  '70',
  '80',
  '90',
  '100',
  '200',
  '300',
  '400',
  '500',
  '1000',
  '5000',
  '10000',
];

function SparseTrackLabelsStory() {
  const [current, setCurrent] = useState(9);

  return (
    <div className="max-w-sm">
      <DiscreteSliderField
        label="Return period"
        ariaLabel="Return period"
        stepCount={denseStepLabels.length}
        labels={denseStepLabels}
        showLabelsFor={['10', '50', '100', '500', '1000', '5000', '10000']}
        value={current}
        onValueChange={setCurrent}
        formatValueReadout={(label) => `${label} years`}
        info="Ticks for every step; only landmark numbers under the track."
      />
    </div>
  );
}

export const SparseTrackLabels = {
  render: () => <SparseTrackLabelsStory />,
} satisfies Story;
