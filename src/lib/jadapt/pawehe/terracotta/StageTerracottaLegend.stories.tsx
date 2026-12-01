import type { Meta, StoryObj } from '@storybook/react-vite';

import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import { DEMO_TERRACOTTA_COLORMAP } from '@/lib/portolano/shared/storybook/demoTerracottaRaster';

import { StageTerracottaLegend } from './StageTerracottaLegend';

const formatCount = createNumberFormatter({ kind: 'integer' });

const meta = {
  component: StageTerracottaLegend,
  title: 'terracotta/StageTerracottaLegend',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof StageTerracottaLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Stretch ramp from the live colormap endpoint. */
export const Stretch = {
  render: () => (
    <div className="w-56">
      <StageTerracottaLegend
        title="Population"
        colormapUrl="/api/colormap"
        scheme={DEMO_TERRACOTTA_COLORMAP.scheme}
        range={DEMO_TERRACOTTA_COLORMAP.range}
        formatValue={formatCount}
      />
    </div>
  ),
} as unknown as Story;

/** Explicit class rows — no colormap fetch. */
export const Explicit = {
  render: () => (
    <StageTerracottaLegend
      title="Susceptibility"
      items={[
        { id: '1', label: 'Very Low', color: 'rgb(208,254,229)' },
        { id: '2', label: 'Low', color: 'rgb(229,228,135)' },
        { id: '3', label: 'Medium', color: 'rgb(224,156,108)' },
        { id: '4', label: 'High', color: 'rgb(216,76,76)' },
      ]}
    />
  ),
} as unknown as Story;
