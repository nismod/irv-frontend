import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType } from 'react';

import {
  ChartStoryHost,
  storyBrushChartPoints,
  storyBrushFullRange,
} from '@/.storybook/chartStoryFixtures';

import { NumericBarBrushChart } from './NumericBarBrushChart';

const meta = {
  component: NumericBarBrushChart as ComponentType,
  title: 'charts/brush/numeric-bar/NumericBarBrushChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: () => (
    <ChartStoryHost>
      <NumericBarBrushChart
        data={[...storyBrushChartPoints]}
        fullRange={storyBrushFullRange}
        mode="single"
        singleYear={2022}
        range={storyBrushFullRange}
        onSingleYearChange={() => undefined}
        onRangeChange={() => undefined}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

export const YearRange = {
  render: () => (
    <ChartStoryHost>
      <NumericBarBrushChart
        data={[...storyBrushChartPoints]}
        fullRange={storyBrushFullRange}
        mode="range"
        singleYear={2020}
        range={[2020, 2023]}
        onSingleYearChange={() => undefined}
        onRangeChange={() => undefined}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

export const ControlledSingleYear = {
  render: function ControlledSingleYear() {
    const [singleYear, setSingleYear] = useState(2022);

    return (
      <ChartStoryHost>
        <NumericBarBrushChart
          data={[...storyBrushChartPoints]}
          fullRange={storyBrushFullRange}
          mode="single"
          singleYear={singleYear}
          range={storyBrushFullRange}
          onSingleYearChange={setSingleYear}
          onRangeChange={() => undefined}
        />
      </ChartStoryHost>
    );
  },
} satisfies Story;

export const ControlledYearRange = {
  render: function ControlledYearRange() {
    const [range, setRange] = useState<[number, number]>([2020, 2023]);

    return (
      <ChartStoryHost>
        <NumericBarBrushChart
          data={[...storyBrushChartPoints]}
          fullRange={storyBrushFullRange}
          mode="range"
          singleYear={range[0]}
          range={range}
          onSingleYearChange={() => undefined}
          onRangeChange={setRange}
        />
      </ChartStoryHost>
    );
  },
} satisfies Story;
