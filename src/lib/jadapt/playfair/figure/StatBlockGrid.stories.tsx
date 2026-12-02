import type { Meta, StoryObj } from '@storybook/react-vite';

import { StatBlockGrid } from './StatBlockGrid';
import { StatCell } from './StatCell';

const meta = {
  component: StatBlockGrid,
  title: 'figure/StatBlockGrid',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof StatBlockGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: () => (
    <div className="max-w-sm">
      <StatBlockGrid>
        <StatCell label="Total" value="4,820,000" />
        <StatCell label="Share" value="12.4%" />
        <StatCell label="Count" value="47" />
        <StatCell label="Area" value="580,367" unit="km²" />
      </StatBlockGrid>
    </div>
  ),
} as unknown as Story;

/** Short labels and figures; a lower min lets three cells share one row. */
export const ShortCells = {
  render: () => (
    <div className="max-w-sm">
      <StatBlockGrid minCellWidth="6.5rem">
        <StatCell label="Baseline" value="−0.142" />
        <StatCell label="Adapted" value="−0.118" />
        <StatCell label="Change" value="0.024" />
      </StatBlockGrid>
    </div>
  ),
} as unknown as Story;
