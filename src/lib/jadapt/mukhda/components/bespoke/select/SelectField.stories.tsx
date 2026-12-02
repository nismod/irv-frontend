import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';

import { SelectField } from './SelectField';
import type { SelectOption } from './selectOption';

const fruitOptions: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

type SelectFieldStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  description: string;
  placeholder: string;
  srLabel: string;
  value: string;
};

const meta = {
  component: SelectField,
  title: 'components/bespoke/select/SelectField',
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
    label: 'Fruit',
    info: 'Choose one fruit from the list.',
    infoLayout: 'edge',
    description: '',
    placeholder: 'Select fruit…',
    srLabel: 'More information about fruit',
    value: 'apple',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: ({ value, info, description, ...args }: SelectFieldStoryArgs) => (
    <SelectField
      {...args}
      info={info || undefined}
      description={description || undefined}
      options={fruitOptions}
      value={value}
      onValueChange={() => undefined}
    />
  ),
} satisfies Omit<Meta<SelectFieldStoryArgs>, 'component'> & {
  component: typeof SelectField;
};

export default meta;
type Story = StoryObj<Meta<SelectFieldStoryArgs>>;

export const Default = {} satisfies Story;

export const WithInfoInline = {
  args: {
    label: 'Preferred fruit for seasonal export reporting',
    info: 'Choose one fruit from the list.',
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

export const Grouped = {
  render: () => (
    <div className="max-w-sm">
      <SelectField
        label="Produce"
        placeholder="Select item…"
        value="lemon"
        onValueChange={() => undefined}
        groups={[
          {
            label: 'Citrus',
            options: [
              { value: 'lemon', label: 'Lemon' },
              { value: 'lime', label: 'Lime' },
            ],
          },
          {
            label: 'Berries',
            options: [
              { value: 'strawberry', label: 'Strawberry' },
              { value: 'blueberry', label: 'Blueberry' },
            ],
          },
        ]}
      />
    </div>
  ),
} satisfies Story;

export const WithOptionDescription = {
  render: () => (
    <div className="max-w-sm">
      <SelectField
        label="Fruit"
        placeholder="Select fruit…"
        value="cherry"
        onValueChange={() => undefined}
        options={[
          { value: 'apple', label: 'Apple', description: 'A crisp fruit.' },
          { value: 'banana', label: 'Banana' },
          {
            value: 'cherry',
            label: 'Cherry',
            description:
              'A small stone fruit with a short season. The second line is clamped so a long note does not stretch the row.',
          },
        ]}
      />
    </div>
  ),
} satisfies Story;

function ControlledStory({ value, info, description, ...args }: SelectFieldStoryArgs) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="max-w-sm">
      <SelectField
        {...args}
        info={info || undefined}
        description={description || undefined}
        options={fruitOptions}
        value={current}
        onValueChange={setCurrent}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: SelectFieldStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
