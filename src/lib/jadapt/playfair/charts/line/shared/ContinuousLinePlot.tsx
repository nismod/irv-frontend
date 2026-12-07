import { useMemo, useState, type ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import {
  CONTINUOUS_X_AXIS_LABEL_OFFSET,
  CONTINUOUS_Y_AXIS_LABEL_OFFSET,
} from '@/lib/playfair/charts/line/shared/continuousAxisLayout';
import { createContinuousAxisTickFormatter } from '@/lib/playfair/charts/line/shared/continuousAxisTickFormat';
import {
  createContinuousScale,
  type ContinuousScale,
  type ContinuousScaleKind,
} from '@/lib/playfair/charts/line/shared/createContinuousScale';
import {
  resolveContinuousSeriesStroke,
  type NormalizedContinuousSeries,
} from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import { useContinuousLineHover } from '@/lib/playfair/charts/line/shared/useContinuousLineHover';
import { StyledAxisBottom } from '@/lib/playfair/charts/shared/axis/StyledAxisBottom';
import { StyledAxisLeft } from '@/lib/playfair/charts/shared/axis/StyledAxisLeft';
import { svgTickInteractionProps } from '@/lib/playfair/charts/shared/axis/svgTickInteractionProps';
import type { PlayfairChartTooltipProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type {
  ChartItemId,
  ContinuousLineSelection,
  ContinuousSeriesHoverPayload,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import {
  curveMonotoneX,
  Group,
  LinePath,
  type TickRendererProps,
} from '@/lib/playfair/charts/shared/visxComposedExports';
import {
  chartAxisBottomTickLabelProps,
  chartAxisTickLabelProps,
  chartGuideLineStyle,
  emphasizeAxisTickLabel,
} from '@/lib/playfair/charts/theme/chartStyleRecipes';
import { ChartPlotTooltip } from '@/lib/playfair/charts/tooltip/ChartPlotTooltip';

const HOVER_CIRCLE_RADIUS = 4.5;
const POINT_MARKER_RADIUS = 3.5;

/**
 * Visx tick renderer props plus the numeric tick stashed via `tickLabelProps`.
 * Omit SVG `onSelect` so our chart selection callback does not collide with
 * `ReactEventHandler` on `<text>`.
 */
type SelectableBottomTickProps = Omit<TickRendererProps, 'onSelect'> & {
  tickValue?: number;
};

const AXIS_TICK_MATCH_EPSILON = 1e-9;

function axisTickValuesMatch(
  left: number | null | undefined,
  right: number | null | undefined,
): boolean {
  return (
    left != null &&
    right != null &&
    Number.isFinite(left) &&
    Number.isFinite(right) &&
    Math.abs(left - right) < AXIS_TICK_MATCH_EPSILON
  );
}

/**
 * Bottom-axis tick label that uses visx's computed (x, y) so spacing matches
 * the non-interactive axis (tickLength + label font size).
 * Owns selection + hover paint when `onSelect` is set (tick pointer and plot
 * hover); underline stays selection-only. Tick clicks pass `x` only (no
 * `seriesId`).
 */
function SelectableBottomTickLabel({
  x,
  y,
  formattedValue,
  tickValue,
  onSelect,
  selectedX,
  plotHoveredX,
  fontSize,
  fontFamily,
  dy,
  textAnchor = 'middle',
}: SelectableBottomTickProps & {
  onSelect: (selection: ContinuousLineSelection) => void;
  selectedX?: number;
  plotHoveredX?: number | null;
}) {
  const [pointerInside, setPointerInside] = useState(false);
  const label = formattedValue ?? '';
  const tickHovered = pointerInside || axisTickValuesMatch(plotHoveredX, tickValue);
  const paint = emphasizeAxisTickLabel(chartAxisBottomTickLabelProps(), tickValue, {
    selectedX,
    hoveredX: tickHovered && tickValue != null ? tickValue : undefined,
  });

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onPointerEnter={() => setPointerInside(true)}
      onPointerLeave={() => setPointerInside(false)}
      {...svgTickInteractionProps({
        label,
        onClick:
          tickValue != null && Number.isFinite(tickValue)
            ? () => onSelect({ x: tickValue })
            : undefined,
      })}
    >
      <text
        dy={dy}
        textAnchor={textAnchor}
        fontSize={fontSize ?? paint.fontSize}
        fill={paint.fill}
        opacity={paint.opacity}
        fontFamily={fontFamily ?? paint.fontFamily}
        fontWeight={paint.fontWeight}
        style={paint.style}
      >
        {label}
      </text>
    </g>
  );
}

export type ContinuousLinePlotProps = PlayfairChartTooltipProps<ContinuousSeriesHoverPayload> & {
  height: number;
  innerWidth: number;
  innerHeight: number;
  margin: ChartMargin;
  normalizedSeries: NormalizedContinuousSeries[];
  xDomain: [number, number];
  yDomain: [number, number];
  xScaleKind?: ContinuousScaleKind;
  yScaleKind?: ContinuousScaleKind;
  xAxisLabel?: string;
  yAxisLabel?: string;
  formatXTick: (value: number) => string;
  /**
   * Y tick labels. When omitted, labels follow the scale tick step (and
   * branded compact at `|v| ≥ 1000`). Pass only for fixed recipes (e.g. Lorenz).
   */
  formatYTick?: (value: number) => string;
  /**
   * Exact tick positions. Prefer this for sparse / known domains (e.g. flood
   * return periods). When set, `numTicks` is ignored for that axis.
   * Visx/d3: `numTicks` is only a hint to `scale.ticks()` — not exact.
   */
  xTickValues?: number[];
  /**
   * Selected x (e.g. return-period year). Paint only: tick underline + weight
   * and its vertical guide. Hover / `onSelect` do not set it.
   */
  emphasizedX?: number;
  /**
   * Selected series for the persistent point marker at `emphasizedX`.
   * Omit for guide-only emphasis (typical single-series RP charts).
   * Peer dual curves pass the session facility id.
   */
  emphasizedSeriesId?: ChartItemId | null;
  /**
   * When set, x-tick labels select `{ x }` only; nearest-point plot clicks
   * select `{ x, seriesId }`. Enables provisional tick hover paint. Omit
   * for read-only ticks and hover-only plot.
   */
  onSelect?: (selection: ContinuousLineSelection) => void;
  yTickValues?: number[];
  /** Approximate tick count when `*TickValues` is omitted. */
  xNumTicks?: number;
  yNumTicks?: number;
  /**
   * Vertical guides at these x values (e.g. return-period ticks).
   * Catalog guides are muted; the `emphasizedX` guide matches the
   * selected tick (`currentColor`). Hover replaces a muted guide with
   * the same emphasized crosshair ink; the selected guide is left
   * unchanged.
   */
  xGuideValues?: number[];
  /**
   * Emphasized vertical + horizontal guides through the hovered sample
   * (`currentColor`, same ink as the hovered x-tick). Pair with
   * `xGuideValues` for RP charts.
   */
  showHoverCrosshair?: boolean;
  /**
   * Centered message over the plot (fixed height). Use when axes stay mounted
   * but there are no series points — avoids layout jump vs swapping panels.
   */
  emptyOverlay?: string;
  /** Draw markers on each sample — useful for sparse return-period series. */
  showPointMarkers?: boolean;
  /**
   * Optional guides (equality diagonal, thresholds) drawn under series paths.
   * Receives plot-pixel scales so callers can place geometry accurately.
   */
  renderGuides?: (scales: { xScale: ContinuousScale; yScale: ContinuousScale }) => ReactNode;
  /** Default tooltip when `TooltipContent` is omitted. */
  renderDefaultTooltip?: (datum: ContinuousSeriesHoverPayload) => ReactNode;
  /** Observe-only hover callback — does not gate the tooltip. */
  onHoverChange?: (datum: ContinuousSeriesHoverPayload | null) => void;
};

/**
 * SVG continuous-line plot — axes, optional guides, series paths, voronoi hover,
 * and chart-owned tooltip. Used by Lorenz and return-period recipes.
 * Optional `onSelect` makes x-tick labels and the plot hit layer selectable.
 */
export function ContinuousLinePlot({
  height,
  innerWidth,
  innerHeight,
  margin,
  normalizedSeries,
  xDomain,
  yDomain,
  xScaleKind = 'linear',
  yScaleKind = 'linear',
  xAxisLabel,
  yAxisLabel,
  formatXTick,
  formatYTick,
  xTickValues,
  emphasizedX,
  emphasizedSeriesId = null,
  onSelect,
  yTickValues,
  xNumTicks = 5,
  yNumTicks = 5,
  xGuideValues,
  showHoverCrosshair = false,
  emptyOverlay,
  showPointMarkers = false,
  renderGuides,
  renderDefaultTooltip,
  TooltipContent,
  onHoverChange,
}: ContinuousLinePlotProps) {
  const axisTitleStyle = chartAxisTickLabelProps();
  // Catalog guides stay muted. Selected + hover guides share tick-emphasis
  // ink (`currentColor`, full opacity) so snap chrome matches axis labels.
  const mutedGuide = chartGuideLineStyle({ muted: true });
  const emphasizedGuide = chartGuideLineStyle({
    muted: true,
    stroke: 'currentColor',
  });

  const xScale = useMemo(
    () => createContinuousScale(xScaleKind, xDomain, [0, innerWidth]),
    [innerWidth, xDomain, xScaleKind],
  );
  const yScale = useMemo(
    () => createContinuousScale(yScaleKind, yDomain, [innerHeight, 0]),
    [innerHeight, yDomain, yScaleKind],
  );

  const resolvedFormatYTick = useMemo(() => {
    if (formatYTick) {
      return formatYTick;
    }
    const ticks = yTickValues ?? yScale.ticks(yNumTicks);
    return createContinuousAxisTickFormatter(ticks);
  }, [formatYTick, yNumTicks, yScale, yTickValues]);

  const { createFrameHandlers, hoveredDatum, tooltipAnchor, clearHover, renderTooltipContent } =
    useContinuousLineHover({
      onHoverChange,
      onSelect,
      TooltipContent,
      renderDefaultTooltip,
    });

  const { overlayProps } = useMemo(
    () =>
      createFrameHandlers({
        innerWidth,
        innerHeight,
        margin,
        normalizedSeries,
        xDomain,
        yDomain,
        xScaleKind,
        yScaleKind,
      }),
    [
      createFrameHandlers,
      innerHeight,
      innerWidth,
      margin,
      normalizedSeries,
      xDomain,
      xScaleKind,
      yDomain,
      yScaleKind,
    ],
  );

  const selectedPoint = useMemo(() => {
    if (emphasizedX == null || emphasizedSeriesId == null) {
      return null;
    }
    const entry = normalizedSeries.find((series) => series.id === emphasizedSeriesId);
    if (entry == null) {
      return null;
    }
    const point = entry.points.find((sample) => axisTickValuesMatch(sample.x, emphasizedX));
    if (point == null) {
      return null;
    }
    return {
      cx: xScale(point.x) ?? 0,
      cy: yScale(point.y) ?? 0,
      stroke: resolveContinuousSeriesStroke(entry),
    };
  }, [emphasizedSeriesId, emphasizedX, normalizedSeries, xScale, yScale]);

  const hoverCircle = hoveredDatum
    ? {
        cx: xScale(hoveredDatum.x) ?? 0,
        cy: yScale(hoveredDatum.y) ?? 0,
        stroke: hoveredDatum.stroke,
      }
    : null;

  const hoverMatchesSelected =
    hoverCircle != null &&
    selectedPoint != null &&
    hoveredDatum != null &&
    hoveredDatum.seriesId === emphasizedSeriesId &&
    axisTickValuesMatch(hoveredDatum.x, emphasizedX);

  const tooltipBody = hoveredDatum ? renderTooltipContent(hoveredDatum) : null;

  const hoveredX = hoveredDatum?.x;
  const xTickLabelBase = chartAxisBottomTickLabelProps();
  // Interactive ticks stash `tickValue` and paint inside `SelectableBottomTickLabel`.
  // Read-only ticks apply selection chrome here (no hover paint).
  const xTickLabelProps = (value: unknown) =>
    onSelect
      ? { ...xTickLabelBase, tickValue: Number(value) }
      : emphasizeAxisTickLabel(xTickLabelBase, value, {
          selectedX: emphasizedX,
        });

  return (
    <div className="relative">
      <svg width="100%" height={height} className="select-none" role="img">
        <Group left={margin.left} top={margin.top}>
          <StyledAxisLeft
            scale={yScale}
            tickFormat={resolvedFormatYTick}
            tickValues={yTickValues}
            numTicks={yTickValues ? undefined : yNumTicks}
          />
          <StyledAxisBottom
            top={innerHeight}
            scale={xScale}
            tickFormat={formatXTick}
            tickValues={xTickValues}
            numTicks={xTickValues ? undefined : xNumTicks}
            tickLabelProps={xTickLabelProps}
            tickComponent={
              onSelect
                ? (props: SelectableBottomTickProps) => (
                    <SelectableBottomTickLabel
                      {...props}
                      onSelect={onSelect}
                      selectedX={emphasizedX}
                      plotHoveredX={hoveredX}
                    />
                  )
                : undefined
            }
          />

          {xAxisLabel ? (
            <text
              x={innerWidth / 2}
              y={innerHeight + CONTINUOUS_X_AXIS_LABEL_OFFSET}
              textAnchor="middle"
              fontSize={axisTitleStyle.fontSize}
              fill={axisTitleStyle.fill}
              opacity={axisTitleStyle.opacity}
              fontFamily={axisTitleStyle.fontFamily}
              pointerEvents="none"
            >
              {xAxisLabel}
            </text>
          ) : null}

          {yAxisLabel ? (
            <text
              x={-CONTINUOUS_Y_AXIS_LABEL_OFFSET}
              y={innerHeight / 2}
              textAnchor="middle"
              fontSize={axisTitleStyle.fontSize}
              fill={axisTitleStyle.fill}
              opacity={axisTitleStyle.opacity}
              fontFamily={axisTitleStyle.fontFamily}
              transform={`rotate(-90, ${-CONTINUOUS_Y_AXIS_LABEL_OFFSET}, ${innerHeight / 2})`}
              pointerEvents="none"
            >
              {yAxisLabel}
            </text>
          ) : null}

          {renderGuides?.({ xScale, yScale })}

          {xGuideValues?.map((xValue) => {
            const isSelected = axisTickValuesMatch(xValue, emphasizedX);
            // Hover replaces muted catalog guides with the crosshair; the
            // selected guide stays put so hovering it does not change paint.
            if (!isSelected && axisTickValuesMatch(xValue, hoveredX)) {
              return null;
            }
            const x = xScale(xValue);
            if (x == null || !Number.isFinite(x)) {
              return null;
            }
            const guide = isSelected ? emphasizedGuide : mutedGuide;
            return (
              <line
                key={`x-guide-${xValue}`}
                data-chart-x-guide={isSelected ? 'selected' : 'muted'}
                x1={x}
                x2={x}
                y1={0}
                y2={innerHeight}
                stroke={guide.stroke}
                strokeOpacity={guide.strokeOpacity}
                strokeWidth={guide.strokeWidth}
                strokeDasharray={guide.strokeDasharray}
                pointerEvents="none"
              />
            );
          })}

          {showHoverCrosshair && hoverCircle ? (
            <g pointerEvents="none">
              {!axisTickValuesMatch(hoveredX, emphasizedX) ? (
                <line
                  x1={hoverCircle.cx}
                  x2={hoverCircle.cx}
                  y1={0}
                  y2={innerHeight}
                  stroke={emphasizedGuide.stroke}
                  strokeOpacity={emphasizedGuide.strokeOpacity}
                  strokeWidth={emphasizedGuide.strokeWidth}
                  strokeDasharray={emphasizedGuide.strokeDasharray}
                />
              ) : null}
              <line
                x1={0}
                x2={innerWidth}
                y1={hoverCircle.cy}
                y2={hoverCircle.cy}
                stroke={emphasizedGuide.stroke}
                strokeOpacity={emphasizedGuide.strokeOpacity}
                strokeWidth={emphasizedGuide.strokeWidth}
                strokeDasharray={emphasizedGuide.strokeDasharray}
              />
            </g>
          ) : null}

          {normalizedSeries.map((entry) => {
            const stroke = resolveContinuousSeriesStroke(entry);
            return (
              <g key={entry.id}>
                <LinePath
                  data={entry.points}
                  x={(point) => xScale(point.x) ?? 0}
                  y={(point) => yScale(point.y) ?? 0}
                  curve={curveMonotoneX}
                  stroke={stroke}
                  strokeWidth={2}
                  strokeDasharray={entry.strokeDasharray}
                  pointerEvents="none"
                />
                {showPointMarkers
                  ? entry.points.map((point) => (
                      <circle
                        key={`${entry.id}-${point.x}-${point.y}`}
                        cx={xScale(point.x) ?? 0}
                        cy={yScale(point.y) ?? 0}
                        r={POINT_MARKER_RADIUS}
                        fill="var(--background)"
                        stroke={stroke}
                        strokeWidth={2}
                        pointerEvents="none"
                      />
                    ))
                  : null}
              </g>
            );
          })}

          <rect width={innerWidth} height={innerHeight} fill="transparent" {...overlayProps} />

          {selectedPoint && !hoverMatchesSelected ? (
            <circle
              cx={selectedPoint.cx}
              cy={selectedPoint.cy}
              r={HOVER_CIRCLE_RADIUS}
              fill="var(--background)"
              stroke={selectedPoint.stroke}
              strokeWidth={2}
              pointerEvents="none"
            />
          ) : null}

          {hoverCircle ? (
            <circle
              cx={hoverCircle.cx}
              cy={hoverCircle.cy}
              r={HOVER_CIRCLE_RADIUS}
              fill="var(--background)"
              stroke={hoverCircle.stroke}
              strokeWidth={2}
              pointerEvents="none"
            />
          ) : null}
        </Group>
      </svg>

      {emptyOverlay ? (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-(--play-padding-comfortable)"
          style={{
            paddingLeft: margin.left,
            paddingRight: margin.right,
            paddingTop: margin.top,
            paddingBottom: margin.bottom,
          }}
        >
          <TypeText as="p" step="meta" emphasis="muted" className="text-center">
            {emptyOverlay}
          </TypeText>
        </div>
      ) : null}

      {hoveredDatum && tooltipAnchor && tooltipBody ? (
        <ChartPlotTooltip position={tooltipAnchor} onDismiss={clearHover}>
          {tooltipBody}
        </ChartPlotTooltip>
      ) : null}
    </div>
  );
}
