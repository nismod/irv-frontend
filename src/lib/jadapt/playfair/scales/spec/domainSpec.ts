/**
 * Declarative domain rules for playfair scales.
 * Resolve with domain/* resolvers; callers own concrete spec instances.
 */

export type DomainMode = 'observed' | 'fixed';

/** Which values participate when resolving an observed domain. */
export type ValueFilter = 'finite' | 'non-negative' | 'positive';

export type ContinuousDomainSpec = {
  kind: 'continuous';
  mode: DomainMode;
  fixed?: [number, number];
  filter?: ValueFilter;
  /** Floor override when mode is observed — e.g. 0 for non-negative data. */
  min?: number;
  max?: number;
  minSpan?: number;
  /** Clamp stored fixed bounds to an allowed interval. */
  fixedClamp?: { min: number; max: number };
};

export type DivergingDomainSpec = {
  kind: 'diverging';
  mode: DomainMode;
  fixedMaxAbs?: number;
};

export const DEFAULT_DOMAIN_MIN_SPAN = 1;
