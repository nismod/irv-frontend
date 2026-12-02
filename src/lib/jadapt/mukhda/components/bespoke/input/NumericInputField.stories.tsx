import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

import { NumericInputField } from './NumericInputField';

type NumericInputFieldStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  description: string;
  srLabel: string;
  error: string;
  invalid: boolean;
  value: number;
  commitOn: 'change' | 'blur';
};

const meta = {
  component: NumericInputField,
  title: 'components/bespoke/input/NumericInputField',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    infoLayout: {
      control: 'select',
      options: ['edge', 'inline'],
      description: 'Info icon placement — requires non-empty info.',
    },
    commitOn: {
      control: 'select',
      options: ['blur', 'change'],
    },
  },
  args: {
    label: 'Quantity',
    info: 'Used when estimating a total.',
    infoLayout: 'edge',
    description: '',
    srLabel: 'More information about quantity',
    error: '',
    invalid: false,
    value: 2,
    commitOn: 'blur',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: (args: NumericInputFieldStoryArgs) => <DefaultStory {...args} />,
} satisfies Omit<Meta<NumericInputFieldStoryArgs>, 'component'> & {
  component: typeof NumericInputField;
};

function DefaultStory({ info, description, error, value, ...args }: NumericInputFieldStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <NumericInputField
      {...args}
      info={info || undefined}
      description={description || undefined}
      error={error || undefined}
      value={current}
      onValueChange={setCurrent}
    />
  );
}

export default meta;
type Story = StoryObj<Meta<NumericInputFieldStoryArgs>>;

/** Clearing the field or entering text that is not a number restores the last value on blur. */
export const Default = {} satisfies Story;

export const CommitOnChange = {
  args: {
    commitOn: 'change',
  },
} satisfies Story;
