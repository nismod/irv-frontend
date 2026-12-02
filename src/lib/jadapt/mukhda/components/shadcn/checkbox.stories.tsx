import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Checkbox } from './checkbox';
import { Label } from './label';

const meta = {
  component: Checkbox,
  title: 'components/shadcn/checkbox',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="checkbox-demo" checked={false} onCheckedChange={() => undefined} />
      <Label htmlFor="checkbox-demo">Accept terms</Label>
    </div>
  ),
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

function ControlledStory() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        id="checkbox-controlled"
        checked={checked}
        onCheckedChange={(next) => setChecked(next === true)}
      />
      <Label htmlFor="checkbox-controlled">Accept terms</Label>
    </div>
  );
}

export const Controlled = {
  render: () => <ControlledStory />,
} satisfies Story;
