/**
 * Unit-square ticks as percents. Lorenz's default is one decimal on 0–1;
 * national concentration curves want 0%, 20%, 100%.
 */
export function formatConcentrationShareTick(value: number): string {
  return `${Math.round(value * 100)}%`;
}
