/** Resolves continuous numeric domains from data and ContinuousDomainSpec. */

import type { ContinuousDomainSpec, ValueFilter } from '../spec/domainSpec';
import { DEFAULT_DOMAIN_MIN_SPAN } from '../spec/domainSpec';
import { clampNumber, filterValues } from './valueFilter';

function defaultFallbackMin(filter: ValueFilter): number {
  return filter === 'non-negative' ? 0 : 1;
}

/** Normalizes a fixed domain so min <= max with a positive span. */
export function normalizeFixedDomain(
  fixed: [number, number] | undefined,
  fallback: [number, number],
  options: {
    minSpan?: number;
    fixedClamp?: { min: number; max: number };
  } = {},
): [number, number] {
  const minSpan = options.minSpan ?? DEFAULT_DOMAIN_MIN_SPAN;
  const [rawMin, rawMax] = fixed ?? fallback;

  let min = Math.min(rawMin, rawMax);
  let max = Math.max(rawMin, rawMax);

  if (options.fixedClamp) {
    const { min: clampMin, max: clampMax } = options.fixedClamp;
    min = clampNumber(min, clampMin, clampMax - minSpan);
    max = clampNumber(max, min + minSpan, clampMax);
  }

  const span = Math.max(minSpan, max - min);
  return [min, min + span];
}

export function isValidContinuousDomain(domain: [number, number]): boolean {
  const [min, max] = domain;
  return Number.isFinite(min) && Number.isFinite(max) && max > min;
}

/** Resolves a continuous domain for linear, sqrt, sequential, or size channels. */
export function resolveContinuousDomain(
  values: number[],
  spec: ContinuousDomainSpec,
): [number, number] | null {
  const filter = spec.filter ?? 'positive';
  const minSpan = spec.minSpan ?? DEFAULT_DOMAIN_MIN_SPAN;
  const filtered = filterValues(values, filter).sort((a, b) => a - b);
  const fallbackMin = spec.min ?? defaultFallbackMin(filter);

  if (spec.mode === 'fixed') {
    const observed: [number, number] =
      filtered.length > 0
        ? [filtered[0] as number, filtered[filtered.length - 1] as number]
        : [fallbackMin, fallbackMin + minSpan];

    const domain = normalizeFixedDomain(spec.fixed, observed, {
      minSpan,
      fixedClamp: spec.fixedClamp,
    });

    return isValidContinuousDomain(domain) ? domain : null;
  }

  if (filtered.length === 0) {
    return null;
  }

  let min = filtered[0] as number;
  let max = filtered[filtered.length - 1] as number;

  if (spec.min !== undefined) {
    min = spec.min;
  }
  if (spec.max !== undefined) {
    max = spec.max;
  }

  if (max < min) {
    max = min;
  }

  const span = Math.max(minSpan, max - min);
  return [min, min + span];
}
