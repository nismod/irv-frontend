/** Resolves metric × surface policy tables into specs or formatters. */

import { createNumberFormatter } from '../spec/createNumberFormatter';
import type { NumberFormatSpec, NumberFormatter } from '../spec/numberFormatSpec';
import type { DisplaySurface } from './displaySurface';

/** Route-owned table: each metric maps surfaces to a format spec. */
export type FormatPolicy<M extends string> = Record<
  M,
  Partial<Record<DisplaySurface, NumberFormatSpec>>
>;

function resolvePolicyEntry<M extends string>(
  policy: FormatPolicy<M>,
  metric: M,
  surface: DisplaySurface,
): NumberFormatSpec {
  const metricPolicy = policy[metric];

  if (!metricPolicy) {
    throw new Error(`playfair/format: no format policy for metric "${String(metric)}"`);
  }

  const spec = metricPolicy[surface];

  if (!spec) {
    throw new Error(
      `playfair/format: no format spec for metric "${String(metric)}" on surface "${surface}"`,
    );
  }

  return spec;
}

/** Returns the NumberFormatSpec for a metric on a display surface. */
export function resolveFormatSpec<M extends string>(
  policy: FormatPolicy<M>,
  metric: M,
  surface: DisplaySurface,
): NumberFormatSpec {
  return resolvePolicyEntry(policy, metric, surface);
}

/** Returns a compiled formatter for a metric on a display surface. */
export function resolveFormatter<M extends string>(
  policy: FormatPolicy<M>,
  metric: M,
  surface: DisplaySurface,
): NumberFormatter {
  return createNumberFormatter(resolvePolicyEntry(policy, metric, surface));
}
