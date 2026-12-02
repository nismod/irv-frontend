import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { EditableNumericInput } from './EditableNumericInput';

type EditableNumericInputStoryArgs = {
  decimalPlaces: number;
  commitOn: 'change' | 'blur';
  value: number;
};

const meta = {
  component: EditableNumericInput,
  title: 'components/bespoke/input/EditableNumericInput',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    decimalPlaces: 1,
    commitOn: 'blur',
    value: 12.5,
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
  render: ({ decimalPlaces, commitOn, value }: EditableNumericInputStoryArgs) => (
    <EditableNumericInput
      value={value}
      onCommit={() => undefined}
      decimalPlaces={decimalPlaces}
      commitOn={commitOn}
      aria-label="Numeric value"
    />
  ),
} satisfies Omit<Meta<EditableNumericInputStoryArgs>, 'component'> & {
  component: typeof EditableNumericInput;
};

export default meta;
type Story = StoryObj<Meta<EditableNumericInputStoryArgs>>;

export const Default = {} satisfies Story;

export const CommitOnChange = {
  args: {
    commitOn: 'change',
  },
} satisfies Story;

function ControlledStory({ decimalPlaces, commitOn, value }: EditableNumericInputStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="max-w-xs">
      <EditableNumericInput
        value={current}
        onCommit={setCurrent}
        decimalPlaces={decimalPlaces}
        commitOn={commitOn}
        aria-label="Numeric value"
      />
    </div>
  );
}

export const Controlled = {
  render: (args: EditableNumericInputStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
