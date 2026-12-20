/** Public types for color channel scales — CSS output only. */

import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

export type ColorLegendEntry = {
  id: string;
  label: string;
  color: string;
  /** When true, renders with reduced emphasis. */
  muted?: boolean;
};

export type ColorStop = {
  value: number;
  color: string;
};

export type SequentialColorScale = {
  kind: 'sequential';
  domain: [number, number];
  getColor: (value: number) => string;
  sampleStops: (count: number) => readonly ColorStop[];
  legendSteps: (steps: number, formatValue: NumberFormatter) => readonly ColorLegendEntry[];
};

export type DivergingColorScale = {
  kind: 'diverging';
  domain: [number, number];
  getColor: (value: number) => string;
  sampleStops: (count: number) => readonly ColorStop[];
  legendSteps: (steps: number, formatValue: NumberFormatter) => readonly ColorLegendEntry[];
};

/** Sequential or diverging ramp. Both expose domain, color, and legend steps. */
export type ContinuousColorScale = SequentialColorScale | DivergingColorScale;

export type ThresholdColorScale = {
  kind: 'threshold';
  getColor: (value: number) => string;
  legendEntries: readonly ColorLegendEntry[];
};
