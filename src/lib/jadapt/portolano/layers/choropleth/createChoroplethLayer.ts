import type { Color, PickingInfo } from '@deck.gl/core';
import { GeoJsonLayer } from '@deck.gl/layers';
import type { Feature } from 'geojson';

import { createFeatureIdResolver } from '@/lib/portolano/interaction/createFeatureIdResolver';
import type { FeaturePick } from '@/lib/portolano/interaction/featurePickTypes';
import type {
  ChoroplethBoundaries,
  ChoroplethFillPolicy,
} from '@/lib/portolano/layers/choropleth/choroplethTypes';

const DEFAULT_NO_DATA_FILL_COLOR: Color = [200, 200, 200, 255];
const DEFAULT_VALUED_FILL_COLOR: Color = [14, 116, 144, 190];
const DEFAULT_LINE_COLOR: Color = [255, 255, 255, 255];

export type ChoroplethPickHandler = (pick: FeaturePick | null, info: PickingInfo) => void;

export type CreateChoroplethLayerProps<T> = {
  id: string;
  boundaries: ChoroplethBoundaries;
  data: readonly T[];
  /** Stable id on each boundary feature (join key). */
  getFeatureId: (feature: Feature) => string;
  /** Stable id on each table row (join key). */
  getDataId: (datum: T) => string;
  getValue: (datum: T) => number | null;
  fillPolicy?: ChoroplethFillPolicy;
  noDataColor?: Color;
  getLineColor?: Color;
  getLineWidth?: number;
  lineWidthMinPixels?: number;
  opacity?: number;
  /**
   * When omitted, defaults to `true` if `onHover` or `onClick` is set,
   * otherwise `false`.
   */
  pickable?: boolean;
  onHover?: ChoroplethPickHandler;
  onClick?: ChoroplethPickHandler;
};

/**
 * Key for joined table values. Changes when a row id or value changes, even if
 * the row count stays the same, so a cached deck layer rebuilds its fills.
 */
export function choroplethDataRevision<T>(
  data: readonly T[],
  getDataId: (datum: T) => string,
  getValue: (datum: T) => number | null,
): string {
  let hash = 2166136261;
  for (const datum of data) {
    const token = `${getDataId(datum)}\0${getValue(datum) ?? ''}\0`;
    for (let index = 0; index < token.length; index += 1) {
      hash ^= token.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
  }
  return (hash >>> 0).toString(16);
}

/**
 * Builds a feature-id → value map for choropleth joins.
 * Exported for unit tests and callers that need the same join outside deck.
 */
export function buildChoroplethValueById<T>(
  data: readonly T[],
  getDataId: (datum: T) => string,
  getValue: (datum: T) => number | null,
): Map<string, number | null> {
  const valueById = new Map<string, number | null>();
  for (const datum of data) {
    valueById.set(getDataId(datum), getValue(datum));
  }
  return valueById;
}

/**
 * Creates a fill-encoded GeoJsonLayer choropleth: stable boundaries, tabular
 * join on feature id, metric mapped to polygon fill with optional borders.
 * Optional `onHover` / `onClick` emit resolved `FeaturePick`s; the caller owns
 * highlight and selection state.
 */
export function createChoroplethLayer<T>(props: CreateChoroplethLayerProps<T>): GeoJsonLayer {
  const {
    id,
    boundaries,
    data,
    getFeatureId,
    getDataId,
    getValue,
    fillPolicy,
    noDataColor = DEFAULT_NO_DATA_FILL_COLOR,
    getLineColor = DEFAULT_LINE_COLOR,
    getLineWidth = 1,
    lineWidthMinPixels = 1,
    opacity = 1,
    onHover,
    onClick,
    pickable = Boolean(onHover || onClick),
  } = props;

  const valueById = buildChoroplethValueById(data, getDataId, getValue);
  const readFillColor =
    fillPolicy?.getFillColor ??
    ((_feature: Feature, value: number | null) =>
      value == null ? noDataColor : DEFAULT_VALUED_FILL_COLOR);
  const fillColorUpdateTriggers = fillPolicy?.updateTriggers ?? [
    choroplethDataRevision(data, getDataId, getValue),
  ];
  const resolvePick = createFeatureIdResolver(id, getFeatureId);

  return new GeoJsonLayer({
    id,
    data: boundaries,
    pickable,
    opacity,
    filled: true,
    stroked: true,
    extruded: false,
    lineWidthUnits: 'pixels',
    lineWidthMinPixels,
    lineJointRounded: true,
    getLineColor,
    getLineWidth,
    getFillColor: (feature: Feature) => {
      const featureId = getFeatureId(feature);
      const value = valueById.get(featureId) ?? null;
      return readFillColor(feature, value);
    },
    updateTriggers: {
      getFillColor: fillColorUpdateTriggers,
    },
    onHover: onHover
      ? (info) => {
          onHover(info.object ? resolvePick(info.object) : null, info);
        }
      : undefined,
    onClick: onClick
      ? (info) => {
          onClick(info.object ? resolvePick(info.object) : null, info);
        }
      : undefined,
  });
}
