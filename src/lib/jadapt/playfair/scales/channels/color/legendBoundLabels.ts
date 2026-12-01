import {
  formatLegendDomainBounds,
  type ScaleBoundLabels,
} from '@/lib/playfair/format/bounds/scaleBound';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

export type LegendBoundLabelInput = {
  /** Catalog-wide per-cell extents; the current slice cannot exceed them. */
  catalogBounds?: boolean;
  /** Fixed domain or proportional fixed reference — not dynamic observed domain. */
  fixedEndpointScale: boolean;
  domainMin: number;
};

/**
 * Inclusive bound flags for continuous color legend endpoints from encoding context.
 * Does not inspect observed data — see catalogBounds and domainMin === 0 rules.
 */
export function resolveLegendBoundLabels(input: LegendBoundLabelInput): ScaleBoundLabels {
  if (input.catalogBounds || !input.fixedEndpointScale) {
    return { minInclusive: false, maxInclusive: false };
  }

  return {
    minInclusive: input.domainMin !== 0,
    maxInclusive: true,
  };
}

/** Formats both domain endpoints from encoding context and a formatter. */
export function formatLegendDomainFromContext(
  domain: [number, number],
  context: LegendBoundLabelInput,
  formatValue: NumberFormatter,
): { minLabel: string; maxLabel: string } {
  const labels = resolveLegendBoundLabels(context);
  return formatLegendDomainBounds(domain, labels, formatValue);
}
