/**
 * Figure string plus optional unit noun, for chrome that styles them apart.
 * Currency and percent marks stay on `main`. `suffix` is the unit noun, or empty.
 */

import type { NumberFormatter } from './spec/numberFormatSpec';

/** Figure (with affixes) plus optional unit noun. */
export type DisplayValue = {
  /** Formatted figure, including in-number affixes (`$1.4M`, `12.3%`). */
  main: string;
  /** Unit noun after the figure; empty when the figure is self-describing. */
  suffix: string;
};

/** Assemble a split readout. The suffix does not depend on the number. */
export function displayValue(
  value: number,
  formatNumber: NumberFormatter,
  suffix: string,
): DisplayValue {
  return { main: formatNumber(value), suffix };
}
