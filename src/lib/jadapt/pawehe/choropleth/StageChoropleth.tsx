import type { Feature } from 'geojson';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { useTheme } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';
import { DetailCallout } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/DetailCallout';
import { CursorTooltipReadout } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipReadout';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import {
  CHOROPLETH_NO_DATA_CSS,
  CHOROPLETH_NO_DATA_FILL_POLICY,
  CHOROPLETH_OUTLINE_FILL_POLICY,
  choroplethFillPolicy,
} from '@/lib/pawehe/choropleth/choroplethFillPolicy';
import {
  stageHoverGlyphGeometry,
  type StageHoverModule,
} from '@/lib/pawehe/hover/stageHoverModule';
import { LegendEncodingStatus } from '@/lib/pawehe/legend/LegendEncodingStatus';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardHover } from '@/lib/pawehe/session/useDashboardHover';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import { ContinuousColorLegend } from '@/lib/playfair/legend/continuous/ContinuousColorLegend';
import { LegendFrame } from '@/lib/playfair/legend/shared/LegendFrame';
import { LegendTitle } from '@/lib/playfair/legend/shared/LegendTitle';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';
import { colorStopsToSvgStops } from '@/lib/playfair/scales/channels/color/colorStopsToSvgStops';
import { formatLegendDomainFromContext } from '@/lib/playfair/scales/channels/color/legendBoundLabels';
import type { MapChroma } from '@/lib/portolano/base/styles/bundledStyle';
import { useDeckHoverSlot } from '@/lib/portolano/deck/DeckLayers';
import { createFeatureIdResolver } from '@/lib/portolano/interaction/createFeatureIdResolver';
import { ChoroplethLayer } from '@/lib/portolano/layers/choropleth/ChoroplethLayer';
import { CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT } from '@/lib/portolano/layers/choropleth/choroplethOutlineStyles';
import type {
  ChoroplethBoundaries,
  ChoroplethFillPolicy,
} from '@/lib/portolano/layers/choropleth/choroplethTypes';
import type { ChoroplethPickHandler } from '@/lib/portolano/layers/choropleth/createChoroplethLayer';

const CONTINUOUS_LEGEND_STOPS = 10;

export type UseStageChoroplethArgs<T> = {
  /** Dashboard session scope. Hover is scoped, same as camera. */
  scope: RouteSessionScope;
  /** Deck slot id and exclusive-pick `layerId`. */
  layerId: string;
  boundaries: ChoroplethBoundaries | null;
  data: readonly T[];
  getFeatureId: (feature: Feature) => string;
  getDataId: (datum: T) => string;
  getValue: (datum: T) => number | null;
  getLabel: (datum: T) => string;
  /**
   * Sequential fill. Omit or pass `null` with `noDataLabel` for gray no-data
   * fill; omit both for geography outline (dark stroke on a light basemap).
   */
  scale?: ContinuousColorScale | null;
  /** Required when `scale` is set. Outline (no scale) may omit it. */
  formatValue?: NumberFormatter;
  /**
   * When set, the legend adds a leading no-data swatch with this label.
   * Missing values in the tooltip use the same label.
   */
  noDataLabel?: string;
  /**
   * Legend empty slot: pending vs settled empty when `scale` is null.
   * Default: `ready` when scale is set, otherwise `empty`.
   */
  scaleStatus?: ChoroplethScaleStatus;
  /** When false, the layer stays registered and paints nothing. Default `true`. */
  visible?: boolean;
  selectionFeatureId?: string | null;
  onSelectionFeatureIdChange?: (featureId: string | null) => void;
};

/** Legend scale slot — pending fetch vs ready bar vs settled empty vs load error. */
export type ChoroplethScaleStatus = 'pending' | 'ready' | 'empty' | 'error';

/** Shared choropleth session. Pass the same object to the layer, legend, and tooltip slots. */
export type StageChoroplethModel<T> = {
  layerId: string;
  boundaries: ChoroplethBoundaries | null;
  data: readonly T[];
  getFeatureId: (feature: Feature) => string;
  getDataId: (datum: T) => string;
  getValue: (datum: T) => number | null;
  getLabel: (datum: T) => string;
  fillPolicy: ChoroplethFillPolicy;
  /**
   * Deck layer paintability (`boundaries != null` and the hook `visible`
   * arg). Card chrome must not gate the legend on this — mount
   * `StageChoroplethLegend` when the overlay is selected so ExpandableCard
   * `detail` does not collapse while geography is in flight.
   */
  visible: boolean;
  highlightFeatureId: string | null;
  selectionFeatureId: string | null;
  onClick?: ChoroplethPickHandler;
  clearSelection: () => void;
  scale: ContinuousColorScale | null;
  formatValue?: NumberFormatter;
  noDataLabel?: string;
  scaleStatus: ChoroplethScaleStatus;
};

function datumForFeatureId<T>(
  model: StageChoroplethModel<T>,
  featureId: string | null,
): T | undefined {
  if (!featureId) {
    return undefined;
  }
  return model.data.find((item) => model.getDataId(item) === featureId);
}

/**
 * Choropleth session for a `PaweheStage`.
 *
 * Call beside `PaweheStage` under `PaweheProvider`. Pass the model into
 * `StageChoroplethLayer` (`mapChildren`), legend, hover title/module, and callout.
 *
 * Hover is the scoped dashboard snapshot. The overlay writes pointer +
 * picks; this hook only reads. A non-map writer sends a pick and
 * `pointer: null` (highlight without a floating tooltip). Another layer's
 * exclusive pick does not outline this layer.
 *
 * Paintable when `visible` and `boundaries` are set. Null scale with
 * `noDataLabel` is no-data fill; null scale without it is outline (dark
 * stroke on a light basemap). The caller builds the scale and number
 * format. Selection is controlled: omit `onSelectionFeatureIdChange` and
 * clicks do nothing.
 */
export function useStageChoropleth<T>({
  scope,
  layerId,
  boundaries,
  data,
  getFeatureId,
  getDataId,
  getValue,
  getLabel,
  scale,
  formatValue,
  noDataLabel,
  scaleStatus: scaleStatusProp,
  visible = true,
  selectionFeatureId = null,
  onSelectionFeatureIdChange,
}: UseStageChoroplethArgs<T>): StageChoroplethModel<T> {
  const { exclusivePick, clearHover } = useDashboardHover(scope);

  const ownsExclusivePick = exclusivePick?.layerId === layerId;
  const highlightFeatureId = ownsExclusivePick ? exclusivePick.featureId : null;

  const fillPolicy = useMemo(() => {
    if (scale) {
      return choroplethFillPolicy(scale);
    }
    return hasRenderableContent(noDataLabel)
      ? CHOROPLETH_NO_DATA_FILL_POLICY
      : CHOROPLETH_OUTLINE_FILL_POLICY;
  }, [noDataLabel, scale]);

  const scaleStatus: ChoroplethScaleStatus = scaleStatusProp ?? (scale ? 'ready' : 'empty');

  const onClick = useCallback<ChoroplethPickHandler>(
    (pick) => {
      if (!onSelectionFeatureIdChange) {
        return;
      }
      const featureId = pick?.featureId ?? null;
      onSelectionFeatureIdChange(
        featureId != null && featureId === selectionFeatureId ? null : featureId,
      );
    },
    [onSelectionFeatureIdChange, selectionFeatureId],
  );

  const clearSelection = useCallback(() => {
    onSelectionFeatureIdChange?.(null);
  }, [onSelectionFeatureIdChange]);

  const layerVisible = visible && boundaries != null;

  // Hidden layers do not emit a pointer leave. Clear only when this layer
  // owns the exclusive pick so a later raster or other-layer hover stays.
  useEffect(() => {
    if (layerVisible || exclusivePick?.layerId !== layerId) {
      return;
    }
    clearHover();
  }, [clearHover, exclusivePick, layerId, layerVisible]);

  return useMemo<StageChoroplethModel<T>>(
    () => ({
      layerId,
      boundaries,
      data,
      getFeatureId,
      getDataId,
      getValue,
      getLabel,
      fillPolicy,
      visible: layerVisible,
      highlightFeatureId,
      selectionFeatureId,
      onClick: onSelectionFeatureIdChange ? onClick : undefined,
      clearSelection,
      scale: scale ?? null,
      formatValue,
      noDataLabel,
      scaleStatus,
    }),
    [
      boundaries,
      clearSelection,
      data,
      fillPolicy,
      formatValue,
      getDataId,
      getFeatureId,
      getLabel,
      getValue,
      highlightFeatureId,
      layerId,
      layerVisible,
      noDataLabel,
      onClick,
      onSelectionFeatureIdChange,
      scale,
      scaleStatus,
      selectionFeatureId,
    ],
  );
}

export type StageChoroplethLayerProps<T> = {
  model: StageChoroplethModel<T>;
  /** Surface chroma of the active basemap — not the app UI theme. Pass the value from `mapChildren`. */
  mapChroma: MapChroma;
  /** Lower values render under higher values. */
  order?: number;
};

/** Polygon fill slot. Mount under `PaweheStage` `mapChildren` next to any other layer slots. */
export function StageChoroplethLayer<T>({ model, mapChroma, order }: StageChoroplethLayerProps<T>) {
  const { resolvedTheme } = useTheme();
  // Selection follows UI theme (chart `--foreground`); map chroma only for
  // outline-only resting borders where basemap tiles show through.
  const outlineOnLightMap =
    model.scale == null && !hasRenderableContent(model.noDataLabel) && mapChroma === 'light';
  const resolver = useMemo(
    () => createFeatureIdResolver(model.layerId, model.getFeatureId),
    [model.getFeatureId, model.layerId],
  );
  const participation = useMemo(
    () => (model.visible ? { exclusive: resolver } : null),
    [model.visible, resolver],
  );
  useDeckHoverSlot(model.layerId, participation);

  return (
    <ChoroplethLayer
      id={model.layerId}
      boundaries={model.boundaries}
      data={model.data}
      getFeatureId={model.getFeatureId}
      getDataId={model.getDataId}
      getValue={model.getValue}
      fillPolicy={model.fillPolicy}
      getLineColor={
        outlineOnLightMap ? CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT.getLineColor : undefined
      }
      hoverOutline={outlineOnLightMap ? CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT : undefined}
      visible={model.visible}
      pickable={model.visible}
      highlightFeatureId={model.highlightFeatureId}
      selectionFeatureId={model.selectionFeatureId}
      uiChroma={resolvedTheme}
      onClick={model.onClick}
      order={order}
    />
  );
}

/**
 * Continuous color bar for the sequential scale.
 * Mount in the layer card whenever this overlay is selected — do not gate on
 * `model.visible` (deck paintability). Pending / empty / load failure keep a
 * reserved encoding status row so `detail` height stays stable.
 */
export function StageChoroplethLegend<T>({
  model,
  title,
}: {
  model: StageChoroplethModel<T>;
  /** Optional encoding title. Omit for a bar-only legend. */
  title?: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState<number | null>(null);
  const hasTitle = hasRenderableContent(title);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const updateWidth = () => {
      setBarWidth(host.clientWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(host);
    return () => observer.disconnect();
  }, [model.scale]);

  if (!model.scale || !model.formatValue) {
    const kind =
      model.scaleStatus === 'pending'
        ? 'pending'
        : model.scaleStatus === 'error'
          ? 'error'
          : 'empty';

    return (
      <LegendFrame
        className="w-full"
        header={hasTitle ? <LegendTitle>{title}</LegendTitle> : undefined}
      >
        <LegendEncodingStatus kind={kind} emptyLabel={model.noDataLabel} />
      </LegendFrame>
    );
  }

  const { minLabel, maxLabel } = formatLegendDomainFromContext(
    model.scale.domain,
    {
      fixedEndpointScale: false,
      domainMin: model.scale.domain[0],
    },
    model.formatValue,
  );

  return (
    <LegendFrame
      className="w-full"
      header={hasTitle ? <LegendTitle>{title}</LegendTitle> : undefined}
    >
      {/* h-10 matches LegendStatusRow / ContinuousColorLegend (bar + labels). */}
      <div ref={hostRef} className="h-10 w-full">
        {barWidth != null ? (
          <ContinuousColorLegend
            barWidth={barWidth}
            stops={colorStopsToSvgStops(
              model.scale.sampleStops(CONTINUOUS_LEGEND_STOPS),
              model.scale.domain,
            )}
            minLabel={minLabel}
            maxLabel={maxLabel}
            leadingItems={
              model.noDataLabel ? [{ label: model.noDataLabel, color: CHOROPLETH_NO_DATA_CSS }] : []
            }
          />
        ) : null}
      </div>
    </LegendFrame>
  );
}

function choroplethHoverDatum<T>(model: StageChoroplethModel<T>): T | undefined {
  if (!model.highlightFeatureId || !model.visible) {
    return undefined;
  }
  return datumForFeatureId(model, model.highlightFeatureId);
}

/**
 * Primary title for `StageHoverTooltip` — the place name when this layer
 * owns the exclusive pick. Highlight without a pointer is still outline-only.
 * No row for that id — hide; do not show the raw id.
 */
export function choroplethHoverTitle<T>(model: StageChoroplethModel<T>): string | null {
  const datum = choroplethHoverDatum(model);
  return datum ? model.getLabel(datum) : null;
}

/** Prebuilt measure + figure row for hover and selection callout parity. */
export type ChoroplethMapReadout = {
  measureTitle?: string;
  value: string;
  valueSuffix?: string;
  glyphColor?: string;
};

/**
 * Readout module for `StageHoverTooltip`. Polygon glyph when a scale is set.
 * Outline / no formatted value → `null` (title-only card).
 *
 * Prefer `readoutForDatum` when the product owns unit / dual policy (National
 * map hover + callout share one builder). Without it, uses `model.formatValue`
 * and optional `title` (stories / simple fills).
 */
export function choroplethHoverModule<T>(
  model: StageChoroplethModel<T>,
  options?: {
    /** Shared map readout (measure, value, suffix, glyph). */
    readoutForDatum?: (datum: T) => ChoroplethMapReadout;
    /** Encoding title when `readoutForDatum` is omitted. */
    title?: string;
  },
): StageHoverModule | null {
  const datum = choroplethHoverDatum(model);
  if (!datum) {
    return null;
  }

  if (options?.readoutForDatum != null) {
    const readout = options.readoutForDatum(datum);
    return {
      key: model.layerId,
      title: readout.measureTitle,
      glyph: readout.glyphColor ? { kind: 'polygon', color: readout.glyphColor } : undefined,
      value: readout.value,
      valueSuffix:
        readout.valueSuffix != null && readout.valueSuffix !== '' ? readout.valueSuffix : undefined,
    };
  }

  const raw = model.getValue(datum);
  // Outline callers omit `noDataLabel` so a null value is title-only.
  const valueText =
    raw == null || !Number.isFinite(raw)
      ? (model.noDataLabel ?? null)
      : (model.formatValue?.(raw) ?? null);
  if (valueText == null) {
    return null;
  }

  const glyphColor =
    model.scale && raw != null && Number.isFinite(raw)
      ? model.scale.getColor(raw)
      : model.scale
        ? CHOROPLETH_NO_DATA_CSS
        : undefined;

  return {
    key: model.layerId,
    title: options?.title,
    glyph: glyphColor ? { kind: 'polygon', color: glyphColor } : undefined,
    value: valueText,
  };
}

export type StageSelectionCalloutProps<T> = {
  model: StageChoroplethModel<T>;
  title: (datum: T) => string;
  subtitle?: (datum: T) => string | undefined;
  /**
   * Measure + figure body (same shape as map hover). Omit for header-only.
   * Uses `CursorTooltipReadout` so typography matches hover (medium value).
   */
  readout?: (datum: T) => ChoroplethMapReadout;
  /**
   * Close handler. Defaults to `model.clearSelection`.
   * Pass a dashboard `clearSelection` when map clicks are owned by
   * `PaweheStage` `featureSelection` (no layer `onClick`).
   */
  onClose?: () => void;
};

/**
 * Fixed card for the selected feature. Mount in `topRight`.
 *
 * Renders nothing until a feature is selected and that id is in `data`.
 * Close clears the selection. Place name is the header; `readout` is the
 * measure + glyph + value row (same content as map hover).
 */
export function StageSelectionCallout<T>({
  model,
  title,
  subtitle,
  readout,
  onClose,
}: StageSelectionCalloutProps<T>) {
  if (!model.selectionFeatureId) {
    return null;
  }

  const datum = datumForFeatureId(model, model.selectionFeatureId);
  if (!datum) {
    return null;
  }

  const body = readout?.(datum);

  return (
    <DetailCallout
      title={title(datum)}
      subtitle={subtitle?.(datum)}
      showClose
      onClose={onClose ?? model.clearSelection}
    >
      {body != null ? (
        <CursorTooltipReadout
          title={body.measureTitle}
          swatch={
            body.glyphColor
              ? {
                  color: body.glyphColor,
                  geometry: stageHoverGlyphGeometry('polygon'),
                }
              : undefined
          }
          value={body.value}
          valueSuffix={body.valueSuffix}
        />
      ) : null}
    </DetailCallout>
  );
}
