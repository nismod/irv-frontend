import type { RankedStackPart } from '@/lib/playfair/charts/band/stacked/buildRankedStackedBarItems';
import { chartSegmentColorForId } from '@/lib/playfair/legend/panel/chartLegendColors';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';

/**
 * Join partition series into Mix parts per admin id, in `segments` paint order.
 * An id present on any band is included; a missing band value is null so the
 * stacked builder can drop the row. Part colors use `colorLadder` (defaults to
 * `bands`) so a filtered Mix subset keeps the same identity as the full
 * category ladder on place composition charts.
 */
export function mixPartsByAdmId<T extends string>(
  bands: readonly T[],
  segments: readonly { id: T; label: string }[],
  byBand: Record<T, Map<string, number>>,
  /** Full category order for fills when `bands` / `segments` are a subset. */
  colorLadder: readonly string[] = bands,
): Map<string, readonly RankedStackPart[]> {
  const ids = new Set<string>();
  for (const band of bands) {
    for (const id of byBand[band].keys()) {
      ids.add(id);
    }
  }

  const parts = new Map<string, readonly RankedStackPart[]>();
  for (const id of ids) {
    parts.set(
      id,
      segments.map((segment) => ({
        id: segment.id,
        label: segment.label,
        value: byBand[segment.id].get(id) ?? null,
        color: chartSegmentColorForId(segment.id, colorLadder),
      })),
    );
  }
  return parts;
}

/** One Mix-partition metric query. Regions may still be loading. */
export type MixMetricQuery = {
  regions?: readonly NationalAdminRow[];
  isFetching: boolean;
  isError: boolean;
};

export type MixFromMetricQueries = {
  partsByAdmId: ReadonlyMap<string, readonly RankedStackPart[]>;
  isFetching: boolean;
  isError: boolean;
};

/**
 * Absolute sum of Mix parts for a place — Mix tooltip region total when there
 * is no published whole series (e.g. wealth q1–q5). Null if any part is
 * missing so a partial stack is not shown as complete.
 */
export function mixPartsAbsoluteSum(
  parts: readonly { value: number | null }[] | undefined,
): number | null {
  if (parts == null || parts.length === 0) {
    return null;
  }
  let sum = 0;
  for (const part of parts) {
    if (part.value == null || !Number.isFinite(part.value)) {
      return null;
    }
    sum += part.value;
  }
  return sum;
}

/**
 * Join Mix partition queries into stack parts.
 * `enabled` is true while the Mix control is visible, not only while Mix is
 * showing. Disabled returns empty parts and idle flags.
 */
export function mixFromMetricQueries<T extends string>(
  enabled: boolean,
  bands: readonly T[],
  segments: readonly { id: T; label: string }[],
  queries: Record<T, MixMetricQuery>,
): MixFromMetricQueries {
  if (!enabled) {
    return {
      partsByAdmId: new Map(),
      isFetching: false,
      isError: false,
    };
  }

  const byBand = {} as Record<T, Map<string, number>>;
  let isFetching = false;
  let isError = false;
  for (const band of bands) {
    const query = queries[band];
    byBand[band] = absoluteByAdmId(query.regions ?? []);
    isFetching = isFetching || query.isFetching;
    isError = isError || query.isError;
  }

  return {
    partsByAdmId: mixPartsByAdmId(bands, segments, byBand),
    isFetching,
    isError,
  };
}
