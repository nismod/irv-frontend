/**
 * One published profile figure from the metrics API.
 * Presentation labels stay in route copy / Size legend. Extra wire keys
 * (e.g. `unit`) are ignored.
 */
export type MetricFact = {
  value: number | null;
};
