import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState, type ComponentType } from 'react';

import { StagePresentationLanding } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StagePresentationLanding';
import { StageStoryDrawerSlot } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryDrawerSlot';
import {
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import {
  storyDrawerCopy,
  storyDrawerOptions,
  storyPinnedRailItems,
  storyRailGroups,
  storyScrollDrawers,
  type StoryDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { DrawerHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerHeader';
import { DrawerPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerPanel';
import {
  choroplethHoverModule,
  choroplethHoverTitle,
  StageChoroplethLayer,
  StageChoroplethLegend,
  StageSelectionCallout,
  useStageChoropleth,
} from '@/lib/pawehe/choropleth/StageChoropleth';
import { StageHoverTooltip } from '@/lib/pawehe/hover/StageHoverTooltip';
import { createDrawerSessionParamDef } from '@/lib/pawehe/session/drawerParam';
import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';
import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';
import { PaweheStage } from '@/lib/pawehe/stage/PaweheStage';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { NullableMapRef } from '@/lib/portolano/shared/mapRefTypes';
import {
  DEMO_CHOROPLETH_BOUNDARIES,
  DEMO_CHOROPLETH_ROWS,
  getDemoChoroplethFeatureId,
  type DemoChoroplethRow,
} from '@/lib/portolano/shared/storybook/demoChoroplethData';

const STORY_SCOPE = 'pawehe-stage-choropleth';
const drawerParam = createDrawerSessionParamDef<StoryDrawer>('layers', storyDrawerOptions);
const storyFormatValue = createNumberFormatter({ kind: 'integer' });

const builtStoryScale = buildSequentialColorScale(
  DEMO_CHOROPLETH_ROWS.flatMap((row) => (row.value == null ? [] : [row.value])),
);
if (!builtStoryScale) {
  throw new Error('Story choropleth scale failed');
}
const storyScale = builtStoryScale;

function rowId(row: DemoChoroplethRow) {
  return row.id;
}

function rowLabel(row: DemoChoroplethRow) {
  return row.label;
}

function rowValue(row: DemoChoroplethRow) {
  return row.value;
}

const OUTLINE_ROWS: DemoChoroplethRow[] = DEMO_CHOROPLETH_ROWS.map((row) => ({
  ...row,
  value: null,
}));

function StageChoroplethDemo({ outline = false }: { outline?: boolean }) {
  const [store] = useState(() => createPaweheStore());
  return (
    <PaweheProvider store={store}>
      <StageChoroplethDemoStage outline={outline} />
    </PaweheProvider>
  );
}

function StageChoroplethDemoStage({ outline }: { outline: boolean }) {
  const mapRef = useRef<NullableMapRef>(null);
  const [selectionFeatureId, setSelectionFeatureId] = useState<string | null>(null);
  const choropleth = useStageChoropleth({
    scope: STORY_SCOPE,
    layerId: 'story-choropleth',
    boundaries: DEMO_CHOROPLETH_BOUNDARIES,
    data: outline ? OUTLINE_ROWS : DEMO_CHOROPLETH_ROWS,
    getFeatureId: getDemoChoroplethFeatureId,
    getDataId: rowId,
    getValue: rowValue,
    getLabel: rowLabel,
    scale: outline ? null : storyScale,
    formatValue: outline ? undefined : storyFormatValue,
    noDataLabel: outline ? undefined : 'No data',
    selectionFeatureId: outline ? undefined : selectionFeatureId,
    onSelectionFeatureIdChange: outline ? undefined : setSelectionFeatureId,
  });

  return (
    <StageStoryStage variant="plain">
      <PaweheStage
        syncUrl={false}
        scope={STORY_SCOPE}
        drawerParam={drawerParam}
        scrollDrawers={storyScrollDrawers}
        mapRef={mapRef}
        initialViewState={{ longitude: 37, latitude: 0.2, zoom: 8.2 }}
        mapChildren={({ mapChroma }) => (
          <StageChoroplethLayer model={choropleth} mapChroma={mapChroma} />
        )}
        mapOverlay={
          <StageHoverTooltip
            scope={STORY_SCOPE}
            title={choroplethHoverTitle(choropleth)}
            modules={[choroplethHoverModule(choropleth, outline ? undefined : { title: 'Value' })]}
          />
        }
        topRight={
          outline ? undefined : (
            <StageSelectionCallout
              model={choropleth}
              title={rowLabel}
              readout={(row) => ({
                measureTitle: 'Value',
                value: row.value == null ? 'No data' : storyFormatValue(row.value),
                glyphColor:
                  row.value == null || choropleth.scale == null
                    ? undefined
                    : choropleth.scale.getColor(row.value),
              })}
            />
          )
        }
        initialDrawerOpen
        position="absolute"
        primaryScrollPanel={<StagePresentationLanding />}
        groups={storyRailGroups}
        pinnedItems={storyPinnedRailItems}
        drawer={({ activeDrawer }) =>
          activeDrawer === 'layers' ? (
            outline ? (
              <DrawerHeader
                title={storyDrawerCopy.layers.title}
                description="Admin outlines — name on hover, no fill."
              />
            ) : (
              <>
                <DrawerHeader
                  title={storyDrawerCopy.layers.title}
                  description="Sequential color scale for the cells on the map."
                />
                <DrawerPanel>
                  <StageChoroplethLegend model={choropleth} title="Value" />
                </DrawerPanel>
              </>
            )
          ) : (
            <StageStoryDrawerSlot activeDrawer={activeDrawer} />
          )
        }
      />
    </StageStoryStage>
  );
}

const meta = {
  // Autodocs lists the layer slot; the canvas is the full choropleth join.
  component: StageChoroplethLayer as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => <StageChoroplethDemo />,
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Sequential choropleth on the session-backed stage. Hover reads a cell; click selects it and opens the callout. */
export const Default = {} satisfies Story;

/** Same polygons with no scale — transparent fill; dark stroke on a light map. */
export const Outline = {
  render: () => <StageChoroplethDemo outline />,
} satisfies Story;
