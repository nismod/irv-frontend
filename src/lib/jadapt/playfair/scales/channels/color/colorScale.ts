/** Color channel builders — categorical, sequential, diverging, and threshold CSS encodings. */

import { formatThresholdBinLabels } from '@/lib/playfair/format/bounds/interval';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import { resolveContinuousDomain } from '../../domain/continuousDomain';
import { resolveDivergingDomain } from '../../domain/divergingDomain';
import { resolveReferenceDomain } from '../../domain/referenceDomain';
import { createScale } from '../../engine/createScale';
import { createDivergingScale } from '../../engine/divergingScale';
import { createSequentialScale } from '../../engine/sequentialScale';
import {
  DEFAULT_CATEGORICAL_FALLBACK,
  DEFAULT_CATEGORICAL_PALETTE,
} from '../../ramps/categoricalPalette';
import {
  DEFAULT_DIVERGING_RAMP_ID,
  DEFAULT_SEQUENTIAL_RAMP_ID,
  resolveColorRampInterpolator,
} from '../../ramps/colorRampCatalog';
import type {
  ContinuousDomainSpec,
  DivergingDomainSpec,
  ReferenceDomainSpec,
} from '../../spec/domainSpec';
import type {
  CategoricalColorScale,
  ColorLegendEntry,
  ColorStop,
  DivergingColorScale,
  SequentialColorScale,
  ThresholdColorScale,
} from './colorScaleTypes';

export type BuildCategoricalColorScaleOptions = {
  palette?: readonly string[];
  fallback?: string;
};

function sampleColorStops(
  domain: [number, number],
  getColor: (value: number) => string,
  count: number,
): readonly ColorStop[] {
  const [min, max] = domain;
  const steps = Math.max(2, count);
  const stops: ColorStop[] = [];

  for (let index = 0; index < steps; index += 1) {
    const t = index / (steps - 1);
    const value = min + t * (max - min);
    stops.push({ value, color: getColor(value) });
  }

  return stops;
}

function buildLegendStepEntries(
  domain: [number, number],
  getColor: (value: number) => string,
  steps: number,
  formatValue: NumberFormatter,
): readonly ColorLegendEntry[] {
  const [min, max] = domain;
  const count = Math.max(2, steps);

  return Array.from({ length: count }, (_, index) => {
    const t = index / (count - 1);
    const value = min + t * (max - min);

    return {
      id: `step-${index}`,
      label: formatValue(value),
      color: getColor(value),
    };
  });
}

function legendStepsForDomain(domain: [number, number], getColor: (value: number) => string) {
  return (steps: number, formatValue: NumberFormatter) =>
    buildLegendStepEntries(domain, getColor, steps, formatValue);
}

/** Assigns stable palette colors to categories (sorted for determinism). */
export function buildCategoricalColorScale(
  categories: string[],
  options: BuildCategoricalColorScaleOptions = {},
): CategoricalColorScale {
  const palette = options.palette ?? DEFAULT_CATEGORICAL_PALETTE;
  const fallback = options.fallback ?? DEFAULT_CATEGORICAL_FALLBACK;
  const unique = Array.from(
    new Set(categories.map((category) => category.trim()).filter(Boolean)),
  ).sort((left, right) => left.localeCompare(right));

  const legendEntries = unique.map((label, index) => ({
    id: label,
    label,
    color: palette[index % palette.length] ?? fallback,
  }));

  const lookup = new Map(legendEntries.map((entry) => [entry.label.toLowerCase(), entry.color]));

  return {
    kind: 'categorical',
    getColor: (category) => lookup.get(category.trim().toLowerCase()) ?? fallback,
    legendEntries,
  };
}

export type BuildSequentialColorScaleOptions = {
  domainSpec?: ContinuousDomainSpec;
  rampId?: string;
  clamp?: boolean;
};

/** Sequential color scale from observed or fixed continuous domain. */
export function buildSequentialColorScale(
  values: number[],
  options: BuildSequentialColorScaleOptions = {},
): SequentialColorScale | null {
  const domainSpec: ContinuousDomainSpec = options.domainSpec ?? {
    kind: 'continuous',
    mode: 'observed',
    filter: 'positive',
  };

  const domain = resolveContinuousDomain(values, domainSpec);
  if (!domain) {
    return null;
  }

  const rampId = options.rampId ?? DEFAULT_SEQUENTIAL_RAMP_ID;
  const interpolator = resolveColorRampInterpolator(rampId, 'sequential');
  const scale = createSequentialScale({
    domain,
    interpolator,
    clamp: options.clamp ?? true,
  });

  const getColor = (value: number) => scale(value);

  return {
    kind: 'sequential',
    domain,
    getColor,
    sampleStops: (count) => sampleColorStops(domain, getColor, count),
    legendSteps: legendStepsForDomain(domain, getColor),
  };
}

export type BuildDivergingColorScaleOptions = {
  domainSpec?: DivergingDomainSpec;
  rampId?: string;
  clamp?: boolean;
};

/** Diverging color scale for signed continuous values. */
export function buildDivergingColorScale(
  values: number[],
  options: BuildDivergingColorScaleOptions = {},
): DivergingColorScale | null {
  const domainSpec: DivergingDomainSpec = options.domainSpec ?? {
    kind: 'diverging',
    mode: 'observed',
  };

  const domain = resolveDivergingDomain(values, domainSpec);
  if (!domain) {
    return null;
  }

  const rampId = options.rampId ?? DEFAULT_DIVERGING_RAMP_ID;
  const interpolator = resolveColorRampInterpolator(rampId, 'diverging');
  const scale = createDivergingScale({
    domain,
    interpolator,
    clamp: options.clamp ?? true,
  });

  const getColor = (value: number) => scale(value);

  return {
    kind: 'diverging',
    domain,
    getColor,
    sampleStops: (count) => sampleColorStops(domain, getColor, count),
    legendSteps: legendStepsForDomain(domain, getColor),
  };
}

export type BuildReferenceColorScaleOptions = {
  referenceSpec: ReferenceDomainSpec;
  rampId?: string;
  clamp?: boolean;
};

/** Sequential color scale from zero to a reference maximum. */
export function buildReferenceColorScale(
  values: number[],
  options: BuildReferenceColorScaleOptions,
): SequentialColorScale | null {
  const resolved = resolveReferenceDomain(values, options.referenceSpec);
  if (!resolved) {
    return null;
  }

  const { domain } = resolved;
  const rampId = options.rampId ?? DEFAULT_SEQUENTIAL_RAMP_ID;
  const interpolator = resolveColorRampInterpolator(rampId, 'sequential');
  const scale = createSequentialScale({
    domain,
    interpolator,
    clamp: options.clamp ?? true,
  });

  const getColor = (value: number) => scale(value);

  return {
    kind: 'sequential',
    domain,
    getColor,
    sampleStops: (count) => sampleColorStops(domain, getColor, count),
    legendSteps: legendStepsForDomain(domain, getColor),
  };
}

export type BuildThresholdColorScaleOptions = {
  thresholds: readonly number[];
  range: readonly string[];
  formatValue: NumberFormatter;
};

/** Threshold color scale with interval bin legend entries. */
export function buildThresholdColorScale(
  options: BuildThresholdColorScaleOptions,
): ThresholdColorScale | null {
  const { thresholds, range, formatValue } = options;

  if (thresholds.length === 0 || range.length !== thresholds.length + 1) {
    return null;
  }

  const scale = createScale({
    type: 'threshold',
    domain: [...thresholds],
    range: [...range],
  });

  const getColor = (value: number) => String(scale(value));
  const labels = formatThresholdBinLabels(thresholds, formatValue);
  const legendEntries: ColorLegendEntry[] = labels.map((label, index) => ({
    id: `bin-${index}`,
    label,
    color: range[index] ?? range[range.length - 1] ?? 'currentColor',
  }));

  return {
    kind: 'threshold',
    getColor,
    legendEntries,
  };
}
