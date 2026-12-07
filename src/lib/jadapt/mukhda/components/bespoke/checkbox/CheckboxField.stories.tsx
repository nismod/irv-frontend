import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { CursorTooltipSwatch } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipSwatch';

import { CheckboxField } from './CheckboxField';

type CheckboxFieldStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  description: string;
  srLabel: string;
  checked: boolean;
};

const meta = {
  component: CheckboxField,
  title: 'components/bespoke/checkbox/CheckboxField',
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
    label: 'Email me updates',
    info: 'Occasional product news — no spam.',
    infoLayout: 'edge',
    description: '',
    srLabel: 'More information about email updates',
    checked: false,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: ({ checked, info, description, ...fieldArgs }: CheckboxFieldStoryArgs) => (
    <CheckboxField
      {...fieldArgs}
      info={info || undefined}
      description={description || undefined}
      checked={checked}
      onCheckedChange={() => undefined}
    />
  ),
} satisfies Omit<Meta<CheckboxFieldStoryArgs>, 'component'> & {
  component: typeof CheckboxField;
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const WithInfo = {
  args: {
    info: 'Occasional product news — no spam.',
    description: 'You can unsubscribe any time.',
  },
} satisfies Story;

export const WithInfoInline = {
  args: {
    label: 'Send me email updates about new dataset releases',
    info: 'Occasional product news — no spam.',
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

export const Checked = {
  args: {
    checked: true,
  },
} satisfies Story;

function ControlledStory({ checked, info, description, ...fieldArgs }: CheckboxFieldStoryArgs) {
  const [isChecked, setIsChecked] = useState(checked);

  return (
    <div className="max-w-sm">
      <CheckboxField
        {...fieldArgs}
        info={info || undefined}
        description={description || undefined}
        checked={isChecked}
        onCheckedChange={(next) => setIsChecked(next === true)}
      />
    </div>
  );
}

export const Controlled = {
  render: (args: CheckboxFieldStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;

/** Encoding marks before the label — circle and line geometries. */
function MarkedStory() {
  const [cement, setCement] = useState(true);
  const [transmission, setTransmission] = useState(true);

  return (
    <div className="flex max-w-sm flex-col gap-3">
      <CheckboxField
        label="Cement"
        checked={cement}
        onCheckedChange={(next) => setCement(next === true)}
        mark={<CursorTooltipSwatch color="oklch(0.82 0.04 85)" geometry="circle" />}
      />
      <CheckboxField
        label="Transmission"
        checked={transmission}
        onCheckedChange={(next) => setTransmission(next === true)}
        mark={<CursorTooltipSwatch color="oklch(0.75 0.14 75)" geometry="line" />}
      />
    </div>
  );
}

export const Marked = {
  render: () => <MarkedStory />,
} satisfies Story;
