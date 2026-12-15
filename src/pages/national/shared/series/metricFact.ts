/**
 * One published profile figure from the metrics API.
 * Presentation labels stay in route copy / Size legend. Extra wire keys
 * (e.g. `unit`) are ignored.
 */
export type MetricFact = {
  value: number | null;
};

/** True when the wire value looks like a published fact (`value` at the root). */
export function isMetricFactWire(value: unknown): value is MetricFact {
  if (value == null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  if (!('value' in value)) {
    return false;
  }
  const amount = (value as { value: unknown }).value;
  return amount == null || typeof amount === 'number';
}

/** Domain `MetricFact` from wire (drops keys such as `unit`). */
export function metricFactFromWire(value: unknown): MetricFact {
  if (!isMetricFactWire(value)) {
    return { value: null };
  }
  return { value: value.value };
}
