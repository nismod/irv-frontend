import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { BaseMap } from '@/lib/portolano/base/BaseMap';
import {
  STORY_BASEMAP_PRESETS,
  storyBasemap,
  type StoryBasemapPreset,
} from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapHost } from '@/lib/portolano/shared/storybook/StoryMapHost';

const PLAYGROUND_MAP_HEIGHT_PX = 520;

function BundledBasemapCatalog() {
  const [preset, setPreset] = useState<StoryBasemapPreset>('light');
  const [showLabels, setShowLabels] = useState(true);
  const resolved = storyBasemap({ preset, showLabels });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm">
        <label className="flex flex-wrap items-center gap-2">
          <span>Basemap</span>
          <select
            className="border px-2 py-1"
            value={preset}
            onChange={(event) => setPreset(event.target.value as StoryBasemapPreset)}
          >
            {STORY_BASEMAP_PRESETS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={showLabels}
            onChange={(event) => setShowLabels(event.target.checked)}
          />
          Labels
        </label>
      </div>

      <StoryMapHost heightPx={PLAYGROUND_MAP_HEIGHT_PX}>
        <BaseMap
          mapStyle={resolved.style}
          initialViewState={{ longitude: 37.0, latitude: -0.5, zoom: 6 }}
        />
      </StoryMapHost>
    </div>
  );
}

/**
 * Interactive catalog for the default bundled basemap only (no deck layers).
 * Preset light / dark / satellite + labels → style, deckBeforeId, mapChroma.
 */
const meta = {
  title: 'base/styles/BundledBasemap',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** Light, dark, or satellite surface — labels toggle deckBeforeId. */
export const Catalog: Story = {
  render: () => <BundledBasemapCatalog />,
};
