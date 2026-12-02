import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

function SelectExample({
  value,
  onValueChange,
}: {
  value: string;
  onValueChange: (value: string) => void;
}) {
  return (
    <Select value={value} onValueChange={(next) => next && onValueChange(next)}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Choose fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cherry">Cherry</SelectItem>
      </SelectContent>
    </Select>
  );
}

const meta = {
  component: Select,
  title: 'components/shadcn/select',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  render: () => <SelectExample value="apple" onValueChange={() => undefined} />,
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

function ControlledStory() {
  const [value, setValue] = useState('apple');
  return <SelectExample value={value} onValueChange={setValue} />;
}

export const Controlled = {
  render: () => <ControlledStory />,
} satisfies Story;
