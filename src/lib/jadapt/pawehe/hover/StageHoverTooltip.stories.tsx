import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { StageHoverModule } from '@/lib/pawehe/hover/stageHoverModule';
import { setDashboardHoverAtom } from '@/lib/pawehe/session/dashboardHoverAtoms';
import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';
import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';

import { StageHoverTooltip } from './StageHoverTooltip';

const STORY_SCOPE = 'pawehe-stage-hover-tooltip';

const POPULATION: StageHoverModule = {
  key: 'population',
  title: 'Population',
  glyph: { kind: 'polygon', color: 'oklch(0.55 0.12 250)' },
  value: '12,345',
};

const HDI: StageHoverModule = {
  key: 'hdi',
  title: 'Human Development Index',
  glyph: { kind: 'raster', color: 'oklch(0.62 0.14 145)' },
  value: '0.72',
};

const HEALTHCARE: StageHoverModule = {
  key: 'healthcare',
  title: 'Healthcare',
  glyph: { kind: 'point', color: 'oklch(0.50 0.16 20)' },
  value: 'ID: 98',
};

const STACKED_HOVER = {
  exclusivePick: { layerId: 'geography', featureId: '47' },
  pointer: { left: 80, top: 48 },
  additiveRasters: [{ layerId: 'hdi', color: [1, 2, 3, 255] as const }],
};

function HoverHost({
  seedHover,
  title,
  modules,
}: {
  seedHover: boolean;
  title?: string | null;
  modules?: readonly (StageHoverModule | null | undefined)[];
}) {
  const [store] = useState(() => {
    const next = createPaweheStore();
    if (seedHover) {
      next.set(setDashboardHoverAtom, {
        scope: STORY_SCOPE,
        hover: STACKED_HOVER,
      });
    }
    return next;
  });

  return (
    <PaweheProvider store={store}>
      <div className="relative h-48 w-full max-w-md border border-dashed border-border">
        <StageHoverTooltip scope={STORY_SCOPE} title={title} modules={modules} />
      </div>
    </PaweheProvider>
  );
}

const meta = {
  component: StageHoverTooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    scope: { table: { disable: true } },
    title: { table: { disable: true } },
    modules: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof StageHoverTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Place name plus one polygon readout. */
export const FeatureOnly = {
  render: () => <HoverHost seedHover title="Nairobi" modules={[POPULATION]} />,
} as unknown as Story;

/** Place name, polygon readout, then a raster row. */
export const FeatureAndRaster = {
  render: () => <HoverHost seedHover title="Nairobi" modules={[POPULATION, HDI]} />,
} as unknown as Story;

/** Raster-only — no primary title. */
export const RasterOnly = {
  render: () => <HoverHost seedHover modules={[HDI]} />,
} as unknown as Story;

/** Layer title, circle, and a self-describing value — not a field under the title. */
export const PointId = {
  render: () => <HoverHost seedHover modules={[HEALTHCARE]} />,
} as unknown as Story;

/** Extra facts stay in the same module. */
export const PointIdAndName = {
  render: () => (
    <HoverHost
      seedHover
      modules={[
        {
          ...HEALTHCARE,
          rows: [{ label: 'Name', value: 'Kenyatta National Hospital' }],
        },
      ]}
    />
  ),
} as unknown as Story;

/** All four glyph kinds. */
export const GlyphKinds = {
  render: () => (
    <HoverHost
      seedHover
      title="Marks"
      modules={[
        {
          key: 'raster',
          title: 'Raster',
          glyph: { kind: 'raster', color: 'oklch(0.62 0.14 145)' },
          value: '0.40',
        },
        {
          key: 'polygon',
          title: 'Polygon',
          glyph: { kind: 'polygon', color: 'oklch(0.55 0.12 250)' },
          value: '12,345',
        },
        {
          key: 'line',
          title: 'Line',
          glyph: { kind: 'line', color: 'oklch(0.45 0.08 40)' },
          value: '8 km',
        },
        {
          key: 'point',
          title: 'Point',
          glyph: { kind: 'point', color: 'oklch(0.50 0.16 20)' },
          value: 'Site A',
        },
      ]}
    />
  ),
} as unknown as Story;

/** Place name with no readout rows. */
export const TitleOnly = {
  render: () => <HoverHost seedHover title="Nairobi" />,
} as unknown as Story;

/** No pointer on the snapshot — the card stays hidden. */
export const Empty = {
  render: () => <HoverHost seedHover={false} title="Nairobi" modules={[POPULATION]} />,
} as unknown as Story;
