import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { DEFAULT_NA_LEGEND_LABEL } from '@/lib/playfair/format/engine/missing';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import { colorStopsToSvgStops } from '@/lib/playfair/scales/channels/color/colorStopsToSvgStops';
import { formatLegendDomainFromContext } from '@/lib/playfair/scales/channels/color/legendBoundLabels';

import {
  LegendStoryIntrinsicHost,
  LegendStoryMeasuredHost,
} from '@/.storybook/legendStoryFixtures';

import { LegendFrame } from '../shared/LegendFrame';
import { LegendTitle } from '../shared/LegendTitle';
import { ContinuousColorLegend } from './ContinuousColorLegend';

const SAMPLE_STOPS = [
  { offset: '0%', color: '#ffffcc' },
  { offset: '25%', color: '#a1dab4' },
  { offset: '50%', color: '#41b6c4' },
  { offset: '75%', color: '#2c7fb8' },
  { offset: '100%', color: '#253494' },
];

const meta = {
  component: ContinuousColorLegend,
  title: 'legend/continuous/ContinuousColorLegend',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      exclude: ['className', 'leadingItems', 'trailingItems', 'barWidth'],
    },
  },
  argTypes: {
    stops: { control: false },
  },
} satisfies Meta<typeof ContinuousColorLegend>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    stops: SAMPLE_STOPS,
    minLabel: '0',
    maxLabel: '100',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <ContinuousColorLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

export const WithTitle: Story = {
  args: {
    stops: SAMPLE_STOPS,
    minLabel: '0',
    maxLabel: '100',
  },
  render: () => (
    <LegendStoryMeasuredHost>
      {(barWidth) => (
        <LegendFrame className="w-full" header={<LegendTitle>Population density</LegendTitle>}>
          <ContinuousColorLegend
            barWidth={barWidth}
            stops={SAMPLE_STOPS}
            minLabel="0"
            maxLabel="100"
          />
        </LegendFrame>
      )}
    </LegendStoryMeasuredHost>
  ),
};

export const MeasuredInHost: Story = {
  args: {
    stops: SAMPLE_STOPS,
    minLabel: '1K',
    maxLabel: '1M',
  },
  render: (args) => (
    <LegendStoryMeasuredHost>
      {(barWidth) => <ContinuousColorLegend {...args} barWidth={barWidth} />}
    </LegendStoryMeasuredHost>
  ),
};

export const DivergingCenter: Story = {
  args: {
    stops: [
      { offset: '0%', color: '#d73027' },
      { offset: '50%', color: '#ffffbf' },
      { offset: '100%', color: '#1a9850' },
    ],
    minLabel: '-10%',
    maxLabel: '10%',
    centerLabel: '0%',
  },
  render: (args) => (
    <LegendStoryIntrinsicHost>
      <ContinuousColorLegend {...args} />
    </LegendStoryIntrinsicHost>
  ),
};

const FIXED_DOMAIN: [number, number] = [0, 10];
const fixedClampFormatter = createNumberFormatter({ kind: 'integer' });
const fixedClampLabels = formatLegendDomainFromContext(
  FIXED_DOMAIN,
  {
    fixedEndpointScale: true,
    domainMin: FIXED_DOMAIN[0],
  },
  fixedClampFormatter,
);

export const FixedClampSaturation: Story = {
  args: {
    stops: SAMPLE_STOPS,
    minLabel: fixedClampLabels.minLabel,
    maxLabel: fixedClampLabels.maxLabel,
  },
  render: (args) => (
    <LegendStoryMeasuredHost>
      {(barWidth) => <ContinuousColorLegend {...args} barWidth={barWidth} />}
    </LegendStoryMeasuredHost>
  ),
};

export const WithLeadingNA: Story = {
  args: {
    stops: SAMPLE_STOPS,
    minLabel: '0',
    maxLabel: '100',
  },
  render: (args) => (
    <LegendStoryMeasuredHost>
      {(barWidth) => (
        <ContinuousColorLegend
          {...args}
          barWidth={barWidth}
          leadingItems={[
            {
              label: DEFAULT_NA_LEGEND_LABEL,
              color: 'rgb(200, 200, 200)',
            },
          ]}
        />
      )}
    </LegendStoryMeasuredHost>
  ),
};

const CHANNEL_SAMPLE_VALUES = [2, 15, 48, 120, 890, 4_500, 12_000, 75, 320];

export const FromChannelBuilder: Story = {
  args: {
    stops: SAMPLE_STOPS,
    minLabel: '0',
    maxLabel: '100',
  },
  render: () => {
    const encoding = buildSequentialColorScale(CHANNEL_SAMPLE_VALUES, {
      domainSpec: { kind: 'continuous', mode: 'observed', filter: 'positive' },
    });

    if (!encoding) {
      return (
        <TypeText as="p" step="body" emphasis="muted">
          No domain resolved.
        </TypeText>
      );
    }

    const formatter = createNumberFormatter({ kind: 'compact' });
    const [min, max] = encoding.domain;

    return (
      <LegendStoryMeasuredHost>
        {(barWidth) => (
          <LegendFrame className="w-full" header={<LegendTitle>Observed values</LegendTitle>}>
            <ContinuousColorLegend
              barWidth={barWidth}
              stops={colorStopsToSvgStops(encoding.sampleStops(10), encoding.domain)}
              minLabel={formatter(min)}
              maxLabel={formatter(max)}
            />
          </LegendFrame>
        )}
      </LegendStoryMeasuredHost>
    );
  },
};
