/** Normalizes Base UI slider change payloads to a single index value. */
export function normalizeSliderChangeValue(next: number | readonly number[]): number | undefined {
  const raw = Array.isArray(next) ? next[0] : next;
  return typeof raw === 'number' && Number.isFinite(raw) ? raw : undefined;
}
