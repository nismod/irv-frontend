import type { Meta, StoryObj } from '@storybook/react-vite';

import type { LabelWithInfoLayout } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { Input } from '@/lib/mukhda/components/shadcn/input';

import { LabeledField } from './LabeledField';

type LabeledFieldStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  description: string;
  error: string;
  invalid: boolean;
  srLabel: string;
  showAccessory: boolean;
};

function LabeledFieldStory({
  label,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  showAccessory,
}: LabeledFieldStoryArgs) {
  return (
    <LabeledField
      label={label}
      info={info || undefined}
      infoLayout={infoLayout}
      description={description || undefined}
      error={error || undefined}
      invalid={invalid}
      srLabel={srLabel}
      labelAccessory={
        showAccessory ? (
          <TypeText step="meta" emphasis="muted">
            42%
          </TypeText>
        ) : undefined
      }
    >
      <Input placeholder="My project" aria-invalid={invalid || undefined} />
    </LabeledField>
  );
}

const meta = {
  component: LabeledField,
  title: 'components/bespoke/field/LabeledField',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { exclude: ['children'] },
  },
  argTypes: {
    label: { control: 'text' },
    info: { control: 'text' },
    infoLayout: {
      control: 'select',
      options: ['edge', 'inline'],
      description: 'Info icon placement — requires non-empty info.',
    },
    description: { control: 'text' },
    error: { control: 'text' },
    invalid: { control: 'boolean' },
    srLabel: { control: 'text' },
    showAccessory: { control: 'boolean' },
  },
  args: {
    label: 'Project name',
    info: 'Used in exports and shared links.',
    infoLayout: 'edge',
    description: '',
    error: '',
    srLabel: 'More information about project name',
    invalid: false,
    showAccessory: false,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: (args: LabeledFieldStoryArgs) => <LabeledFieldStory {...args} />,
} satisfies Omit<Meta<LabeledFieldStoryArgs>, 'component'> & {
  component: typeof LabeledField;
};

export default meta;
type Story = StoryObj<Meta<LabeledFieldStoryArgs>>;

export const Default = {} satisfies Story;

export const WithInfoInline = {
  args: {
    label: 'Mean annual cooling degree days by census tract',
    info: 'People per square kilometre in the selected area.',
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

export const WithAccessory = {
  args: {
    showAccessory: true,
  },
} satisfies Story;

export const WithError = {
  args: {
    error: 'Project name is required.',
    invalid: true,
  },
} satisfies Story;
