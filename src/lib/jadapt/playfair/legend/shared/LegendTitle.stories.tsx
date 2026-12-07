import type { Meta, StoryObj } from '@storybook/react-vite';

import { LegendStoryIntrinsicHost } from '@/.storybook/legendStoryFixtures';

import { LegendTitle } from './LegendTitle';

type LegendTitleStoryArgs = {
  title: string;
  info: string;
  infoLayout: 'edge' | 'inline';
  srLabel: string;
};

const meta = {
  component: LegendTitle,
  title: 'legend/shared/LegendTitle',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      exclude: ['children'],
    },
  },
  argTypes: {
    infoLayout: {
      control: 'select',
      options: ['edge', 'inline'],
    },
  },
  args: {
    title: 'Population density',
    info: 'People per square kilometre in the selected area.',
    infoLayout: 'inline',
    srLabel: '',
  },
  render: ({ title, info, infoLayout, srLabel }: LegendTitleStoryArgs) => (
    <LegendStoryIntrinsicHost>
      <LegendTitle info={info || undefined} infoLayout={infoLayout} srLabel={srLabel || undefined}>
        {title}
      </LegendTitle>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Omit<Meta<LegendTitleStoryArgs>, 'component'> & {
  component: typeof LegendTitle;
};

export default meta;

type Story = StoryObj<Meta<LegendTitleStoryArgs>>;

export const Default = {
  args: {
    info: '',
  },
} satisfies Story;

export const WithInfoInline = {} satisfies Story;

export const WithInfoEdge = {
  args: {
    infoLayout: 'edge',
  },
} satisfies Story;

export const LongWrappingTitle = {
  args: {
    title: 'Mean annual cooling degree days by census tract',
    infoLayout: 'inline',
  },
  render: (args: LegendTitleStoryArgs) => (
    <LegendStoryIntrinsicHost widthClass="max-w-xs">
      <LegendTitle
        info={args.info || undefined}
        infoLayout={args.infoLayout}
        srLabel={args.srLabel || undefined}
      >
        {args.title}
      </LegendTitle>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;
