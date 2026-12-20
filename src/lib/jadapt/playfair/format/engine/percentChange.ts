/** Two-value percent change — not part of the NumberFormatSpec compiler. */

import { formatDecimal } from './compact';

/**
 * Returns a signed percent change string, or null when start is zero (undefined ratio).
 * e.g. formatPercentChange(100, 125) → "+25.0%"
 */
export function formatPercentChange(start: number, end: number, decimals = 1): string | null {
  if (start === 0) {
    return null;
  }

  const percent = ((end - start) / start) * 100;
  const sign = percent > 0 ? '+' : '';
  return `${sign}${formatDecimal(percent, decimals)}%`;
}
