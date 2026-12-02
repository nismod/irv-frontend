/**
 * Storybook-only hosts, highlight loops, and sample data for playfair chart
 * stories. Not part of the `@/lib/playfair` public API.
 */
import { useState } from 'react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { defaultBarValueFormatter } from '@/lib/playfair/charts/shared/format/chartFormatters';
import type { BarItem, StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { stackedBarTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/stackedBarTooltipPreset';

type ChartStoryHostProps = {
  widthClass?: string;
  children: ReactNode;
};

/** Width-constrained host for chart Storybook stories. */
export function ChartStoryHost({ widthClass = 'w-full max-w-lg', children }: ChartStoryHostProps) {
  return <div className={cn(widthClass)}>{children}</div>;
}

/** Highlight loop for stories — mirrors caller session wiring. Not lib API. */
export function useStoryChartHighlight(initial: string | null = null) {
  const [highlightedId, setHighlightedId] = useState(initial);

  return {
    highlightedId,
    onHighlightChange: setHighlightedId,
  } as const;
}

/** Highlight and selection loop for BarChart stories. Not lib API. */
export function useStoryChartHighlightAndSelect() {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return {
    highlightedId,
    onHighlightChange: setHighlightedId,
    selectedId,
    onItemSelect: setSelectedId,
  } as const;
}

/** Story-only bar tooltip via preset — not lib API. */
export function StoryRankedBarTooltip({ datum }: { datum: BarItem }): ReactNode {
  return barTooltipPreset(datum, {
    formatValue: defaultBarValueFormatter,
    subtitle: 'Value',
  });
}

/** Story-only stacked bar tooltip via preset — not lib API. */
export function StoryStackedBarTooltip({ datum }: { datum: StackedBarItem }): ReactNode {
  return stackedBarTooltipPreset(datum, {
    formatTotal: defaultBarValueFormatter,
    formatSegmentValue: defaultBarValueFormatter,
  });
}

/** Generic magnitude ranking — BarChart value-order, vertical, and ChartFigure stories. */
export const storyRankedBarItems: BarItem[] = [
  { id: 'london', label: 'London', value: 4200 },
  { id: 'paris', label: 'Paris', value: 3800 },
  { id: 'cairo', label: 'Cairo', value: 2900 },
  { id: 'istanbul', label: 'Istanbul', value: 2100 },
];

/** Signed deltas for the BarChart center-baseline story. Uncolored rows use the sign pair. */
export const storySignedBarItems: BarItem[] = [
  { id: 'metric-a', label: 'Metric A', value: 12 },
  { id: 'metric-b', label: 'Metric B', value: -8 },
  { id: 'metric-c', label: 'Metric C', value: 24 },
  { id: 'metric-d', label: 'Metric D', value: -3 },
];

/** Annual series for brush chart stories (`{ x: year, y: value }`). */
export const storyBrushChartPoints = [
  { x: 2018, y: 98 },
  { x: 2019, y: 112 },
  { x: 2020, y: 105 },
  { x: 2021, y: 118 },
  { x: 2022, y: 128 },
  { x: 2023, y: 142 },
  { x: 2024, y: 136 },
] as const;

/** Full year domain shared by brush chart stories. */
export const storyBrushFullRange: [number, number] = [2018, 2024];

/**
 * Adapted + avoided magnitude stack (sector rows) — solid segment clients.
 */
export const storyAdaptedAvoidedStackedBarItems: StackedBarItem[] = [
  {
    id: 'residential',
    label: 'Residential',
    segments: [
      {
        id: 'adapted',
        label: 'After adaptation',
        value: 42,
        color: 'var(--muted-foreground)',
      },
      {
        id: 'avoided',
        label: 'Avoided loss',
        value: 14,
        color: 'var(--play-chart-segment-2)',
      },
    ],
  },
  {
    id: 'non-residential',
    label: 'Non-residential',
    segments: [
      {
        id: 'adapted',
        label: 'After adaptation',
        value: 202,
        color: 'var(--muted-foreground)',
      },
      {
        id: 'avoided',
        label: 'Avoided loss',
        value: 0,
        color: 'var(--play-chart-segment-2)',
      },
    ],
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    segments: [
      {
        id: 'adapted',
        label: 'After adaptation',
        value: 68,
        color: 'var(--muted-foreground)',
      },
      {
        id: 'avoided',
        label: 'Avoided loss',
        value: null,
        color: 'var(--play-chart-segment-2)',
      },
    ],
  },
];

/** Stacked band rows with optional `totalLabel` — StackedBarChart stories. */
export const storyStackedBarItems: StackedBarItem[] = [
  {
    id: 'north',
    label: 'North Region',
    totalLabel: 'Exposure total',
    segments: [
      {
        id: 'res',
        label: 'Residential',
        value: 45,
        color: 'var(--play-chart-segment-1)',
      },
      {
        id: 'nonres',
        label: 'Non-Residential',
        value: 30,
        color: 'var(--play-chart-segment-2)',
      },
      {
        id: 'infra',
        label: 'Infrastructure',
        value: 15,
        color: 'var(--play-chart-segment-3)',
      },
    ],
  },
  {
    id: 'south',
    label: 'South Region',
    totalLabel: 'Exposure total',
    segments: [
      {
        id: 'res',
        label: 'Residential',
        value: 28,
        color: 'var(--play-chart-segment-1)',
      },
      {
        id: 'nonres',
        label: 'Non-Residential',
        value: 22,
        color: 'var(--play-chart-segment-2)',
      },
      {
        id: 'infra',
        label: 'Infrastructure',
        value: 10,
        color: 'var(--play-chart-segment-3)',
      },
    ],
  },
  {
    id: 'east',
    label: 'East Region',
    totalLabel: 'Exposure total',
    segments: [
      {
        id: 'res',
        label: 'Residential',
        value: 52,
        color: 'var(--play-chart-segment-1)',
      },
      {
        id: 'nonres',
        label: 'Non-Residential',
        value: 38,
        color: 'var(--play-chart-segment-2)',
      },
      {
        id: 'infra',
        label: 'Infrastructure',
        value: 20,
        color: 'var(--play-chart-segment-3)',
      },
    ],
  },
];

/** Lorenz-style share curve points for chart stories. */
export const storyLorenzBaseline = [
  { x: 0, y: 0 },
  { x: 0.2, y: 0.08 },
  { x: 0.4, y: 0.22 },
  { x: 0.6, y: 0.41 },
  { x: 0.8, y: 0.68 },
  { x: 1, y: 1 },
] as const;

export const storyLorenzComparison = [
  { x: 0, y: 0 },
  { x: 0.2, y: 0.05 },
  { x: 0.4, y: 0.16 },
  { x: 0.6, y: 0.34 },
  { x: 0.8, y: 0.58 },
  { x: 1, y: 0.92 },
] as const;

/** Neutral axis copy for Lorenz curve stories. */
export const storyLorenzAxisLabels = {
  xAxisLabel: 'Cumulative share (ranked units)',
  yAxisLabel: 'Cumulative share (value)',
} as const;
