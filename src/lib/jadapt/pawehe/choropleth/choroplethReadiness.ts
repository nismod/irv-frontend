import type { FeatureCollection } from 'geojson';

import {
  isChoroplethQueryPending,
  type ChoroplethQueryFlags,
} from '@/lib/pawehe/choropleth/choroplethQueryFlags';
import type { ChoroplethScaleStatus } from '@/lib/pawehe/choropleth/StageChoropleth';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

/** Choropleth join readiness for a shared geography + optional fill. */
export type ChoroplethReadinessStatus = 'outline' | 'pending' | 'ready' | 'empty' | 'error';

export type ChoroplethLiveFill<T> = {
  data: readonly T[];
  scale: ContinuousColorScale | null;
  formatValue: NumberFormatter;
  noDataLabel: string;
} & ChoroplethQueryFlags;

export type ChoroplethLiveInput<T> = {
  /** False when no metric fill is the active overlay layer. */
  fillActive: boolean;
  boundaries: FeatureCollection | null;
  geography: ChoroplethQueryFlags;
  /** Present when `fillActive`. */
  fill: ChoroplethLiveFill<T> | null;
};

/** Fields fed into `useStageChoropleth` for map + hover join. */
export type ChoroplethPaint<T> = {
  boundaries: FeatureCollection | null;
  data: readonly T[];
  scale: ContinuousColorScale | null;
  formatValue: NumberFormatter | undefined;
  noDataLabel: string | undefined;
};

export type ChoroplethReadinessLive<T> = {
  status: ChoroplethReadinessStatus;
  /** Legend slot before hold is applied. */
  scaleStatus: ChoroplethScaleStatus;
  paint: ChoroplethPaint<T>;
};

function liveOutlinePaint<T>(
  boundaries: FeatureCollection | null,
  outlineRows: readonly T[],
): ChoroplethPaint<T> {
  return {
    boundaries,
    data: outlineRows,
    scale: null,
    formatValue: undefined,
    noDataLabel: undefined,
  };
}

function liveFillPaint<T>(
  boundaries: FeatureCollection | null,
  fill: ChoroplethLiveFill<T>,
): ChoroplethPaint<T> {
  return {
    boundaries,
    data: fill.data,
    scale: fill.scale,
    formatValue: fill.formatValue,
    noDataLabel: fill.noDataLabel,
  };
}

/**
 * Pure readiness for one geography + optional fill snapshot (no hold).
 *
 * `boundaries == null` is pending only while geography is still in flight.
 * A settled geography/metrics failure is `error`.
 */
export function resolveChoroplethStatus<T>(
  input: ChoroplethLiveInput<T>,
): ChoroplethReadinessStatus {
  if (!input.fillActive || input.fill == null) {
    return 'outline';
  }

  const geographyPending = isChoroplethQueryPending(input.geography);
  const metricsPending = isChoroplethQueryPending(input.fill);
  if (geographyPending || metricsPending) {
    return 'pending';
  }

  // Missing polygons after a failed or empty geography response — not a wait.
  if (input.boundaries == null || input.geography.isError || input.fill.isError) {
    return 'error';
  }

  if (input.fill.scale == null) {
    return 'empty';
  }

  return 'ready';
}

export function scaleStatusForReadiness(status: ChoroplethReadinessStatus): ChoroplethScaleStatus {
  switch (status) {
    case 'pending':
      return 'pending';
    case 'ready':
      return 'ready';
    case 'error':
      return 'error';
    case 'empty':
    case 'outline':
      return 'empty';
  }
}

/**
 * Resolve live paint for a status without hold.
 * The hook applies {@link useHeldWhilePending} on top of this snapshot.
 */
export function liveChoroplethPaint<T>(
  input: ChoroplethLiveInput<T>,
  outlineRows: readonly T[],
  status: ChoroplethReadinessStatus,
): ChoroplethPaint<T> {
  if (status === 'outline' || input.fill == null) {
    return liveOutlinePaint(input.boundaries, outlineRows);
  }
  return liveFillPaint(input.boundaries, input.fill);
}

/**
 * Live readiness snapshot (status + paint) before hold.
 * Prefer `useChoroplethReadiness` in UI so pending frames keep last coherent
 * paint for the same `holdKey`.
 */
export function resolveChoroplethLiveReadiness<T>(
  input: ChoroplethLiveInput<T>,
  outlineRows: readonly T[],
): ChoroplethReadinessLive<T> {
  const status = resolveChoroplethStatus(input);
  return {
    status,
    scaleStatus: scaleStatusForReadiness(status),
    paint: liveChoroplethPaint(input, outlineRows, status),
  };
}

export type ChoroplethReadiness<T> = {
  status: ChoroplethReadinessStatus;
  /** For legends: pending vs settled empty vs ready bar vs load error. */
  scaleStatus: ChoroplethScaleStatus;
  paint: ChoroplethPaint<T>;
  /** True when paint is the held frame from a prior coherent join. */
  held: boolean;
};

/**
 * Apply hold to a live readiness snapshot.
 * Pending/error prefer hold when present so the map does not flash hollow.
 * Outline and cold pending return live paint (`held` is false for those).
 */
export function applyChoroplethPaintHold<T>(
  live: ChoroplethReadinessLive<T>,
  held: { value: ChoroplethPaint<T>; held: boolean },
): ChoroplethReadiness<T> {
  if (held.held) {
    return {
      status: live.status,
      scaleStatus: held.value.scale != null ? 'ready' : 'pending',
      paint: held.value,
      held: true,
    };
  }

  return {
    status: live.status,
    scaleStatus: live.scaleStatus,
    paint: live.paint,
    held: false,
  };
}
