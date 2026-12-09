import type { StackedBarEndLabel } from '@/lib/playfair/charts/band/stacked/stackedBarEndLabel';

/**
 * Mix bar-end figure from the map series — tip annotation only, not bar
 * length (stacks are always composition shares summing to 100). Neutral ink;
 * do not print the mix-share percent or convert share back to a count.
 * Formats the numeric End figure only — the End legend noun comes from
 * `sizeTipLabel` when set (Wealth Distribution); otherwise Mix has no End
 * legend row. Mix subcategory absolute units live in tooltips. Currency tip
 * figures keep a `$` prefix; label chrome uses `USD` / `USD/year`.
 */
export function rankedMixEndLabel(
  value: number | null | undefined,
  format: (value: number) => string,
): StackedBarEndLabel | null {
  if (value == null || !Number.isFinite(value)) {
    return null;
  }
  return { text: format(value) };
}
