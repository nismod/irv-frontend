import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { useDrawerRailSelection } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerRailSelection';
import { SidebarToggle } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/SidebarToggle';

import { DashboardMapControlPanel } from './DashboardMapControlPanel';
import { MapStyleControlButton } from './MapStyleControlButton';
import {
  PlaceSearchControlButton,
  type PlaceSearchControlResult,
} from './PlaceSearchControlButton';
import { FitBoundsButton } from './zoom/FitBoundsButton';
import { ZoomInButton } from './zoom/ZoomInButton';
import { ZoomOutButton } from './zoom/ZoomOutButton';

const searchResults: PlaceSearchControlResult[] = [
  { id: '1', label: 'Result A' },
  { id: '2', label: 'Result B' },
];

type DashboardMapControlPanelStoryArgs = {
  drawerOpen: boolean;
  panelOpen: boolean;
  placement: 'right' | 'bottom';
  showLabels: boolean;
  styleValue: 'streets' | 'satellite';
  searchQuery: string;
  showSearchResults: boolean;
};

function renderDashboardMapControlPanel({
  drawerOpen,
  panelOpen,
  placement,
  showLabels,
  styleValue,
  searchQuery,
  showSearchResults,
  omitPaneToggles = false,
  onShowLabelsChange,
  onStyleChange,
  onSearchQueryChange,
  onDrawerToggle,
  onPanelVisibilityToggle,
  onPanelPlacementToggle,
}: DashboardMapControlPanelStoryArgs & {
  omitPaneToggles?: boolean;
  onShowLabelsChange: (showLabels: boolean) => void;
  onStyleChange: (value: 'streets' | 'satellite') => void;
  onSearchQueryChange: (query: string) => void;
  onDrawerToggle: () => void;
  onPanelVisibilityToggle: () => void;
  onPanelPlacementToggle: () => void;
}) {
  return (
    <DashboardMapControlPanel
      leadingControls={
        <PlaceSearchControlButton
          query={searchQuery}
          onQueryChange={onSearchQueryChange}
          results={showSearchResults && searchQuery.trim() ? searchResults : []}
          onSelect={() => undefined}
        />
      }
      baseMapControl={
        <MapStyleControlButton
          value={styleValue}
          onValueChange={onStyleChange}
          showLabels={showLabels}
          onShowLabelsChange={onShowLabelsChange}
        />
      }
      zoomInControl={<ZoomInButton onClick={() => undefined} />}
      zoomOutControl={<ZoomOutButton onClick={() => undefined} />}
      fitBoundsControl={<FitBoundsButton onClick={() => undefined} />}
      sidebarToggle={<SidebarToggle drawerOpen={drawerOpen} onClick={onDrawerToggle} />}
      panelToggles={
        omitPaneToggles
          ? undefined
          : {
              panelOpen,
              placement,
              onVisibilityToggle: onPanelVisibilityToggle,
              onPlacementToggle: onPanelPlacementToggle,
            }
      }
    />
  );
}

const meta = {
  component: DashboardMapControlPanel,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/DashboardMapControlPanel',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: [
        'leadingControls',
        'baseMapControl',
        'zoomInControl',
        'zoomOutControl',
        'fitBoundsControl',
        'sidebarToggle',
        'panelToggles',
      ],
    },
  },
  argTypes: {
    drawerOpen: {
      control: 'boolean',
      table: { category: 'Story' },
    },
    panelOpen: {
      control: 'boolean',
      table: { category: 'Story' },
    },
    placement: {
      control: 'select',
      options: ['right', 'bottom'],
      table: { category: 'Story' },
    },
    showLabels: {
      control: 'boolean',
      table: { category: 'Story' },
    },
    styleValue: {
      control: 'select',
      options: ['streets', 'satellite'],
      table: { category: 'Story' },
    },
    searchQuery: {
      control: 'text',
      table: { category: 'Story' },
    },
    showSearchResults: {
      control: 'boolean',
      table: { category: 'Story' },
    },
  },
  args: {
    drawerOpen: true,
    panelOpen: true,
    placement: 'right',
    showLabels: true,
    styleValue: 'streets',
    searchQuery: '',
    showSearchResults: false,
  },
  render: (args: DashboardMapControlPanelStoryArgs) =>
    renderDashboardMapControlPanel({
      ...args,
      onShowLabelsChange: () => undefined,
      onStyleChange: () => undefined,
      onSearchQueryChange: () => undefined,
      onDrawerToggle: () => undefined,
      onPanelVisibilityToggle: () => undefined,
      onPanelPlacementToggle: () => undefined,
    }),
} satisfies Omit<Meta<DashboardMapControlPanelStoryArgs>, 'component'> & {
  component: typeof DashboardMapControlPanel;
};

export default meta;
type Story = StoryObj<Meta<DashboardMapControlPanelStoryArgs>>;

export const Default = {} satisfies Story;

export const PanelHidden = {
  args: {
    panelOpen: false,
  },
} satisfies Story;

export const DrawerCollapsed = {
  args: {
    drawerOpen: false,
  },
} satisfies Story;

/** Always-on stack only — pane buttons omitted so zoom and the chevron stay put. */
export const WithoutPaneToggles = {
  render: (args: DashboardMapControlPanelStoryArgs) =>
    renderDashboardMapControlPanel({
      ...args,
      omitPaneToggles: true,
      onShowLabelsChange: () => undefined,
      onStyleChange: () => undefined,
      onSearchQueryChange: () => undefined,
      onDrawerToggle: () => undefined,
      onPanelVisibilityToggle: () => undefined,
      onPanelPlacementToggle: () => undefined,
    }),
} satisfies Story;

const storyScrollDrawers = new Set(['demo'] as const);

function ControlledStory(args: DashboardMapControlPanelStoryArgs) {
  const [labelsVisible, setLabelsVisible] = useState(args.showLabels);
  const [style, setStyle] = useState(args.styleValue);
  const [searchQuery, setSearchQuery] = useState(args.searchQuery);
  const { drawerOpen, toggleDrawer } = useDrawerRailSelection({
    initialDrawer: 'demo',
    initialDrawerOpen: args.drawerOpen,
    scrollDrawers: storyScrollDrawers,
  });
  const [panelOpen, setPanelOpen] = useState(args.panelOpen);
  const [placement, setPlacement] = useState(args.placement);

  return renderDashboardMapControlPanel({
    ...args,
    drawerOpen,
    panelOpen,
    placement,
    showLabels: labelsVisible,
    styleValue: style,
    searchQuery,
    onShowLabelsChange: setLabelsVisible,
    onStyleChange: setStyle,
    onSearchQueryChange: setSearchQuery,
    onDrawerToggle: toggleDrawer,
    onPanelVisibilityToggle: () => setPanelOpen((open) => !open),
    onPanelPlacementToggle: () =>
      setPlacement((current) => (current === 'right' ? 'bottom' : 'right')),
  });
}

export const Controlled = {
  render: (args: DashboardMapControlPanelStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
