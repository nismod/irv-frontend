import { precisionFixed } from 'd3-format';

import {
  COMPACT_SCALE_FROM,
  formatCompact,
  formatDecimal,
  trimTrailingZeros,
} from '@/lib/playfair/format/engine/compact';

/**
 * Minimum positive gap between consecutive sorted ticks.
 * Falls back to `1` when the set cannot define a step.
 */
function tickStep(ticks: readonly number[]): number {
  const sorted = [...new Set(ticks.filter((t) => Number.isFinite(t)))].sort((a, b) => a - b);
  let step = Infinity;
  for (let i = 1; i < sorted.length; i += 1) {
    const gap = sorted[i]! - sorted[i - 1]!;
    if (gap > 0 && gap < step) {
      step = gap;
    }
  }
  return Number.isFinite(step) ? step : 1;
}

/**
 * Continuous-axis tick labels for a known tick set.
 *
 * Infers decimal places from the minimum tick step so neighbouring marks stay
 * distinct (e.g. `0.2` vs `0.4`). Values at `|v| ≥ 1000` use branded
 * `formatCompact` (`K`/`M`/`B`) — not d3 SI — so labels fit the continuous Y
 * gutter. Do not use for bar ends or other single-value magnitude labels;
 * those stay on `formatCompact` alone.
 */
export function createContinuousAxisTickFormatter(
  ticks: readonly number[],
): (value: number) => string {
  const step = tickStep(ticks);
  const places = Math.max(0, precisionFixed(step));

  return (value: number) => {
    if (!Number.isFinite(value)) {
      return '';
    }
    const abs = Math.abs(value);
    if (abs >= COMPACT_SCALE_FROM) {
      return formatCompact(value);
    }
    if (abs === 0) {
      return '0';
    }
    return trimTrailingZeros(formatDecimal(value, places));
  };
}
