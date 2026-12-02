import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import {
  SegmentedControl,
  type SegmentedControlOption,
  type SegmentedControlSize,
} from './SegmentedControl';

const viewOptions: SegmentedControlOption<string>[] = [
  { id: 'list', label: 'List' },
  { id: 'grid', label: 'Grid' },
  { id: 'map', label: 'Map' },
];

type SegmentedControlStoryArgs = {
  ariaLabel: string;
  value: string;
  size: SegmentedControlSize;
  invalid: boolean;
  options: SegmentedControlOption<string>[];
  onValueChange: (value: string) => void;
};

const meta = {
  component: SegmentedControl,
  title: 'components/bespoke/toggle/SegmentedControl',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['options', 'onValueChange', 'ariaLabelledBy', 'id', 'className'],
    },
  },
  argTypes: {
    value: {
      control: 'select',
      options: ['list', 'grid', 'map'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    invalid: { control: 'boolean' },
    onValueChange: { action: 'valueChanged' },
  },
  args: {
    ariaLabel: 'View mode',
    value: 'list',
    size: 'md',
    invalid: false,
    options: viewOptions,
    onValueChange: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: ({
    ariaLabel,
    value,
    size,
    invalid,
    options,
    onValueChange,
  }: SegmentedControlStoryArgs) => (
    <SegmentedControl
      options={options}
      value={value}
      onValueChange={onValueChange}
      ariaLabel={ariaLabel}
      size={size}
      invalid={invalid}
    />
  ),
} satisfies Omit<Meta<SegmentedControlStoryArgs>, 'component'> & {
  component: typeof SegmentedControl;
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const WithDisabledOption = {
  render: () => (
    <div className="max-w-sm">
      <SegmentedControl
        ariaLabel="View mode"
        value="list"
        onValueChange={() => undefined}
        options={[
          { id: 'list', label: 'List' },
          { id: 'grid', label: 'Grid', disabled: true },
          { id: 'map', label: 'Map' },
        ]}
      />
    </div>
  ),
} satisfies Story;

export const Sizes = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <SegmentedControl
          key={size}
          size={size}
          ariaLabel={`View mode (${size})`}
          value="list"
          onValueChange={() => undefined}
          options={viewOptions}
        />
      ))}
    </div>
  ),
} satisfies Story;

function ControlledStory({ ariaLabel, value, size, invalid, options }: SegmentedControlStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="max-w-sm">
      <SegmentedControl
        options={options}
        value={current}
        onValueChange={setCurrent}
        ariaLabel={ariaLabel}
        size={size}
        invalid={invalid}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: SegmentedControlStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
