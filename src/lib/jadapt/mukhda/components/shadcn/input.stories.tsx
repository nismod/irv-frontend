import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './input';

const meta = {
  component: Input,
  title: 'components/shadcn/input',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: {
    disabled: false,
    placeholder: 'Type here…',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Invalid = {
  args: {
    'aria-invalid': true,
    defaultValue: 'Invalid value',
  },
} satisfies Story;
