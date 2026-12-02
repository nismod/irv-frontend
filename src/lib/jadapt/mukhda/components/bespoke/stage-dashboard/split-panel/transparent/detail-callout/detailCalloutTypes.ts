/** One metric row in a detail callout body. */
export type DetailCalloutMetricRow = {
  /** Formatted figure, including currency or percent marks when present. */
  value: string;
  /** Unit noun after the figure; empty when the figure is self-describing. */
  label: string;
  /** Leading context (e.g. year) — regular weight before semibold value. */
  prefix?: string;
  /**
   * Muted inline after value/label — already wrapped (e.g. ` (5.34K km²)`).
   * Prefer over `caption` when the counterpart sits on the same line.
   */
  valueSuffix?: string;
  /** Muted line under the value+label (e.g. share-of-total second line). */
  caption?: string;
};
