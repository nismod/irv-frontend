/** Resolves symmetric diverging domains centered on zero. */

import type { DivergingDomainSpec } from '../spec/domainSpec';
import { isFiniteNumber } from './valueFilter';

function observedDivergingDomain(values: number[]): [number, number] | null {
  const magnitudes = values
    .filter((value) => isFiniteNumber(value))
    .map((value) => Math.abs(value));

  if (magnitudes.length === 0) {
    return null;
  }

  const maxAbs = Math.max(...magnitudes, 0);
  if (maxAbs <= 0) {
    return null;
  }

  return [-maxAbs, maxAbs];
}

/** Resolves a symmetric diverging domain for signed continuous encodings. */
export function resolveDivergingDomain(
  values: number[],
  spec: DivergingDomainSpec,
): [number, number] | null {
  if (spec.mode === 'fixed') {
    const fixedMaxAbs = spec.fixedMaxAbs;
    if (fixedMaxAbs === undefined || !isFiniteNumber(fixedMaxAbs) || fixedMaxAbs <= 0) {
      return null;
    }

    return [-fixedMaxAbs, fixedMaxAbs];
  }

  return observedDivergingDomain(values);
}
