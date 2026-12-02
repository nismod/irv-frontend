/** Resolves strictly-positive domains for log and symlog scales. */

import type { LogDomainSpec } from '../spec/domainSpec';
import { DEFAULT_DOMAIN_MIN_SPAN } from '../spec/domainSpec';
import { isValidContinuousDomain, normalizeFixedDomain } from './continuousDomain';
import { filterValues, isFiniteNumber } from './valueFilter';

/** Ensures domain endpoints are valid for d3 log scales (min > 0). */
export function normalizeLogDomain(
  domain: [number, number],
  minSpan: number = DEFAULT_DOMAIN_MIN_SPAN,
): [number, number] | null {
  const [rawMin, rawMax] = domain;
  if (!isFiniteNumber(rawMin) || !isFiniteNumber(rawMax)) {
    return null;
  }

  const min = Math.min(rawMin, rawMax);
  let max = Math.max(rawMin, rawMax);

  if (min <= 0) {
    return null;
  }

  const span = Math.max(minSpan, max - min);
  max = min + span;

  if (!isValidContinuousDomain([min, max])) {
    return null;
  }

  return [min, max];
}

/** Resolves a strictly positive domain for log-scale construction. */
export function resolveLogDomain(values: number[], spec: LogDomainSpec): [number, number] | null {
  const excludeZero = spec.excludeZero ?? true;
  const minSpan = spec.minSpan ?? DEFAULT_DOMAIN_MIN_SPAN;
  const filtered = filterValues(values, excludeZero ? 'positive' : 'non-negative').sort(
    (a, b) => a - b,
  );

  if (spec.mode === 'fixed') {
    const observed: [number, number] =
      filtered.length > 0
        ? [filtered[0] as number, filtered[filtered.length - 1] as number]
        : [1, 1 + minSpan];

    const normalized = normalizeFixedDomain(spec.fixed, observed, {
      minSpan,
      fixedClamp: spec.fixedClamp,
    });

    return normalizeLogDomain(normalized, minSpan);
  }

  if (filtered.length === 0) {
    return null;
  }

  const min = filtered[0] as number;
  const max = filtered[filtered.length - 1] as number;
  const span = Math.max(minSpan, max - min);

  return normalizeLogDomain([min, min + span], minSpan);
}
