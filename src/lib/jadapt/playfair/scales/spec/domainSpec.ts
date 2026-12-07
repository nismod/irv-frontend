/**
 * Declarative domain rules for playfair scales.
 * Resolve with domain/* resolvers; routes own concrete spec instances.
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

export type LogDomainSpec = {
  kind: 'log';
  mode: DomainMode;
  fixed?: [number, number];
  /** Log scales require strictly positive domain endpoints. */
  excludeZero?: boolean;
  minSpan?: number;
  fixedClamp?: { min: number; max: number };
};

export type DivergingDomainSpec = {
  kind: 'diverging';
  mode: DomainMode;
  fixedMaxAbs?: number;
};

export type ReferenceDomainSpec = {
  kind: 'reference';
  mode: DomainMode;
  fixedReference?: number;
  filter?: ValueFilter;
};

export type DomainSpec =
  ContinuousDomainSpec | LogDomainSpec | DivergingDomainSpec | ReferenceDomainSpec;

export const DEFAULT_DOMAIN_MIN_SPAN = 1;
