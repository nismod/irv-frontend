/** Numeric filtering and clamping for domain resolution. */

import type { ValueFilter } from '../spec/domainSpec';

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function filterValues(values: number[], filter: ValueFilter): number[] {
  switch (filter) {
    case 'positive':
      return values.filter((value) => isFiniteNumber(value) && value > 0);
    case 'non-negative':
      return values.filter((value) => isFiniteNumber(value) && value >= 0);
    case 'finite':
      return values.filter((value) => isFiniteNumber(value));
    default: {
      const _exhaustive: never = filter;
      return _exhaustive;
    }
  }
}
