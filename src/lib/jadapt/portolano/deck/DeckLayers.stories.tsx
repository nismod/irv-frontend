import { ScatterplotLayer } from '@deck.gl/layers';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { BaseMap } from '@/lib/portolano/base/BaseMap';
import { DeckLayers, useDeckLayerSlot } from '@/lib/portolano/deck/DeckLayers';
import { useStableDeckLayers } from '@/lib/portolano/deck/useStableDeckLayers';
import {
  EMPTY_DECK_HOVER_HITS,
  type DeckHoverHits,
} from '@/lib/portolano/interaction/collectDeckHoverHits';
import type { FeatureClickHit } from '@/lib/portolano/interaction/featurePickTypes';
import { resolveMapCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import { MvtCircleLayer } from '@/lib/portolano/layers/mvt/MvtCircleLayer';
import { TerracottaRasterLayer } from '@/lib/portolano/layers/terracotta/TerracottaRasterLayer';
import {
  DEMO_MVT_CIRCLE_LAYER,
  DEMO_MVT_CIRCLE_VIEW,
  DEMO_MVT_EMPHASIS_HALO_COLOR,
} from '@/lib/portolano/shared/storybook/demoMvtCircles';
import {
  DEMO_TERRACOTTA_BASE_URL,
  DEMO_TERRACOTTA_COLORMAP,
  DEMO_TERRACOTTA_DATASET_PATH,
} from '@/lib/portolano/shared/storybook/demoTerracottaRaster';
import { rasterPickReadout } from '@/lib/portolano/shared/storybook/rasterPickReadout';
import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapDemoGate } from '@/lib/portolano/shared/storybook/StoryMapDemoGate';
import { StoryMapHost } from '@/lib/portolano/shared/storybook/StoryMapHost';

const PLAYGROUND_MAP_HEIGHT_PX = 520;

const { style: STORY_MAP_STYLE, deckBeforeId: STORY_DECK_BEFORE_ID } = storyBasemap();

type ScatterPoint = {
  name: string;
  coordinates: [number, number];
};

const EUROPE_POINTS: ScatterPoint[] = [
  { name: 'London', coordinates: [-0.12, 51.5] },
  { name: 'Paris', coordinates: [2.35, 48.86] },
  { name: 'Berlin', coordinates: [13.4, 52.52] },
];

const AMERICA_POINTS: ScatterPoint[] = [
  { name: 'New York', coordinates: [-74.0, 40.7] },
  { name: 'Chicago', coordinates: [-87.6, 41.9] },
  { name: 'Mexico City', coordinates: [-99.1, 19.4] },
];

/** Story-only — registers a scatterplot slot into `DeckLayers`. */
function FakeScatterSlot({
  id,
  points,
  order,
  color,
}: {
  id: string;
  points: ScatterPoint[];
  order: number;
  color: [number, number, number, number];
}) {
  const layers = useStableDeckLayers(id, () => [
    new ScatterplotLayer<ScatterPoint>({
      id,
      data: points,
      getPosition: (d) => d.coordinates,
      getFillColor: color,
      getRadius: 80_000,
      radiusMinPixels: 6,
      pickable: false,
    }),
  ]);

  useDeckLayerSlot(id, layers, { order });
  return null;
}

function TwoLayersDemo() {
  const [showEurope, setShowEurope] = useState(true);
  const [showAmericas, setShowAmericas] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-wrap gap-4 text-sm">
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={showEurope}
            onChange={(event) => setShowEurope(event.target.checked)}
          />
          Europe cities
        </label>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={showAmericas}
            onChange={(event) => setShowAmericas(event.target.checked)}
          />
          Americas cities
        </label>
      </div>

      <StoryMapHost heightPx={PLAYGROUND_MAP_HEIGHT_PX}>
        <BaseMap
          mapStyle={STORY_MAP_STYLE}
          initialViewState={{ longitude: -30, latitude: 30, zoom: 1.6 }}
        >
          <DeckLayers beforeId={STORY_DECK_BEFORE_ID}>
            {showEurope ? (
              <FakeScatterSlot
                id="fake-europe"
                points={EUROPE_POINTS}
                order={0}
                color={[30, 120, 200, 200]}
              />
            ) : null}
            {showAmericas ? (
              <FakeScatterSlot
                id="fake-americas"
                points={AMERICA_POINTS}
                order={1}
                color={[200, 80, 40, 200]}
              />
            ) : null}
          </DeckLayers>
        </BaseMap>
      </StoryMapHost>
    </div>
  );
}

const STACK_RASTER = {
  id: 'stack-raster',
  baseUrl: DEMO_TERRACOTTA_BASE_URL,
  datasetPath: DEMO_TERRACOTTA_DATASET_PATH,
  colormap: DEMO_TERRACOTTA_COLORMAP,
  magnification: 'nearest' as const,
  order: 0,
};

const STACK_CIRCLES = {
  id: 'stack-circles',
  ...DEMO_MVT_CIRCLE_LAYER,
  order: 1,
};

function stackedHoverReadout(
  hits: DeckHoverHits,
  rasterVisible: boolean,
  circlesVisible: boolean,
): string {
  const exclusive = !circlesVisible
    ? 'Circles hidden'
    : hits.exclusivePick
      ? `${hits.exclusivePick.layerId} / ${hits.exclusivePick.featureId}`
      : 'Hover a circle';
  const raster = !rasterVisible ? 'Raster hidden' : rasterPickReadout(hits.additiveRasters);
  return `${exclusive} · ${raster}`;
}

function StackedHoverDemo() {
  const [rasterVisible, setRasterVisible] = useState(true);
  const [circlesVisible, setCirclesVisible] = useState(true);
  const [hits, setHits] = useState<DeckHoverHits>(EMPTY_DECK_HOVER_HITS);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm">
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={rasterVisible}
            onChange={(event) => setRasterVisible(event.target.checked)}
          />
          Raster
        </label>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={circlesVisible}
            onChange={(event) => setCirclesVisible(event.target.checked)}
          />
          Circles
        </label>
        <span>{stackedHoverReadout(hits, rasterVisible, circlesVisible)}</span>
      </div>

      <StoryMapDemoGate heightPx={PLAYGROUND_MAP_HEIGHT_PX} needsTileProxy>
        <BaseMap mapStyle={STORY_MAP_STYLE} {...DEMO_MVT_CIRCLE_VIEW}>
          <DeckLayers
            beforeId={STORY_DECK_BEFORE_ID}
            getCursor={({ isHovering }) => resolveMapCursor(isHovering, 'default')}
            onHoverHits={setHits}
          >
            <TerracottaRasterLayer {...STACK_RASTER} visible={rasterVisible} />
            <MvtCircleLayer
              {...STACK_CIRCLES}
              visible={circlesVisible}
              emphasisHaloColor={DEMO_MVT_EMPHASIS_HALO_COLOR}
              highlightFeatureId={
                hits.exclusivePick?.layerId === STACK_CIRCLES.id
                  ? hits.exclusivePick.featureId
                  : null
              }
            />
          </DeckLayers>
        </BaseMap>
      </StoryMapDemoGate>
    </div>
  );
}

function ExclusiveClickDemo() {
  const [pin, setPin] = useState<FeatureClickHit | null>(null);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm">
        <span>
          {pin ? `${pin.layerId} / ${pin.featureId}` : 'Click a circle — empty or raster clears'}
        </span>
      </div>

      <StoryMapDemoGate heightPx={PLAYGROUND_MAP_HEIGHT_PX} needsTileProxy>
        <BaseMap mapStyle={STORY_MAP_STYLE} {...DEMO_MVT_CIRCLE_VIEW}>
          <DeckLayers
            beforeId={STORY_DECK_BEFORE_ID}
            getCursor={({ isHovering }) => resolveMapCursor(isHovering, 'pointer')}
            onClickHits={setPin}
          >
            <TerracottaRasterLayer {...STACK_RASTER} />
            <MvtCircleLayer {...STACK_CIRCLES} />
          </DeckLayers>
        </BaseMap>
      </StoryMapDemoGate>
    </div>
  );
}

/**
 * Docs page for `DeckLayers`. Playground stories supply children via render —
 * not through args.
 */
const meta = {
  title: 'deck/DeckLayers',
  component: DeckLayers,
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
    children: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof DeckLayers>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Two scatter slots; toggles unmount children to exercise unregister. */
export const TwoFakeLayers = {
  render: () => <TwoLayersDemo />,
  args: { children: null },
} satisfies Story;

/** Terracotta raster under MVT circles — exclusive pick plus additive RGBA. */
export const StackedHover = {
  render: () => <StackedHoverDemo />,
  args: { children: null },
} satisfies Story;

/** Exclusive circle pin; raster or empty click emits null. */
export const ExclusiveClick = {
  render: () => <ExclusiveClickDemo />,
  args: { children: null },
} satisfies Story;
