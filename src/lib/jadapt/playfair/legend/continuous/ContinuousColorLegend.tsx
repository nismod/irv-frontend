import { useId } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import type { SvgGradientStop } from '@/lib/playfair/scales/channels/color/colorStopsToSvgStops';

import {
  resolveContinuousLegendLayout,
  type ContinuousLegendAdornmentItem,
} from '../shared/continuousLegendLayout';
import { LEGEND_NUMERIC_LABEL_STYLE, LEGEND_VALUE_LABEL_CLASS } from '../shared/legendLabelStyles';

type ContinuousColorLegendProps = {
  stops: readonly SvgGradientStop[];
  minLabel: string;
  maxLabel: string;
  centerLabel?: string;
  className?: string;
  /** Default SVG width when barWidth is not set. */
  width?: number;
  height?: number;
  /** Measured full-bleed width from a host container. */
  barWidth?: number;
  leadingItems?: readonly ContinuousLegendAdornmentItem[];
  trailingItems?: readonly ContinuousLegendAdornmentItem[];
  opacity?: number;
};

function BorderedSwatchRect({
  x,
  width,
  height,
  fill,
  fillOpacity,
}: {
  x: number;
  width: number;
  height: number;
  fill: string;
  fillOpacity?: number;
}) {
  return (
    <>
      <rect x={x} y={0} width={width} height={height} fill={fill} fillOpacity={fillOpacity} />
      <rect
        x={x}
        y={0}
        width={width}
        height={height}
        fill="none"
        stroke="var(--play-legend-swatch-border)"
        strokeWidth={1}
      />
    </>
  );
}

function AdornmentSwatchGroup({
  item,
  x,
  height,
  itemSize,
}: {
  item: ContinuousLegendAdornmentItem;
  x: number;
  height: number;
  itemSize: number;
}) {
  const swatchFill = item.color ?? 'currentColor';
  const swatchOpacity = item.color != null ? 1 : 0.15;

  return (
    <g>
      <BorderedSwatchRect
        x={x}
        width={itemSize}
        height={height}
        fill={swatchFill}
        fillOpacity={swatchOpacity}
      />
      <text
        x={x + itemSize / 2}
        y={height + 15}
        textAnchor="middle"
        className={LEGEND_VALUE_LABEL_CLASS}
        style={LEGEND_NUMERIC_LABEL_STYLE}
        fill="currentColor"
      >
        {item.label}
      </text>
    </g>
  );
}

/**
 * Map / stage continuous color ramp (choropleth, raster, and similar paint).
 * Lives under `playfair/legend`. Figure-panel keys belong in
 * `playfair/legend/panel` (`ChartLegend`).
 */
export function ContinuousColorLegend({
  stops,
  minLabel,
  maxLabel,
  centerLabel,
  className,
  width = 196,
  height = 20,
  barWidth,
  leadingItems = [],
  trailingItems = [],
  opacity = 1,
}: ContinuousColorLegendProps) {
  const gradientId = useId();
  const inMeasuredHost = barWidth != null;
  const layout = resolveContinuousLegendLayout({
    height,
    leadingItems,
    trailingItems,
    width,
    barWidth,
  });

  return (
    <div className={cn('text-foreground', inMeasuredHost ? 'w-full' : undefined, className)}>
      <svg
        width={inMeasuredHost ? '100%' : layout.svgWidth}
        height={height + 20}
        className="block text-foreground"
        viewBox={inMeasuredHost ? `0 0 ${layout.svgWidth} ${height + 20}` : undefined}
        preserveAspectRatio={inMeasuredHost ? 'none' : undefined}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            {stops.map((stop) => (
              <stop
                key={`${stop.offset}-${stop.color}`}
                offset={stop.offset}
                stopColor={stop.color}
              />
            ))}
          </linearGradient>
        </defs>

        {leadingItems.map((item, index) => (
          <AdornmentSwatchGroup
            key={`leading-${item.label}-${index}`}
            item={item}
            x={layout.marginLeft + index * (layout.itemSize + layout.itemGap)}
            height={height}
            itemSize={layout.itemSize}
          />
        ))}

        <BorderedSwatchRect
          x={layout.colorBarX}
          width={layout.barWidth}
          height={height}
          fill={`url(#${gradientId})`}
          fillOpacity={opacity}
        />

        {trailingItems.map((item, index) => (
          <AdornmentSwatchGroup
            key={`trailing-${item.label}-${index}`}
            item={item}
            x={
              layout.colorBarX +
              layout.barWidth +
              layout.itemGap +
              index * (layout.itemSize + layout.itemGap)
            }
            height={height}
            itemSize={layout.itemSize}
          />
        ))}

        <text
          x={layout.colorBarX}
          y={height + 15}
          textAnchor="start"
          className={LEGEND_VALUE_LABEL_CLASS}
          style={LEGEND_NUMERIC_LABEL_STYLE}
          fill="currentColor"
        >
          {minLabel}
        </text>

        <text
          x={layout.colorBarX + layout.barWidth}
          y={height + 15}
          textAnchor="end"
          className={LEGEND_VALUE_LABEL_CLASS}
          style={LEGEND_NUMERIC_LABEL_STYLE}
          fill="currentColor"
        >
          {maxLabel}
        </text>

        {centerLabel ? (
          <>
            <line
              x1={layout.colorBarX + layout.barWidth / 2}
              x2={layout.colorBarX + layout.barWidth / 2}
              y1={0}
              y2={height}
              stroke="currentColor"
              strokeWidth={1}
              opacity={0.65}
            />
            <text
              x={layout.colorBarX + layout.barWidth / 2}
              y={height + 15}
              textAnchor="middle"
              className={LEGEND_VALUE_LABEL_CLASS}
              style={LEGEND_NUMERIC_LABEL_STYLE}
              fill="currentColor"
            >
              {centerLabel}
            </text>
          </>
        ) : null}
      </svg>
    </div>
  );
}
