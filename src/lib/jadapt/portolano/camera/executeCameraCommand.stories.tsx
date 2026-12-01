import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState, type ReactNode, type RefObject } from 'react';

import { BaseMap } from '@/lib/portolano/base/BaseMap';
import { resolveBoundsCameraCommand } from '@/lib/portolano/camera/boundsCameraPolicy';
import type {
  CameraCommand,
  CameraFraming,
  CameraMotion,
} from '@/lib/portolano/camera/cameraCommandTypes';
import { executeCameraCommand } from '@/lib/portolano/camera/executeCameraCommand';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import { storyBasemap } from '@/lib/portolano/shared/storybook/storyBasemap';
import { StoryMapHost } from '@/lib/portolano/shared/storybook/StoryMapHost';
import { ZERO_MAP_PADDING, type MapPadding } from '@/lib/portolano/viewport/mapPadding';
import { useViewportPadding } from '@/lib/portolano/viewport/useViewportPadding';

const { style: STORY_MAP_STYLE } = storyBasemap();

/** Fixed map pane height — controls sit above and do not shrink the map. */
const PLAYGROUND_MAP_HEIGHT_PX = 520;

/** Shared width for fake sidebar paint and LayoutAgnostic bake constants. */
const FAKE_SIDEBAR_WIDTH_PX = 200;

/** Constant inset for LayoutAgnostic bake demos — not used by LayoutAware measure. */
const SIDEBAR_VIEWPORT_PADDING: MapPadding = {
  top: 0,
  right: 0,
  bottom: 0,
  left: FAKE_SIDEBAR_WIDTH_PX,
};

type MotionMode = CameraMotion['kind'];

const MOTION_OPTIONS: { id: MotionMode; label: string }[] = [
  { id: 'fixed-duration', label: 'Fixed duration' },
  { id: 'distance-speed', label: 'Distance speed' },
];

/** Story labels for `CameraFraming` — API names stay map-surface / visible-viewport. */
const LAND_IN_OPTIONS: { id: CameraFraming; label: string }[] = [
  { id: 'map-surface', label: 'Full map center' },
  { id: 'visible-viewport', label: 'Visible hole (bake)' },
];

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className="flex flex-wrap items-center gap-2">
      <span className="min-w-28">{label}</span>
      <input
        type="number"
        className="w-28 border px-2 py-1"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (!Number.isFinite(next)) {
            return;
          }
          onChange(next);
        }}
      />
    </label>
  );
}

function ActionButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" className="cursor-pointer underline" onClick={onClick}>
      {children}
    </button>
  );
}

function useCameraMotionState() {
  const [motionMode, setMotionMode] = useState<MotionMode>('fixed-duration');
  const [durationMs, setDurationMs] = useState(800);
  const [speed, setSpeed] = useState(1);
  const [minDurationMs, setMinDurationMs] = useState(450);
  const [maxDurationMs, setMaxDurationMs] = useState(2800);
  const [zoomInfluence, setZoomInfluence] = useState(1);
  const [flyToZoom, setFlyToZoom] = useState(8);

  const motion: CameraMotion =
    motionMode === 'fixed-duration'
      ? { kind: 'fixed-duration', durationMs }
      : {
          kind: 'distance-speed',
          speed,
          minDurationMs,
          maxDurationMs,
          zoomInfluence,
        };

  return {
    motion,
    flyToZoom,
    motionMode,
    setMotionMode,
    durationMs,
    setDurationMs,
    speed,
    setSpeed,
    minDurationMs,
    setMinDurationMs,
    maxDurationMs,
    setMaxDurationMs,
    zoomInfluence,
    setZoomInfluence,
    setFlyToZoom,
  };
}

function MotionFields({
  radioName,
  state,
}: {
  radioName: string;
  state: ReturnType<typeof useCameraMotionState>;
}) {
  const {
    motionMode,
    setMotionMode,
    durationMs,
    setDurationMs,
    speed,
    setSpeed,
    minDurationMs,
    setMinDurationMs,
    maxDurationMs,
    setMaxDurationMs,
    zoomInfluence,
    setZoomInfluence,
    flyToZoom,
    setFlyToZoom,
  } = state;

  return (
    <>
      <fieldset className="flex flex-wrap items-center gap-3">
        <legend className="sr-only">Motion mode</legend>
        {MOTION_OPTIONS.map((option) => (
          <label key={option.id} className="flex cursor-pointer items-center gap-1.5">
            <input
              type="radio"
              name={radioName}
              checked={motionMode === option.id}
              onChange={() => setMotionMode(option.id)}
            />
            {option.label}
          </label>
        ))}
      </fieldset>

      {motionMode === 'fixed-duration' ? (
        <NumberField
          label="Duration (ms)"
          value={durationMs}
          onChange={setDurationMs}
          min={300}
          max={3500}
          step={100}
        />
      ) : (
        <div className="flex flex-col gap-2">
          <NumberField
            label="Speed"
            value={speed}
            onChange={setSpeed}
            min={0.4}
            max={2.5}
            step={0.05}
          />
          <NumberField
            label="Min duration"
            value={minDurationMs}
            onChange={setMinDurationMs}
            min={0}
            max={5000}
            step={50}
          />
          <NumberField
            label="Max duration"
            value={maxDurationMs}
            onChange={setMaxDurationMs}
            min={0}
            max={8000}
            step={50}
          />
          <NumberField
            label="Zoom influence"
            value={zoomInfluence}
            onChange={setZoomInfluence}
            min={0}
            max={3}
            step={0.1}
          />
        </div>
      )}

      <NumberField
        label="Fly-to zoom"
        value={flyToZoom}
        onChange={setFlyToZoom}
        min={1}
        max={18}
        step={0.5}
      />
    </>
  );
}

function CommandPresetButtons({
  run,
  motion,
  flyToZoom,
  mapRef,
}: {
  run: (command: CameraCommand) => void;
  motion: CameraMotion;
  flyToZoom: number;
  mapRef: BaseMapRef;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <ActionButton
        onClick={() =>
          run({
            type: 'fly-to-point',
            point: { longitude: -0.12, latitude: 51.5 },
            zoom: flyToZoom,
            motion,
          })
        }
      >
        Fly to London
      </ActionButton>
      <ActionButton
        onClick={() =>
          run({
            type: 'fit-bounds',
            bounds: [
              [-10.5, 49.5],
              [2.1, 59.5],
            ],
            maxZoom: 8,
            motion,
          })
        }
      >
        Fit British Isles
      </ActionButton>
      <ActionButton
        onClick={() => {
          const map = mapRef.current?.getMap();
          if (!map) {
            return;
          }
          run({
            type: 'ease-to',
            target: { zoom: map.getZoom() + 1 },
            motion,
          });
        }}
      >
        Ease zoom +1
      </ActionButton>
      <ActionButton
        onClick={() =>
          run({
            type: 'jump-to',
            target: { longitude: 0, latitude: 20, zoom: 1.4 },
          })
        }
      >
        Jump home
      </ActionButton>
      <ActionButton
        onClick={() => {
          const command = resolveBoundsCameraCommand({
            bounds: [-180, 20, 180, 70],
            center: { longitude: -98.5, latitude: 39.8 },
            maxZoom: 4,
            motion,
          });
          run(command);
        }}
      >
        Antimeridian fit
      </ActionButton>
    </div>
  );
}

function FakeSidebar({ visible }: { visible: boolean }) {
  if (!visible) {
    return null;
  }
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 bg-black/25"
      style={{ width: FAKE_SIDEBAR_WIDTH_PX }}
    />
  );
}

/**
 * Invisible measure target for the visible map hole.
 * Storybook stand-in for a transparent chrome slot — not drawn on screen.
 */
function ViewportHole({
  viewportRef,
  sidebarOpen,
}: {
  viewportRef: RefObject<HTMLDivElement | null>;
  sidebarOpen: boolean;
}) {
  return (
    <div
      ref={viewportRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0"
      style={{ left: sidebarOpen ? FAKE_SIDEBAR_WIDTH_PX : 0 }}
    />
  );
}

/** Padding 0 — bake demos use constant viewportPadding (not measured). */
function LayoutAgnosticDemo() {
  const mapRef = useRef<BaseMapRef['current']>(null);
  const [showFakeSidebar, setShowFakeSidebar] = useState(true);
  const [landIn, setLandIn] = useState<CameraFraming>('visible-viewport');
  const motionState = useCameraMotionState();
  const { motion, flyToZoom } = motionState;

  const run = (command: CameraCommand) => {
    const map = mapRef.current?.getMap();
    if (!map) {
      return;
    }
    executeCameraCommand({
      map,
      command,
      framing: landIn,
      ...(landIn === 'visible-viewport'
        ? {
            viewportPadding: showFakeSidebar ? SIDEBAR_VIEWPORT_PADDING : ZERO_MAP_PADDING,
          }
        : {}),
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-col gap-3 text-sm">
        <fieldset className="flex flex-col gap-2">
          <legend className="font-medium">Chrome (visual)</legend>
          <label className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={showFakeSidebar}
              onChange={(event) => setShowFakeSidebar(event.target.checked)}
            />
            Show fake sidebar
          </label>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="font-medium">Actions</legend>
          <fieldset className="flex flex-wrap items-center gap-3">
            <legend className="min-w-28">Land fly/fit in</legend>
            {LAND_IN_OPTIONS.map((option) => (
              <label key={option.id} className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="radio"
                  name="agnostic-land-in"
                  checked={landIn === option.id}
                  onChange={() => setLandIn(option.id)}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
          <MotionFields radioName="agnostic-camera-motion" state={motionState} />
          <CommandPresetButtons run={run} motion={motion} flyToZoom={flyToZoom} mapRef={mapRef} />
        </fieldset>
      </div>

      <StoryMapHost heightPx={PLAYGROUND_MAP_HEIGHT_PX}>
        <div className="relative h-full">
          <BaseMap mapRef={mapRef} mapStyle={STORY_MAP_STYLE} />
          <FakeSidebar visible={showFakeSidebar} />
        </div>
      </StoryMapHost>
    </div>
  );
}

/** Measured hole → live BaseMap padding; commands stay map-surface (no bake). */
function LayoutAwareDemo() {
  const mapRef = useRef<BaseMapRef['current']>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [showFakeSidebar, setShowFakeSidebar] = useState(true);
  const motionState = useCameraMotionState();
  const { motion, flyToZoom } = motionState;

  const { padding: mapPadding } = useViewportPadding({ mapRef, viewportRef });

  const run = (command: CameraCommand) => {
    const map = mapRef.current?.getMap();
    if (!map) {
      return;
    }
    executeCameraCommand({
      map,
      command,
      framing: 'map-surface',
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex shrink-0 flex-col gap-3 text-sm">
        <fieldset className="flex flex-col gap-2">
          <legend className="font-medium">Chrome → measured padding</legend>
          <label className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={showFakeSidebar}
              onChange={(event) => setShowFakeSidebar(event.target.checked)}
            />
            Show fake sidebar
          </label>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="font-medium">Actions</legend>
          <MotionFields radioName="aware-camera-motion" state={motionState} />
          <CommandPresetButtons run={run} motion={motion} flyToZoom={flyToZoom} mapRef={mapRef} />
        </fieldset>
      </div>

      <StoryMapHost heightPx={PLAYGROUND_MAP_HEIGHT_PX}>
        <div className="relative h-full">
          <BaseMap mapRef={mapRef} mapStyle={STORY_MAP_STYLE} padding={mapPadding} />
          <FakeSidebar visible={showFakeSidebar} />
          <ViewportHole viewportRef={viewportRef} sidebarOpen={showFakeSidebar} />
        </div>
      </StoryMapHost>
    </div>
  );
}

/**
 * Runs typed MapLibre camera verbs (`fly-to-point`, `fit-bounds`, `ease-to`, `jump-to`).
 *
 * ### Stories (one layout mode each)
 *
 * | Story | Persistent padding | Command landing |
 * |-------|--------------------|-----------------|
 * | **LayoutAgnostic** | always 0 | `map-surface` or `visible-viewport` bake (constant inset) |
 * | **LayoutAware** | `useViewportPadding` from viewport hole (live) | `map-surface` only |
 *
 * Integration hosts mount these cells when joining camera layout to the stage.
 *
 * Antimeridian presets use `resolveBoundsCameraCommand` in both stories.
 *
 * ### Motion
 *
 * | Kind | Fields |
 * |------|--------|
 * | `fixed-duration` | `durationMs` |
 * | `distance-speed` | `speed`, optional clamps / `zoomInfluence` |
 *
 * `jump-to` ignores motion. See `resolveMotionDuration`.
 */
const meta = {
  title: 'camera/executeCameraCommand',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Padding 0 — constant viewportPadding for bake (not measured). */
export const LayoutAgnostic = {
  render: () => <LayoutAgnosticDemo />,
} satisfies Story;

/** Viewport hole + useViewportPadding → live BaseMap padding; map-surface commands. */
export const LayoutAware = {
  render: () => <LayoutAwareDemo />,
} satisfies Story;
