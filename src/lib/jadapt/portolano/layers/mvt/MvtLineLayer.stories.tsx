import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { BaseMap } from '@/lib/portolano/base/BaseMap';
import { DeckLayers } from '@/lib/portolano/deck/DeckLayers';
import type { FeatureClickHit, FeaturePick } from '@/lib/portolano/interaction/featurePickTypes';
import { resolveMapCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import { MvtLineLayer } from '@/lib/portolano/layers/mvt/MvtLineLayer';
import {
  DEMO_MVT_EMPHASIS_HALO_COLOR,
  DEMO_MVT_LINE_LAYER,
  DEMO_MVT_LINE_VIEW,
} from '@/lib/portolano/shared/storybook/demoMvtLines';
import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapDemoGate } from '@/lib/portolano/shared/storybook/StoryMapDemoGate';

const PLAYGROUND_MAP_HEIGHT_PX = 520;

const LIGHT_BASEMAP = storyBasemap({ preset: 'light' });

const STORY_LAYER = {
  id: 'demo-mvt-line',
  ...DEMO_MVT_LINE_LAYER,
};

function MvtLinePlayground() {
  const [visible, setVisible] = useState(true);
  const [hover, setHover] = useState<FeaturePick | null>(null);
  const [selection, setSelection] = useState<FeatureClickHit | null>(null);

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
        <span>
          Hover: {hover ? `${hover.layerId} / ${hover.featureId}` : visible ? '—' : 'Hidden'}
        </span>
        <span>Selection: {selection ? `${selection.layerId} / ${selection.featureId}` : '—'}</span>
      </div>

      <StoryMapDemoGate heightPx={PLAYGROUND_MAP_HEIGHT_PX} needsTileProxy>
        <BaseMap mapStyle={LIGHT_BASEMAP.style} {...DEMO_MVT_LINE_VIEW}>
          <DeckLayers
            beforeId={LIGHT_BASEMAP.deckBeforeId}
            getCursor={({ isHovering }) => resolveMapCursor(isHovering, 'default')}
            onHoverHits={(hits) => setHover(hits.exclusivePick)}
            onClickHits={(hit) => {
              if (!hit || hit.layerId !== STORY_LAYER.id) {
                setSelection(null);
                return;
              }
              setSelection((prev) => (prev?.featureId === hit.featureId ? null : hit));
            }}
          >
            <MvtLineLayer
              {...STORY_LAYER}
              visible={visible}
              emphasisHaloColor={DEMO_MVT_EMPHASIS_HALO_COLOR}
              highlightFeatureId={hover?.layerId === STORY_LAYER.id ? hover.featureId : null}
              selectionFeatureId={
                selection?.layerId === STORY_LAYER.id ? selection.featureId : null
              }
            />
          </DeckLayers>
        </BaseMap>
      </StoryMapDemoGate>
    </div>
  );
}

const meta = {
  title: 'layers/mvt/MvtLineLayer',
  component: MvtLineLayer,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    // Docs inline previews swallow map pointer events — iframe matches Canvas.
    docs: {
      story: {
        inline: false,
        iframeHeight: 620,
      },
    },
  },
  argTypes: {
    lineColor: { control: false, table: { disable: true } },
    emphasisHaloColor: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof MvtLineLayer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Wired map: hover, click-to-pin selection, and FeaturePick readout. */
export const Playground: Story = {
  render: () => <MvtLinePlayground />,
  args: STORY_LAYER,
};
