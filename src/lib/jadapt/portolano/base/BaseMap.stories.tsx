import type { Meta, StoryObj } from '@storybook/react-vite';

import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapHost } from '@/lib/portolano/shared/storybook/StoryMapHost';

import { BaseMap } from './BaseMap';

const { style: STORY_MAP_STYLE } = storyBasemap();

const meta = {
  title: 'base/BaseMap',
  component: BaseMap,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    mapStyle: STORY_MAP_STYLE,
    dragRotate: false,
    touchPitch: false,
    pitchWithRotate: false,
  },
  argTypes: {
    children: { control: false, table: { disable: true } },
    overlay: { control: false, table: { disable: true } },
    mapRef: { control: false, table: { disable: true } },
    onLoad: { control: false, table: { disable: true } },
    initialBounds: { control: false, table: { disable: true } },
    initialViewState: { control: false, table: { disable: true } },
    padding: { control: false, table: { disable: true } },
  },
  render: (args) => (
    <StoryMapHost>
      <BaseMap {...args} />
    </StoryMapHost>
  ),
} satisfies Meta<typeof BaseMap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

/** Fit-bounds init — British Isles-ish extent. */
export const InitialBounds = {
  args: {
    initialBounds: [
      [-10.5, 49.5],
      [2.1, 59.5],
    ] as [[number, number], [number, number]],
    initialBoundsPadding: 32,
    initialBoundsMaxZoom: 8,
  },
} satisfies Story;

/** Persistent MapLibre padding shifts the visible framing. */
export const WithPadding = {
  args: {
    initialViewState: { longitude: -2, latitude: 54, zoom: 5 },
    padding: { top: 24, right: 160, bottom: 24, left: 80 },
  },
} satisfies Story;

export const WithOverlay = {
  render: (args) => (
    <StoryMapHost>
      <BaseMap
        {...args}
        overlay={<div className="absolute top-3 left-3 text-xs">Overlay slot</div>}
      />
    </StoryMapHost>
  ),
} satisfies Story;

/** Ctrl/right-drag changes bearing only — no tilt. */
export const DragRotateBearingOnly = {
  args: {
    dragRotate: true,
    pitchWithRotate: false,
    touchPitch: false,
  },
} satisfies Story;

/** Ctrl/right-drag changes bearing and pitch. */
export const DragRotateAndPitch = {
  args: {
    dragRotate: true,
    pitchWithRotate: true,
    touchPitch: false,
  },
} satisfies Story;
