import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

import { InputField } from './InputField';

type InputFieldStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  description: string;
  placeholder: string;
  srLabel: string;
  error: string;
  invalid: boolean;
  defaultValue: string;
};

function renderInputField({ info, description, error, ...args }: InputFieldStoryArgs) {
  return (
    <InputField
      {...args}
      info={info || undefined}
      description={description || undefined}
      error={error || undefined}
    />
  );
}

const meta = {
  component: InputField,
  title: 'components/bespoke/input/InputField',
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
    label: 'Display name',
    info: 'Shown on your public profile.',
    infoLayout: 'edge',
    description: '',
    placeholder: 'Enter a name',
    srLabel: 'More information about display name',
    error: '',
    invalid: false,
    defaultValue: '',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: (args: InputFieldStoryArgs) => renderInputField(args),
} satisfies Omit<Meta<InputFieldStoryArgs>, 'component'> & {
  component: typeof InputField;
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const WithInfo = {
  args: {
    info: 'Shown on your public profile.',
    description: '3–32 characters.',
  },
} satisfies Story;

export const WithInfoInline = {
  args: {
    label: 'Mean annual value by region',
    info: 'Average of the selected measure across features in the region.',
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

export const WithError = {
  args: {
    error: 'Name is too short.',
    invalid: true,
    defaultValue: 'A',
  },
} satisfies Story;

function ControlledStory(args: InputFieldStoryArgs) {
  const [value, setValue] = useState(args.defaultValue);

  return (
    <div className="max-w-sm">
      <InputField
        {...args}
        info={args.info || undefined}
        description={args.description || undefined}
        error={args.error || undefined}
        defaultValue={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: InputFieldStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
