import type { Meta, StoryObj } from '@storybook/react-vite';

import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import {
  LabelWithInfo,
  type LabelWithInfoIconAlign,
  type LabelWithInfoLayout,
} from './LabelWithInfo';

type LabelWithInfoStoryArgs = {
  label: string;
  info: string;
  infoLayout: LabelWithInfoLayout;
  infoIconAlign: LabelWithInfoIconAlign;
  srLabel: string;
  /** Story-only: which type step to render the label at. */
  labelStep: 'label' | 'meta';
};

function LabelWithInfoStory({
  label,
  info,
  infoLayout,
  infoIconAlign,
  srLabel,
  labelStep,
}: LabelWithInfoStoryArgs) {
  return (
    <LabelWithInfo
      label={<span className={typeClassName({ step: labelStep })}>{label}</span>}
      info={info || undefined}
      infoLayout={infoLayout}
      infoIconAlign={infoIconAlign}
      srLabel={srLabel || undefined}
    />
  );
}

const meta = {
  component: LabelWithInfo,
  title: 'components/bespoke/label/LabelWithInfo',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { exclude: ['label'] },
  },
  argTypes: {
    label: { control: 'text' },
    info: { control: 'text' },
    srLabel: { control: 'text' },
    infoLayout: {
      control: 'select',
      options: ['edge', 'inline'],
    },
    infoIconAlign: {
      control: 'select',
      options: ['center', 'optical'],
    },
    labelStep: {
      control: 'select',
      options: ['label', 'meta'],
    },
  },
  args: {
    label: 'Population density',
    info: 'People per square kilometre in the selected area.',
    infoLayout: 'edge',
    infoIconAlign: 'center',
    srLabel: 'About population density',
    labelStep: 'label',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: (args: LabelWithInfoStoryArgs) => <LabelWithInfoStory {...args} />,
} satisfies Meta<LabelWithInfoStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Inline = {
  args: {
    infoLayout: 'inline',
  },
} satisfies Story;

export const SingleLineInline = {
  args: {
    label: 'Population density',
    infoLayout: 'inline',
  },
} satisfies Story;

export const InlineOpticalMeta = {
  args: {
    label: 'Facilities',
    infoLayout: 'inline',
    infoIconAlign: 'optical',
    labelStep: 'meta',
    srLabel: 'About facilities',
  },
} satisfies Story;

export const LongWrappingTitle = {
  args: {
    label: 'Mean annual cooling degree days by census tract',
    infoLayout: 'inline',
  },
  render: (args: LabelWithInfoStoryArgs) => (
    <div className="max-w-xs">
      <LabelWithInfoStory {...args} />
    </div>
  ),
} satisfies Story;

export const LabelOnly = {
  args: {
    info: '',
  },
} satisfies Story;
