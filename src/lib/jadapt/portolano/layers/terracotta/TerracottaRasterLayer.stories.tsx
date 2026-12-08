import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { BaseMap } from '@/lib/portolano/base/BaseMap';
import { DeckLayers } from '@/lib/portolano/deck/DeckLayers';
import type { RasterPick } from '@/lib/portolano/interaction/featurePickTypes';
import { resolveMapCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import { TerracottaRasterLayer } from '@/lib/portolano/layers/terracotta/TerracottaRasterLayer';
import {
  DEMO_TERRACOTTA_BASE_URL,
  DEMO_TERRACOTTA_COLORMAP,
  DEMO_TERRACOTTA_DATASET_PATH,
  DEMO_TERRACOTTA_VIEW,
} from '@/lib/portolano/shared/storybook/demoTerracottaRaster';
import { rasterPickReadout } from '@/lib/portolano/shared/storybook/rasterPickReadout';
import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapDemoGate } from '@/lib/portolano/shared/storybook/StoryMapDemoGate';

const PLAYGROUND_MAP_HEIGHT_PX = 520;

const LIGHT_BASEMAP = storyBasemap({ preset: 'light' });

const STORY_LAYER = {
  id: 'demo-terracotta-raster',
  baseUrl: DEMO_TERRACOTTA_BASE_URL,
  datasetPath: DEMO_TERRACOTTA_DATASET_PATH,
  colormap: DEMO_TERRACOTTA_COLORMAP,
  magnification: 'nearest' as const,
};

function TerracottaRasterPlayground() {
  const [visible, setVisible] = useState(true);
  const [picks, setPicks] = useState<readonly RasterPick[]>([]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm">
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={visible}
            onChange={(event) => setVisible(event.target.checked)}
          />
          Visible
        </label>
        <span>{visible ? rasterPickReadout(picks) : 'Hidden'}</span>
      </div>

      <StoryMapDemoGate heightPx={PLAYGROUND_MAP_HEIGHT_PX} needsTileProxy>
        <BaseMap mapStyle={LIGHT_BASEMAP.style} {...DEMO_TERRACOTTA_VIEW}>
          <DeckLayers
            beforeId={LIGHT_BASEMAP.deckBeforeId}
            getCursor={({ isHovering }) => resolveMapCursor(isHovering, 'default')}
            onHoverHits={(hits) => setPicks(hits.additiveRasters)}
          >
            <TerracottaRasterLayer {...STORY_LAYER} visible={visible} />
          </DeckLayers>
        </BaseMap>
      </StoryMapDemoGate>
    </div>
  );
}

const meta = {
  title: 'layers/terracotta/TerracottaRasterLayer',
  component: TerracottaRasterLayer,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      story: {
        inline: false,
        iframeHeight: 620,
      },
    },
  },
  argTypes: {
    colormap: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof TerracottaRasterLayer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Wired map: visibility and an additive pixel-colour sample. */
export const Playground: Story = {
  render: () => <TerracottaRasterPlayground />,
  args: STORY_LAYER,
};
