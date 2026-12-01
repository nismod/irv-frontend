import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

import { FieldColumns } from './FieldColumns';

const startOptions: SelectOption[] = [
  { value: 'jan', label: 'January' },
  { value: 'apr', label: 'April' },
];

const endOptions: SelectOption[] = [
  { value: 'jun', label: 'June' },
  { value: 'dec', label: 'December' },
];

const unitOptions: SelectOption[] = [
  { value: 'metric', label: 'Metric' },
  { value: 'imperial', label: 'Imperial' },
];

const meta = {
  component: FieldColumns,
  title: 'components/bespoke/field/FieldColumns',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { exclude: ['children'] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FieldColumns>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Start and end share a row; unit stays full width underneath. */
function DefaultStory() {
  const [start, setStart] = useState('jan');
  const [end, setEnd] = useState('dec');
  const [unit, setUnit] = useState('metric');

  return (
    <div className="flex flex-col gap-(--muk-card-body-section-gap)">
      <FieldColumns>
        <SelectField label="Start" options={startOptions} value={start} onValueChange={setStart} />
        <SelectField
          label="End"
          info="Last month included in the range"
          srLabel="About end month"
          options={endOptions}
          value={end}
          onValueChange={setEnd}
        />
      </FieldColumns>
      <SelectField
        label="Unit"
        info="Display units for the readout"
        srLabel="About unit"
        options={unitOptions}
        value={unit}
        onValueChange={setUnit}
      />
    </div>
  );
}

export const Default = {
  render: () => <DefaultStory />,
} as unknown as Story;
