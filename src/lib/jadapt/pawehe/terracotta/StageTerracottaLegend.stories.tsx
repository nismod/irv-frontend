import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import { DEMO_TERRACOTTA_COLORMAP } from '@/lib/portolano/shared/storybook/demoTerracottaRaster';
import { isStoryMapDemoOriginConfigured } from '@/lib/portolano/shared/storybook/storyMapDemoOrigin';

import { StageTerracottaLegend } from './StageTerracottaLegend';

const formatCount = createNumberFormatter({ kind: 'integer' });

const meta = {
  component: StageTerracottaLegend as ComponentType,
  title: 'terracotta/StageTerracottaLegend',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Stretch ramp from the live colormap endpoint (needs ARM_MAP_DEMO_ORIGIN). */
export const Stretch = {
  render: () =>
    isStoryMapDemoOriginConfigured() ? (
      <div className="w-56">
        <StageTerracottaLegend
          title="Population"
          colormapUrl="/api/colormap"
          scheme={DEMO_TERRACOTTA_COLORMAP.scheme}
          range={DEMO_TERRACOTTA_COLORMAP.range}
          formatValue={formatCount}
        />
      </div>
    ) : (
      <TypeText as="p" step="body" emphasis="muted">
        Set ARM_MAP_DEMO_ORIGIN and restart Storybook to load the stretch colormap demo.
      </TypeText>
    ),
} satisfies Story;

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
} satisfies Story;
