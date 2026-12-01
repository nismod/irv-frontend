/** Threshold bin interval label formatting. */

import type { NumberFormatter } from '../spec/numberFormatSpec';
import { formatIntervalBoundPair, type IntervalBound } from './boundNotation';

export type { IntervalBound, IntervalEndpoint } from './boundNotation';

/** Formats one threshold bin row from lower/upper bound specs. */
export function formatInterval(
  lower: IntervalBound,
  upper: IntervalBound,
  formatValue: NumberFormatter,
): string {
  return formatIntervalBoundPair(lower, upper, formatValue);
}

/** All bin labels for a d3 threshold scale (n breaks → n + 1 bins). */
export function formatThresholdBinLabels(
  thresholds: readonly number[],
  formatValue: NumberFormatter,
): string[] {
  if (thresholds.length === 0) {
    return [];
  }

  const labels: string[] = [
    formatInterval(
      { kind: 'unbounded' },
      { kind: 'bounded', value: thresholds[0], endpoint: 'open' },
      formatValue,
    ),
  ];

  for (let index = 1; index < thresholds.length; index += 1) {
    labels.push(
      formatInterval(
        { kind: 'bounded', value: thresholds[index - 1], endpoint: 'closed' },
        { kind: 'bounded', value: thresholds[index], endpoint: 'open' },
        formatValue,
      ),
    );
  }

  labels.push(
    formatInterval(
      { kind: 'bounded', value: thresholds[thresholds.length - 1], endpoint: 'closed' },
      { kind: 'unbounded' },
      formatValue,
    ),
  );

  return labels;
}
