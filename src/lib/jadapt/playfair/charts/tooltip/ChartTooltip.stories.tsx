import type { Meta, StoryObj } from '@storybook/react-vite';

import { ChartTooltip } from './ChartTooltip';
import { ChartTooltipMetricRow } from './primitives/ChartTooltipMetricRow';
import { ChartTooltipTitle } from './primitives/ChartTooltipTitle';

const meta = {
  component: ChartTooltip,
  title: 'charts/tooltip/ChartTooltip',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children'],
    },
  },
  argTypes: {
    children: { control: false },
  },
  args: {
    children: null,
  },
} satisfies Meta<typeof ChartTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Labeled metric — field name only when the number is not self-describing. */
export const TitleAndMetric = {
  render: () => (
    <ChartTooltip>
      <ChartTooltipTitle>2022</ChartTooltipTitle>
      <ChartTooltipMetricRow label="Change: " value="+12" />
    </ChartTooltip>
  ),
} satisfies Story;

export const InlineSwatch = {
  render: () => (
    <ChartTooltip>
      <ChartTooltipTitle>2022</ChartTooltipTitle>
      <ChartTooltipMetricRow
        label="Change: "
        value="+12"
        swatch="var(--play-chart-positive-delta)"
      />
    </ChartTooltip>
  ),
} satisfies Story;

/** Ranked-bar composition — value and optional rank suffix, no field name. */
export const RankedMetric = {
  render: () => (
    <ChartTooltip>
      <ChartTooltipTitle>London · United Kingdom</ChartTooltipTitle>
      <ChartTooltipMetricRow value="4,200" suffix=" (#1)" />
    </ChartTooltip>
  ),
} satisfies Story;

/** Long admin names wrap at the card cap instead of stretching a wide strip. */
export const LongLabel = {
  render: () => (
    <ChartTooltip>
      <ChartTooltipTitle>Nairobi City County — Westlands Sub-County</ChartTooltipTitle>
      <ChartTooltipMetricRow value="4,200" suffix=" (#1)" />
    </ChartTooltip>
  ),
} satisfies Story;
