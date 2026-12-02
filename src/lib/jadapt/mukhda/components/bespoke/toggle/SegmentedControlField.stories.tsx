import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

import type { SegmentedControlOption } from './SegmentedControl';
import { SegmentedControlField } from './SegmentedControlField';

const alignOptions: SegmentedControlOption<string>[] = [
  { id: 'start', label: 'Start' },
  { id: 'center', label: 'Center' },
  { id: 'end', label: 'End' },
];

type SegmentedControlFieldStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  description: string;
  ariaLabel: string;
  srLabel: string;
  value: string;
};

const meta = {
  component: SegmentedControlField,
  title: 'components/bespoke/toggle/SegmentedControlField',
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
    label: 'Alignment',
    info: 'Horizontal alignment for panel content.',
    infoLayout: 'edge',
    description: '',
    ariaLabel: 'Alignment',
    srLabel: 'More information about alignment',
    value: 'center',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: ({ value, info, description, ...args }: SegmentedControlFieldStoryArgs) => (
    <SegmentedControlField
      {...args}
      info={info || undefined}
      description={description || undefined}
      options={alignOptions}
      value={value}
      onValueChange={() => undefined}
    />
  ),
} satisfies Omit<Meta<SegmentedControlFieldStoryArgs>, 'component'> & {
  component: typeof SegmentedControlField;
};

export default meta;
type Story = StoryObj<Meta<SegmentedControlFieldStoryArgs>>;

export const Default = {} satisfies Story;

export const WithInfo = {
  args: {
    info: 'Horizontal alignment for panel content.',
    description: 'Applies to the active panel only.',
  },
} satisfies Story;

export const WithInfoInline = {
  args: {
    label: 'Horizontal alignment for the detail panel body',
    info: 'Horizontal alignment for panel content.',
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

function ControlledStory({ value, info, description, ...args }: SegmentedControlFieldStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="max-w-sm">
      <SegmentedControlField
        {...args}
        info={info || undefined}
        description={description || undefined}
        options={alignOptions}
        value={current}
        onValueChange={setCurrent}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: SegmentedControlFieldStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
