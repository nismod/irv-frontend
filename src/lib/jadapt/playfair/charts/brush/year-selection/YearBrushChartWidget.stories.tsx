import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType } from 'react';

import type { YearSelectionMode } from '@/lib/playfair/charts/brush/shared/yearSelectionParsing';

import {
  ChartStoryHost,
  storyBrushChartPoints,
  storyBrushFullRange,
} from '@/.storybook/chartStoryFixtures';

import { YearBrushChartWidget } from './YearBrushChartWidget';

const meta = {
  component: YearBrushChartWidget as ComponentType,
  title: 'charts/brush/year-selection/YearBrushChartWidget',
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
      <YearBrushChartWidget
        variant="area"
        title="Annual observations"
        subtitle="Brush or step through years"
        data={[...storyBrushChartPoints]}
        mode="single"
        onModeChange={() => undefined}
        fullRange={storyBrushFullRange}
        rangeSelection={storyBrushFullRange}
        selectedYearRange={storyBrushFullRange}
        selectedSingleYear={2022}
        onSingleYearChange={() => undefined}
        onRangeChange={() => undefined}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

export const YearRange = {
  render: () => (
    <ChartStoryHost>
      <YearBrushChartWidget
        variant="area"
        title="Annual observations"
        data={[...storyBrushChartPoints]}
        mode="range"
        onModeChange={() => undefined}
        fullRange={storyBrushFullRange}
        rangeSelection={[2020, 2023]}
        selectedYearRange={[2020, 2023]}
        selectedSingleYear={2020}
        onSingleYearChange={() => undefined}
        onRangeChange={() => undefined}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

export const BarVariant = {
  render: () => (
    <ChartStoryHost>
      <YearBrushChartWidget
        variant="bar"
        title="Annual observations"
        data={[...storyBrushChartPoints]}
        mode="single"
        onModeChange={() => undefined}
        fullRange={storyBrushFullRange}
        rangeSelection={storyBrushFullRange}
        selectedYearRange={storyBrushFullRange}
        selectedSingleYear={2022}
        onSingleYearChange={() => undefined}
        onRangeChange={() => undefined}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

export const Controlled = {
  render: function Controlled() {
    const [mode, setMode] = useState<YearSelectionMode>('single');
    const [singleYear, setSingleYear] = useState(2022);
    const [range, setRange] = useState<[number, number]>([2020, 2023]);

    return (
      <ChartStoryHost>
        <div className="flex flex-col gap-3">
          <YearBrushChartWidget
            variant="area"
            title="Annual observations"
            subtitle="Brush or step through years"
            data={[...storyBrushChartPoints]}
            mode={mode}
            onModeChange={setMode}
            fullRange={storyBrushFullRange}
            rangeSelection={range}
            selectedYearRange={range}
            selectedSingleYear={singleYear}
            onSingleYearChange={setSingleYear}
            onRangeChange={setRange}
          />
        </div>
      </ChartStoryHost>
    );
  },
} satisfies Story;

export const ControlledBar = {
  render: function ControlledBar() {
    const [mode, setMode] = useState<YearSelectionMode>('single');
    const [singleYear, setSingleYear] = useState(2022);
    const [range, setRange] = useState<[number, number]>([2020, 2023]);

    return (
      <ChartStoryHost>
        <div className="flex flex-col gap-3">
          <YearBrushChartWidget
            variant="bar"
            title="Annual observations"
            subtitle="Brush or step through years"
            data={[...storyBrushChartPoints]}
            mode={mode}
            onModeChange={setMode}
            fullRange={storyBrushFullRange}
            rangeSelection={range}
            selectedYearRange={range}
            selectedSingleYear={singleYear}
            onSingleYearChange={setSingleYear}
            onRangeChange={setRange}
          />
        </div>
      </ChartStoryHost>
    );
  },
} satisfies Story;

export const Empty = {
  render: () => (
    <ChartStoryHost>
      <YearBrushChartWidget
        variant="area"
        title="Annual observations"
        data={[]}
        mode="single"
        onModeChange={() => undefined}
        fullRange={null}
        rangeSelection={null}
        selectedYearRange={null}
        selectedSingleYear={null}
        onSingleYearChange={() => undefined}
        onRangeChange={() => undefined}
      />
    </ChartStoryHost>
  ),
} satisfies Story;
