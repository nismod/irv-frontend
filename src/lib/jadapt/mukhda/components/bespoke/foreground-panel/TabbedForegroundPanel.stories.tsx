import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import type { CountBadgeVariant } from '@/lib/mukhda/components/bespoke/badge/CountBadge';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import {
  CONTAINER_WIDTH_CLASS,
  containerWidthControl,
  type ContainerWidth,
} from '@/.storybook/storyLayoutUtils';

import {
  TabbedForegroundPanel,
  type TabbedForegroundPanelTabLayout,
} from './TabbedForegroundPanel';

type TabbedForegroundPanelStoryArgs = {
  tabLayout: TabbedForegroundPanelTabLayout;
  containerWidth: ContainerWidth;
  activeTab: 'overview' | 'layers' | 'settings';
  overviewBadgeCount: number;
  layersBadgeCount: number;
  layersBadgeVariant: CountBadgeVariant;
  settingsDisabled: boolean;
};

const bodyCopy = {
  overview: 'Overview panel body — active tab fill matches this inset surface.',
  layers: 'Layers panel body — badge on the tab label.',
  settings: 'Settings is disabled; tab cannot be selected.',
} as const;

function buildItems(args: TabbedForegroundPanelStoryArgs) {
  return [
    {
      value: 'overview' as const,
      label: 'Overview',
      ...(args.overviewBadgeCount > 0 ? { badgeCount: args.overviewBadgeCount } : {}),
    },
    {
      value: 'layers' as const,
      label: 'Layers',
      ...(args.layersBadgeCount > 0
        ? {
            badgeCount: args.layersBadgeCount,
            badgeVariant: args.layersBadgeVariant,
          }
        : {}),
    },
    {
      value: 'settings' as const,
      label: 'Settings',
      disabled: args.settingsDisabled,
    },
  ];
}

function renderTabbedForegroundPanel(
  args: TabbedForegroundPanelStoryArgs,
  value: 'overview' | 'layers' | 'settings',
  onChange: (value: 'overview' | 'layers' | 'settings') => void,
) {
  return (
    <div className={CONTAINER_WIDTH_CLASS[args.containerWidth]}>
      <TabbedForegroundPanel
        items={buildItems(args)}
        value={value}
        onChange={onChange}
        tabLayout={args.tabLayout}
      >
        <TypeText as="p" step="body" emphasis="muted">
          {bodyCopy[value]}
        </TypeText>
      </TabbedForegroundPanel>
    </div>
  );
}

const meta = {
  component: TabbedForegroundPanel,
  title: 'components/bespoke/foreground-panel/TabbedForegroundPanel',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['items', 'value', 'onChange', 'children'],
    },
  },
  argTypes: {
    tabLayout: {
      control: 'select',
      options: ['stretch', 'compact-start', 'compact-end'],
    },
    containerWidth: containerWidthControl,
    activeTab: {
      control: 'select',
      options: ['overview', 'layers', 'settings'],
    },
    overviewBadgeCount: {
      control: { type: 'number', min: 0, max: 150, step: 1 },
    },
    layersBadgeCount: {
      control: { type: 'number', min: 0, max: 150, step: 1 },
    },
    layersBadgeVariant: {
      control: 'select',
      options: ['default', 'muted'],
    },
    settingsDisabled: {
      control: 'boolean',
    },
  },
  args: {
    tabLayout: 'stretch',
    containerWidth: 'md',
    activeTab: 'overview',
    overviewBadgeCount: 0,
    layersBadgeCount: 3,
    layersBadgeVariant: 'default',
    settingsDisabled: true,
  },
  render: (args: TabbedForegroundPanelStoryArgs) =>
    renderTabbedForegroundPanel(args, args.activeTab, () => undefined),
} satisfies Omit<Meta<TabbedForegroundPanelStoryArgs>, 'component'> & {
  component: typeof TabbedForegroundPanel;
};

export default meta;

type Story = StoryObj<Meta<TabbedForegroundPanelStoryArgs>>;

export const Default = {} satisfies Story;

export const CompactStart = {
  args: {
    tabLayout: 'compact-start',
    containerWidth: '3xl',
  },
} satisfies Story;

export const CompactEnd = {
  args: {
    tabLayout: 'compact-end',
    containerWidth: '3xl',
  },
} satisfies Story;

export const MutedBadge = {
  args: {
    layersBadgeVariant: 'muted',
  },
} satisfies Story;

function ControlledStory(args: TabbedForegroundPanelStoryArgs) {
  const [value, setValue] = useState(args.activeTab);
  return renderTabbedForegroundPanel(args, value, setValue);
}

export const Controlled = {
  render: (args: TabbedForegroundPanelStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
