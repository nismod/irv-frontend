import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';
import { StagePlaceSearchControl } from '@/lib/pawehe/controls/StagePlaceSearchControl';
import type { PlaceSearchFn, PlaceSearchHit } from '@/lib/pawehe/geocode/searchPlaces';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';
import { usePaweheStoryMapRef } from '@/lib/pawehe/stage/storybook/paweheStoryMapRef';

const STORY_SCOPE = 'pawehe-stage-place-search-control';

/** Story-only mock — avoids hitting public Nominatim from docs iframes. */
const storySearchPlaces: PlaceSearchFn = async (query) => {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return [];
  }

  const catalog: PlaceSearchHit[] = [
    {
      id: 'london',
      label: 'London, Greater London, England, United Kingdom',
      center: { longitude: -0.1276, latitude: 51.5072 },
      bounds: [-0.51, 51.28, 0.33, 51.7],
    },
    {
      id: 'manchester',
      label: 'Manchester, Greater Manchester, England, United Kingdom',
      center: { longitude: -2.2426, latitude: 53.4808 },
      bounds: [-2.35, 53.4, -2.1, 53.55],
    },
  ];

  return catalog.filter((hit) => hit.label.toLowerCase().includes(trimmed));
};

function StoryPlaceSearchControl() {
  const mapRef = usePaweheStoryMapRef();
  return (
    <ControlPanel>
      <StagePlaceSearchControl mapRef={mapRef} search={storySearchPlaces} framing="map-surface" />
    </ControlPanel>
  );
}

function PlaceSearchOnStage() {
  return <PaweheStageStoryHost scope={STORY_SCOPE} topLeft={<StoryPlaceSearchControl />} />;
}

const meta = {
  component: StagePlaceSearchControl as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => <PlaceSearchOnStage />,
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;
