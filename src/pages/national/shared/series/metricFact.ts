/**
 * One published profile figure from the metrics API.
 * Machine units live in ETL / units tables — presentation labels stay in
 * route copy / Size legend. Do not expect a `unit` field on the wire.
 */
export type MetricFact = {
  value: number | null;
};
