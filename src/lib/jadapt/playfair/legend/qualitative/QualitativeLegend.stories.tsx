import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { DEFAULT_NA_LEGEND_LABEL } from '@/lib/playfair/format/engine/missing';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import {
  buildSequentialColorScale,
  buildThresholdColorScale,
} from '@/lib/playfair/scales/channels/color/colorScale';

import { LegendStoryIntrinsicHost } from '@/.storybook/legendStoryFixtures';

import { LegendFrame } from '../shared/LegendFrame';
import { LegendTitle } from '../shared/LegendTitle';
import { QualitativeLegend } from './QualitativeLegend';

const SAMPLE_ITEMS = [
  { id: 'forest', label: 'Forest', color: '#2ca02c' },
  { id: 'water', label: 'Water', color: '#1f77b4' },
  { id: 'urban', label: 'Urban', color: '#9467bd' },
  { id: 'bare', label: 'Bare', color: '#d62728', muted: true },
];

const integerFormatter = createNumberFormatter({ kind: 'integer' });

const thresholdEncoding = buildThresholdColorScale({
  thresholds: [10, 50, 100],
  range: ['#edf8fb', '#b2e2e2', '#66c2a4', '#238b45'],
  formatValue: integerFormatter,
});

const percentileEncoding = buildThresholdColorScale({
  thresholds: [25, 50, 75],
  range: ['#fee5d9', '#fcae91', '#fb6a4a', '#a50f15'],
  formatValue: createNumberFormatter({ kind: 'd3', pattern: '.0f' }),
});

const meta = {
  component: QualitativeLegend,
  title: 'legend/qualitative/QualitativeLegend',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { exclude: ['className', 'itemClassName', 'swatchClassName'] },
  },
  argTypes: {
    layout: {
      control: 'select',
      options: ['column', 'grid'],
    },
  },
} satisfies Meta<typeof QualitativeLegend>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Column: Story = {
  args: {
    items: SAMPLE_ITEMS,
    layout: 'column',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <QualitativeLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

export const Default = Column;

export const Grid: Story = {
  args: {
    items: SAMPLE_ITEMS,
    layout: 'grid',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <QualitativeLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

export const WithMissing: Story = {
  args: {
    items: [
      ...SAMPLE_ITEMS,
      {
        id: 'missing',
        label: DEFAULT_NA_LEGEND_LABEL,
        color: 'rgb(200, 200, 200)',
        muted: true,
      },
    ],
    layout: 'grid',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <QualitativeLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

export const ThresholdBins: Story = {
  args: {
    items: thresholdEncoding?.legendEntries ?? [],
    layout: 'column',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <QualitativeLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

export const ThresholdBinsWithMissing: Story = {
  args: {
    items: [
      {
        id: 'missing',
        label: DEFAULT_NA_LEGEND_LABEL,
        color: 'rgb(200, 200, 200)',
        muted: true,
      },
      ...(thresholdEncoding?.legendEntries ?? []),
    ],
    layout: 'grid',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <QualitativeLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

export const LinearSteps: Story = {
  args: {
    items: [],
  },
  render: () => {
    const encoding = buildSequentialColorScale([1, 50, 100], {
      domainSpec: { kind: 'continuous', mode: 'observed', filter: 'positive' },
    });
    const formatter = createNumberFormatter({ kind: 'compact' });

    if (!encoding) {
      return (
        <TypeText as="p" step="body" emphasis="muted">
          No domain resolved.
        </TypeText>
      );
    }

    return (
      <LegendStoryIntrinsicHost>
        <QualitativeLegend items={encoding.legendSteps(5, formatter)} />
      </LegendStoryIntrinsicHost>
    );
  },
};

export const FramedWithGrid: Story = {
  args: {
    items: percentileEncoding?.legendEntries ?? [],
    layout: 'grid',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <LegendFrame
        className="w-full"
        header={
          <LegendTitle info="Values grouped into percentile-based bins.">
            Percentile bins
          </LegendTitle>
        }
      >
        <QualitativeLegend {...args} />
      </LegendFrame>
    </LegendStoryIntrinsicHost>
  ),
};
