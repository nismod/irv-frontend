import type { PickingInfo } from '@deck.gl/core';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { CursorTooltip } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltip';
import { CursorTooltipShell } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipShell';
import { BaseMap } from '@/lib/portolano/base/BaseMap';
import { DeckLayers } from '@/lib/portolano/deck/DeckLayers';
import type { FeaturePick } from '@/lib/portolano/interaction/featurePickTypes';
import { resolveMapCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import {
  ChoroplethLayer,
  type ChoroplethLayerProps,
} from '@/lib/portolano/layers/choropleth/ChoroplethLayer';
import {
  DEMO_CHOROPLETH_BOUNDARIES,
  DEMO_CHOROPLETH_FEATURE_IDS,
  DEMO_CHOROPLETH_ROWS,
  demoChoroplethFillPolicy,
  getDemoChoroplethFeatureId,
  type DemoChoroplethRow,
} from '@/lib/portolano/shared/storybook/demoChoroplethData';
import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapHost } from '@/lib/portolano/shared/storybook/StoryMapHost';

const PLAYGROUND_MAP_HEIGHT_PX = 520;

const DEMO_VIEW = {
  initialViewState: {
    longitude: 37.0,
    latitude: 0.2,
    zoom: 8.2,
  },
};

const LIGHT_BASEMAP = storyBasemap({ preset: 'light' });
const DARK_BASEMAP = storyBasemap({ preset: 'dark' });

const STORY_ARGS = {
  id: 'demo-choropleth',
  boundaries: DEMO_CHOROPLETH_BOUNDARIES,
  data: DEMO_CHOROPLETH_ROWS,
  getFeatureId: getDemoChoroplethFeatureId,
  getDataId: (row: DemoChoroplethRow) => row.id,
  getValue: (row: DemoChoroplethRow) => row.value,
};

function rowLabel(featureId: string | null): string {
  if (!featureId) {
    return '';
  }
  return DEMO_CHOROPLETH_ROWS.find((row) => row.id === featureId)?.label ?? featureId;
}

function ChoroplethPlayground() {
  const [visible, setVisible] = useState(true);
  const [darkBasemap, setDarkBasemap] = useState(false);
  const [darkUi, setDarkUi] = useState(false);
  const [highlightFeatureId, setHighlightFeatureId] = useState<string | null>(null);
  const [selectionFeatureId, setSelectionFeatureId] = useState<string | null>('ne');
  const [tooltipPosition, setTooltipPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);

  const basemap = darkBasemap ? DARK_BASEMAP : LIGHT_BASEMAP;

  const handleHover = (pick: FeaturePick | null, info: PickingInfo) => {
    setHighlightFeatureId(pick?.featureId ?? null);
    if (pick && typeof info.x === 'number' && typeof info.y === 'number') {
      setTooltipPosition({ left: info.x, top: info.y });
    } else {
      setTooltipPosition(null);
    }
  };

  const handleClick = (pick: FeaturePick | null) => {
    setSelectionFeatureId(pick?.featureId ?? null);
  };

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
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={darkBasemap}
            onChange={(event) => setDarkBasemap(event.target.checked)}
          />
          Dark basemap
        </label>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={darkUi}
            onChange={(event) => setDarkUi(event.target.checked)}
          />
          Dark UI (selection)
        </label>
        <label className="flex flex-wrap items-center gap-2">
          <span>Selection</span>
          <select
            className="border px-2 py-1"
            value={selectionFeatureId ?? ''}
            onChange={(event) => {
              const next = event.target.value;
              setSelectionFeatureId(next === '' ? null : next);
            }}
          >
            <option value="">None</option>
            {DEMO_CHOROPLETH_FEATURE_IDS.map((featureId) => (
              <option key={featureId} value={featureId}>
                {featureId}
              </option>
            ))}
          </select>
        </label>
      </div>

      <StoryMapHost heightPx={PLAYGROUND_MAP_HEIGHT_PX}>
        <BaseMap mapStyle={basemap.style} {...DEMO_VIEW}>
          <DeckLayers
            beforeId={basemap.deckBeforeId}
            getCursor={({ isHovering }) => resolveMapCursor(isHovering)}
          >
            <ChoroplethLayer<DemoChoroplethRow>
              id="demo-choropleth"
              boundaries={DEMO_CHOROPLETH_BOUNDARIES}
              data={DEMO_CHOROPLETH_ROWS}
              getFeatureId={getDemoChoroplethFeatureId}
              getDataId={(row) => row.id}
              getValue={(row) => row.value}
              fillPolicy={demoChoroplethFillPolicy}
              visible={visible}
              highlightFeatureId={highlightFeatureId}
              selectionFeatureId={selectionFeatureId}
              uiChroma={darkUi ? 'dark' : 'light'}
              onHover={handleHover}
              onClick={handleClick}
            />
          </DeckLayers>
        </BaseMap>
        <CursorTooltip position={tooltipPosition}>
          <CursorTooltipShell>
            <div className="px-2 py-1 text-xs">{rowLabel(highlightFeatureId)}</div>
          </CursorTooltipShell>
        </CursorTooltip>
      </StoryMapHost>
    </div>
  );
}

const meta = {
  title: 'layers/choropleth/ChoroplethLayer',
  component: ChoroplethLayer,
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
    boundaries: { control: false, table: { disable: true } },
    data: { control: false, table: { disable: true } },
    getFeatureId: { control: false, table: { disable: true } },
    getDataId: { control: false, table: { disable: true } },
    getValue: { control: false, table: { disable: true } },
    fillPolicy: { control: false, table: { disable: true } },
    onHover: { control: false, table: { disable: true } },
    onClick: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof ChoroplethLayer>;

export default meta;
type Story = StoryObj<ChoroplethLayerProps<DemoChoroplethRow>>;

/** Wired map: visibility, basemap, UI selection chroma, hover, and click. */
export const Playground: Story = {
  render: () => <ChoroplethPlayground />,
  args: STORY_ARGS,
};
