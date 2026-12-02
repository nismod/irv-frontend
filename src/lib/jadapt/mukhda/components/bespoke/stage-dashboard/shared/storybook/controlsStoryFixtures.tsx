// Story-only — not public mukhda API.

import { useState } from 'react';

import { toggleOverlayDrawer } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/drawerRailActions';
import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';
import {
  MapStyleControlButton,
  type MapStyle,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/MapStyleControlButton';
import { panelToggleControls } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/panel/PanelToggleControls';
import {
  PlaceSearchControlButton,
  type PlaceSearchControlResult,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/PlaceSearchControlButton';
import { SidebarToggle } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/SidebarToggle';
import { ZoomInButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/ZoomInButton';
import { ZoomOutButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/ZoomOutButton';
import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';

const storySearchResults: PlaceSearchControlResult[] = [
  { id: '1', label: 'Result A' },
  { id: '2', label: 'Result B' },
];

export type StoryControlPanelProps<T extends string> = {
  activeDrawer: T;
  drawerOpen: boolean;
  onDrawerChange: (drawer: T) => void;
  /** When set with the matching handler, the pane buttons drive the parent. */
  panelOpen?: boolean;
  placement?: SplitPanelPlacement;
  onPanelOpenToggle?: () => void;
  onPlacementToggle?: () => void;
};

/** Mock control stack for SlotFrame topLeft integration stories. */
export function StoryControlPanel<T extends string>({
  activeDrawer,
  drawerOpen,
  onDrawerChange,
  panelOpen: controlledPanelOpen,
  placement: controlledPlacement,
  onPanelOpenToggle,
  onPlacementToggle,
}: StoryControlPanelProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [styleValue, setStyleValue] = useState<MapStyle>('streets');
  const [showLabels, setShowLabels] = useState(true);
  const [internalPanelOpen, setInternalPanelOpen] = useState(true);
  const [internalPlacement, setInternalPlacement] = useState<SplitPanelPlacement>('right');
  const panelControlled = onPanelOpenToggle !== undefined;
  const panelOpen = panelControlled ? (controlledPanelOpen ?? true) : internalPanelOpen;
  const placement = panelControlled ? (controlledPlacement ?? 'right') : internalPlacement;

  return (
    <ControlPanel>
      <PlaceSearchControlButton
        query={searchQuery}
        onQueryChange={setSearchQuery}
        results={searchQuery.trim() ? storySearchResults : []}
        onSelect={() => undefined}
      />
      <MapStyleControlButton
        value={styleValue}
        onValueChange={setStyleValue}
        showLabels={showLabels}
        onShowLabelsChange={setShowLabels}
      />
      <ZoomInButton onClick={() => undefined} />
      <ZoomOutButton onClick={() => undefined} />
      {panelToggleControls({
        panelOpen,
        placement,
        onVisibilityToggle: onPanelOpenToggle ?? (() => setInternalPanelOpen((open) => !open)),
        onPlacementToggle:
          onPlacementToggle ??
          (() => setInternalPlacement((current) => (current === 'right' ? 'bottom' : 'right'))),
      })}
      <SidebarToggle
        drawerOpen={drawerOpen}
        onClick={() => toggleOverlayDrawer(activeDrawer, onDrawerChange)}
      />
    </ControlPanel>
  );
}
