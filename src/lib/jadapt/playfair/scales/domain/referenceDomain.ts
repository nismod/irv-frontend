/** Resolves reference values and [0, reference] domains for proportional mapping. */

import type { ReferenceDomainSpec } from '../spec/domainSpec';
import { filterValues, isFiniteNumber } from './valueFilter';

export type ReferenceResolution = {
  reference: number;
  domain: [number, number];
};

/** Resolves the reference maximum for proportional size or color mapping. */
export function resolveReferenceValue(values: number[], spec: ReferenceDomainSpec): number | null {
  const filter = spec.filter ?? 'positive';
  const filtered = filterValues(values, filter).sort((a, b) => a - b);

  if (spec.mode === 'fixed') {
    if (!isFiniteNumber(spec.fixedReference) || spec.fixedReference <= 0) {
      return null;
    }
    return spec.fixedReference;
  }

  if (filtered.length === 0) {
    return null;
  }

  const reference = filtered[filtered.length - 1] as number;
  return reference > 0 ? reference : null;
}

/** Reference domain from zero to the resolved reference value. */
export function resolveReferenceDomain(
  values: number[],
  spec: ReferenceDomainSpec,
): ReferenceResolution | null {
  const reference = resolveReferenceValue(values, spec);
  if (reference === null || reference <= 0) {
    return null;
  }

  return {
    reference,
    domain: [0, reference],
  };
}
