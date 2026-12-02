import {
  FlaskConicalIcon,
  Globe2Icon,
  LayoutDashboardIcon,
  MapIcon,
  SettingsIcon,
} from 'lucide-react';

import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';

export type StoryDrawer = 'overview' | 'layers' | 'sources' | 'sandbox' | 'settings';

export const storyDrawerOptions: readonly StoryDrawer[] = [
  'overview',
  'layers',
  'sources',
  'sandbox',
  'settings',
];

export const storyScrollDrawers = new Set<StoryDrawer>(['overview']);

export const storyDrawerCopy: Record<StoryDrawer, { title: string; description: string }> = {
  overview: {
    title: 'Overview',
    description: 'Landing and high-level dashboard entry.',
  },
  layers: {
    title: 'Layers',
    description: 'Toggle visibility for demo data series.',
  },
  sources: {
    title: 'Sources',
    description: 'Explore reference datasets and configure variants.',
  },
  sandbox: {
    title: 'Sandbox',
    description: 'Multi-series composition and stacking behaviour.',
  },
  settings: {
    title: 'Settings',
    description: 'Dashboard-wide preferences and display configuration.',
  },
};

const railItems: readonly NavRailItem<StoryDrawer>[] = [
  { value: 'overview', label: 'Overview', icon: <LayoutDashboardIcon /> },
  { value: 'layers', label: 'Layers', icon: <MapIcon /> },
  { value: 'sources', label: 'Sources', icon: <Globe2Icon /> },
  { value: 'sandbox', label: 'Sandbox', icon: <FlaskConicalIcon /> },
];

const pinnedItems: readonly NavRailItem<StoryDrawer>[] = [
  { value: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

export const storyRailGroups: readonly NavRailGroup<StoryDrawer>[] = [{ items: railItems }];

export { pinnedItems as storyPinnedRailItems };
