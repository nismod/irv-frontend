import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { BaseMap } from '@/lib/portolano/base/BaseMap';
import { DeckLayers } from '@/lib/portolano/deck/DeckLayers';
import type { RasterPick } from '@/lib/portolano/interaction/featurePickTypes';
import { resolveMapCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import { RasterTileLayer } from '@/lib/portolano/layers/raster/RasterTileLayer';
import {
  DEMO_TERRACOTTA_TILE_URL,
  DEMO_TERRACOTTA_VIEW,
} from '@/lib/portolano/shared/storybook/demoTerracottaRaster';
import { rasterPickReadout } from '@/lib/portolano/shared/storybook/rasterPickReadout';
import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapDemoGate } from '@/lib/portolano/shared/storybook/StoryMapDemoGate';

const PLAYGROUND_MAP_HEIGHT_PX = 520;

const LIGHT_BASEMAP = storyBasemap({ preset: 'light' });

const STORY_LAYER = {
  id: 'demo-raster-tile',
  data: DEMO_TERRACOTTA_TILE_URL,
  magnification: 'nearest' as const,
};

function RasterTilePlayground() {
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
            <RasterTileLayer {...STORY_LAYER} visible={visible} />
          </DeckLayers>
        </BaseMap>
      </StoryMapDemoGate>
    </div>
  );
}

const meta = {
  title: 'layers/raster/RasterTileLayer',
  component: RasterTileLayer,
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
} satisfies Meta<typeof RasterTileLayer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Wired map: visibility, generic XYZ PNG tiles, and an additive pixel-colour sample. */
export const Playground: Story = {
  render: () => <RasterTilePlayground />,
  args: STORY_LAYER,
};
