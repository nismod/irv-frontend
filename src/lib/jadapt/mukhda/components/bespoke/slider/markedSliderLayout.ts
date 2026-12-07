export function clampSliderIndex(value: number, count: number): number {
  const maxIndex = Math.max(count - 1, 0);
  return Math.min(Math.max(Math.round(value), 0), maxIndex);
}

export function resolveStepPositionPercent(index: number, maxIndex: number): number {
  return maxIndex <= 0 ? 0 : (index / maxIndex) * 100;
}

/**
 * 0–100 position of a continuous value in `[min, max]`.
 * Used for continuous landmark marks; pair with {@link resolveStepLeftPercent}.
 */
export function resolveContinuousPositionPercent(value: number, min: number, max: number): number {
  const span = max - min;
  if (span <= 0) return 0;
  return ((value - min) / span) * 100;
}

/** Thumb-center offset. Inset by half thumb so the thumb stays inside the track. */
export function resolveStepLeftPercent(position: number): string {
  return `calc(var(--muk-slider-edge-inset) + (100% - 2 * var(--muk-slider-edge-inset)) * ${position} / 100)`;
}

/** Fill from the track start to the thumb center; full width at the last step. */
export function resolveMarkedSliderFillWidth(safeValue: number, maxIndex: number): string {
  if (safeValue === maxIndex) {
    return '100%';
  }

  return resolveStepLeftPercent(resolveStepPositionPercent(safeValue, maxIndex));
}
