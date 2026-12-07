/**
 * Largest-remainder shares in tenths of a percent so parts sum to 100.
 * Callers pass absolute counts (or any common unit). Empty or non-positive
 * totals yield zeros.
 */
export function sharePartsToHundred(values: readonly number[]): number[] {
  if (values.length === 0) {
    return [];
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  if (!(total > 0)) {
    return values.map(() => 0);
  }

  const tenths = values.map((value) => (value / total) * 1000);
  const floors = tenths.map((value) => Math.floor(value));
  let leftover = 1000 - floors.reduce((sum, value) => sum + value, 0);
  const byFraction = tenths
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((left, right) => right.fraction - left.fraction);

  const out = [...floors];
  for (let step = 0; leftover > 0; step += 1) {
    out[byFraction[step % byFraction.length].index] += 1;
    leftover -= 1;
  }

  return out.map((value) => value / 10);
}
