import {
  BAND_CHART_SLANTED_CATEGORY_LABEL_ANCHOR_DX,
  BAND_CHART_SLANTED_CATEGORY_LABEL_ANGLE,
  BAND_CHART_SLANTED_CATEGORY_LABEL_TOP_GAP,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { BandChartCategoryLabelLayout } from '@/lib/playfair/charts/band/shared/prepareBandChartRows';
import { svgTickInteractionProps } from '@/lib/playfair/charts/shared/axis/svgTickInteractionProps';
import type { ScaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';
import {
  categoryTickLabelChrome,
  chartAxisLineProps,
  chartBandCategoryTickLabelProps,
} from '@/lib/playfair/charts/theme/chartStyleRecipes';
import { CHART_AXIS_TICK_LENGTH } from '@/lib/playfair/charts/theme/chartThemeTokens';

const bandCategoryAxisLineStyle = chartAxisLineProps();
const bandCategoryAxisTickLabelStyle = chartBandCategoryTickLabelProps();

type BandCategoryAxisProps = {
  orientation: ResolvedBandChartOrientation;
  scale: ScaleBand<string>;
  margin: { top: number; right: number; bottom: number; left: number };
  innerHeight: number;
  getSubLabel?: (tick: string) => string | undefined;
  formatTickLabel?: (tick: string) => string;
  /**
   * Pre-wrapped horizontal tick lines from `prepareBandChartRows`.
   * When length > 1 and there is no sublabel, left ticks paint `<tspan>`s.
   */
  getTickLabelLines?: (tick: string) => readonly string[] | undefined;
  /** Keyboard focus — mouse hover uses the full-row hit layer in BandChartPlot. */
  onLabelFocus?: (tick: string | null) => void;
  onLabelClick?: (tick: string) => void;
  hoveredTick?: string | null;
  selectedTick?: string | null;
  isTickUnderlined?: (tick: string) => boolean;
  categoryLabelLayout?: BandChartCategoryLabelLayout;
  getTickLabelStyle?: (tick: string) =>
    | {
        opacity?: number;
        fontWeight?: number | string;
        textDecoration?: string;
        textUnderlineOffset?: string;
      }
    | undefined;
};

const TICK_LENGTH = CHART_AXIS_TICK_LENGTH;
const LABEL_OFFSET = 9;

/** Band category ticks — click selects; focus drives highlight + tooltip. */
function categoryTickInteractionProps({
  tick,
  label,
  onLabelFocus,
  onLabelClick,
}: {
  tick: string;
  label: string;
  onLabelFocus?: BandCategoryAxisProps['onLabelFocus'];
  onLabelClick?: BandCategoryAxisProps['onLabelClick'];
}) {
  return svgTickInteractionProps({
    label,
    onClick: onLabelClick ? () => onLabelClick(tick) : undefined,
    onFocus: onLabelFocus ? () => onLabelFocus(tick) : undefined,
    onBlur: onLabelFocus ? () => onLabelFocus(null) : undefined,
  });
}

function categoryTickChrome({
  tick,
  hoveredTick,
  selectedTick,
  isTickUnderlined,
  getTickLabelStyle,
}: {
  tick: string;
  hoveredTick?: string | null;
  selectedTick?: string | null;
  isTickUnderlined?: (tick: string) => boolean;
  getTickLabelStyle?: BandCategoryAxisProps['getTickLabelStyle'];
}) {
  const tickLabelStyle = getTickLabelStyle?.(tick);

  return {
    tickLabelStyle,
    ...categoryTickLabelChrome({
      hovered: tick === hoveredTick,
      selected: tick === selectedTick,
      dataFontWeight: tickLabelStyle?.fontWeight,
      dataUnderlined: isTickUnderlined?.(tick) === true,
      dataTextDecoration: tickLabelStyle?.textDecoration,
      dataTextUnderlineOffset: tickLabelStyle?.textUnderlineOffset,
    }),
  };
}

function BandCategoryAxisLeft({
  scale,
  left,
  getSubLabel,
  formatTickLabel,
  getTickLabelLines,
  onLabelFocus,
  onLabelClick,
  hoveredTick,
  selectedTick,
  isTickUnderlined,
  getTickLabelStyle,
}: {
  scale: ScaleBand<string>;
  left: number;
  getSubLabel?: (tick: string) => string | undefined;
  formatTickLabel?: (tick: string) => string;
  getTickLabelLines?: BandCategoryAxisProps['getTickLabelLines'];
  onLabelFocus?: (tick: string | null) => void;
  onLabelClick?: (tick: string) => void;
  hoveredTick?: string | null;
  selectedTick?: string | null;
  isTickUnderlined?: (tick: string) => boolean;
  getTickLabelStyle?: BandCategoryAxisProps['getTickLabelStyle'];
}) {
  const range = scale.range();
  const [rangeMin, rangeMax] = [Math.min(...range), Math.max(...range)];
  const ticks = scale.domain();
  const labelFill = bandCategoryAxisTickLabelStyle.fill;
  const defaultLabelOpacity = bandCategoryAxisTickLabelStyle.opacity;
  const defaultLabelFontSize = bandCategoryAxisTickLabelStyle.fontSize;
  const labelFontSizePx = Number(defaultLabelFontSize) || 12;
  const multiLinePitch = labelFontSizePx + 2;
  const labelX = -TICK_LENGTH - LABEL_OFFSET;

  return (
    <g transform={`translate(${left}, 0)`} fontFamily={bandCategoryAxisTickLabelStyle.fontFamily}>
      <line
        x1={0}
        x2={0}
        y1={rangeMin}
        y2={rangeMax}
        stroke={bandCategoryAxisLineStyle.stroke}
        strokeOpacity={bandCategoryAxisLineStyle.strokeOpacity}
        strokeWidth={bandCategoryAxisLineStyle.strokeWidth}
      />

      {ticks.map((tick, index) => {
        const y = (scale(tick) ?? 0) + scale.bandwidth() / 2;
        const tickValue = formatTickLabel?.(tick) ?? tick;
        const subLabel = getSubLabel?.(tick);
        const labelLines = getTickLabelLines?.(tick);
        const useMultiLine = subLabel == null && labelLines != null && labelLines.length > 1;
        const isHovered = tick === hoveredTick;
        const isSelected = tick === selectedTick;
        const { tickLabelStyle, fontWeight, underlineStyle } = categoryTickChrome({
          tick,
          hoveredTick,
          selectedTick,
          isTickUnderlined,
          getTickLabelStyle,
        });
        const labelOpacity =
          isHovered || isSelected ? undefined : (tickLabelStyle?.opacity ?? defaultLabelOpacity);

        return (
          <g
            key={`${tickValue}-${index}`}
            transform={`translate(0, ${y})`}
            {...categoryTickInteractionProps({
              tick,
              label: tickValue,
              onLabelFocus,
              onLabelClick,
            })}
          >
            <line
              x1={0}
              x2={-TICK_LENGTH}
              stroke={bandCategoryAxisLineStyle.stroke}
              strokeOpacity={bandCategoryAxisLineStyle.strokeOpacity}
              strokeWidth={bandCategoryAxisLineStyle.strokeWidth}
            />
            {subLabel ? (
              <>
                <text
                  x={labelX}
                  y={-5}
                  textAnchor="end"
                  fontSize={defaultLabelFontSize}
                  fill={labelFill}
                  opacity={labelOpacity}
                  fontWeight={fontWeight}
                  style={underlineStyle}
                >
                  {tickValue}
                </text>
                <text
                  x={labelX}
                  y={10}
                  textAnchor="end"
                  fontSize={10}
                  fill={labelFill}
                  opacity={labelOpacity ?? defaultLabelOpacity}
                  fontWeight={fontWeight}
                >
                  {subLabel}
                </text>
              </>
            ) : useMultiLine ? (
              <text
                x={labelX}
                textAnchor="end"
                fontSize={defaultLabelFontSize}
                fill={labelFill}
                opacity={labelOpacity}
                fontWeight={fontWeight}
                style={underlineStyle}
              >
                {labelLines.map((line, lineIndex) => (
                  <tspan
                    key={`${line}-${lineIndex}`}
                    x={labelX}
                    dy={
                      lineIndex === 0
                        ? -((labelLines.length - 1) * multiLinePitch) / 2
                        : multiLinePitch
                    }
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            ) : (
              <text
                x={labelX}
                textAnchor="end"
                alignmentBaseline="middle"
                fontSize={defaultLabelFontSize}
                fill={labelFill}
                opacity={labelOpacity}
                fontWeight={fontWeight}
                style={underlineStyle}
              >
                {tickValue}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

function BandCategoryAxisBottom({
  scale,
  getSubLabel,
  formatTickLabel,
  onLabelFocus,
  onLabelClick,
  hoveredTick,
  selectedTick,
  isTickUnderlined,
  categoryLabelLayout = 'end',
  getTickLabelStyle,
}: {
  scale: ScaleBand<string>;
  getSubLabel?: (tick: string) => string | undefined;
  formatTickLabel?: (tick: string) => string;
  onLabelFocus?: (tick: string | null) => void;
  onLabelClick?: (tick: string) => void;
  hoveredTick?: string | null;
  selectedTick?: string | null;
  isTickUnderlined?: (tick: string) => boolean;
  categoryLabelLayout?: BandChartCategoryLabelLayout;
  getTickLabelStyle?: BandCategoryAxisProps['getTickLabelStyle'];
}) {
  const range = scale.range();
  const [rangeMin, rangeMax] = [Math.min(...range), Math.max(...range)];
  const ticks = scale.domain();
  const labelFill = bandCategoryAxisTickLabelStyle.fill;
  const defaultLabelOpacity = bandCategoryAxisTickLabelStyle.opacity;
  const defaultLabelFontSize = bandCategoryAxisTickLabelStyle.fontSize;
  const slantedLabelY = TICK_LENGTH + BAND_CHART_SLANTED_CATEGORY_LABEL_TOP_GAP;
  const slantedLabelX = BAND_CHART_SLANTED_CATEGORY_LABEL_ANCHOR_DX;

  return (
    <g fontFamily={bandCategoryAxisTickLabelStyle.fontFamily}>
      <line
        x1={rangeMin}
        x2={rangeMax}
        y1={0}
        y2={0}
        stroke={bandCategoryAxisLineStyle.stroke}
        strokeOpacity={bandCategoryAxisLineStyle.strokeOpacity}
        strokeWidth={bandCategoryAxisLineStyle.strokeWidth}
      />

      {ticks.map((tick, index) => {
        const x = (scale(tick) ?? 0) + scale.bandwidth() / 2;
        const tickValue = formatTickLabel?.(tick) ?? tick;
        const subLabel = getSubLabel?.(tick);
        const isHovered = tick === hoveredTick;
        const isSelected = tick === selectedTick;
        const { tickLabelStyle, fontWeight, underlineStyle } = categoryTickChrome({
          tick,
          hoveredTick,
          selectedTick,
          isTickUnderlined,
          getTickLabelStyle,
        });
        const labelOpacity =
          isHovered || isSelected ? undefined : (tickLabelStyle?.opacity ?? defaultLabelOpacity);

        return (
          <g
            key={`${tickValue}-${index}`}
            transform={`translate(${x}, 0)`}
            {...categoryTickInteractionProps({
              tick,
              label: tickValue,
              onLabelFocus,
              onLabelClick,
            })}
          >
            <line
              y1={0}
              y2={TICK_LENGTH}
              stroke={bandCategoryAxisLineStyle.stroke}
              strokeOpacity={bandCategoryAxisLineStyle.strokeOpacity}
              strokeWidth={bandCategoryAxisLineStyle.strokeWidth}
            />
            {categoryLabelLayout === 'slanted' ? (
              <text
                x={slantedLabelX}
                y={slantedLabelY}
                textAnchor="end"
                fontSize={Number(defaultLabelFontSize) - 1}
                fill={labelFill}
                opacity={labelOpacity}
                fontWeight={fontWeight}
                transform={`rotate(${BAND_CHART_SLANTED_CATEGORY_LABEL_ANGLE}, ${slantedLabelX}, ${slantedLabelY})`}
                style={underlineStyle}
              >
                {tickValue}
              </text>
            ) : subLabel ? (
              <>
                <text
                  y={TICK_LENGTH + LABEL_OFFSET - 5}
                  textAnchor="middle"
                  fontSize={defaultLabelFontSize}
                  fill={labelFill}
                  fontWeight={fontWeight}
                  style={underlineStyle}
                >
                  {tickValue}
                </text>
                <text
                  y={TICK_LENGTH + LABEL_OFFSET + 10}
                  textAnchor="middle"
                  fontSize={10}
                  fill={labelFill}
                  opacity={defaultLabelOpacity}
                  fontWeight={fontWeight}
                >
                  {subLabel}
                </text>
              </>
            ) : (
              <text
                y={TICK_LENGTH + LABEL_OFFSET}
                textAnchor="middle"
                fontSize={defaultLabelFontSize}
                fill={labelFill}
                opacity={labelOpacity}
                fontWeight={fontWeight}
                style={underlineStyle}
              >
                {tickValue}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

export function BandCategoryAxis({
  orientation,
  scale,
  margin,
  innerHeight,
  getSubLabel,
  formatTickLabel,
  getTickLabelLines,
  onLabelFocus,
  onLabelClick,
  hoveredTick,
  selectedTick,
  isTickUnderlined,
  getTickLabelStyle,
  categoryLabelLayout,
}: BandCategoryAxisProps) {
  if (orientation === 'horizontal') {
    return (
      <g transform={`translate(0, ${margin.top})`}>
        <BandCategoryAxisLeft
          scale={scale}
          left={margin.left}
          getSubLabel={getSubLabel}
          formatTickLabel={formatTickLabel}
          getTickLabelLines={getTickLabelLines}
          onLabelFocus={onLabelFocus}
          onLabelClick={onLabelClick}
          hoveredTick={hoveredTick}
          selectedTick={selectedTick}
          isTickUnderlined={isTickUnderlined}
          getTickLabelStyle={getTickLabelStyle}
        />
      </g>
    );
  }

  return (
    <g transform={`translate(${margin.left}, ${margin.top + innerHeight})`}>
      <BandCategoryAxisBottom
        scale={scale}
        getSubLabel={getSubLabel}
        formatTickLabel={formatTickLabel}
        onLabelFocus={onLabelFocus}
        onLabelClick={onLabelClick}
        hoveredTick={hoveredTick}
        selectedTick={selectedTick}
        isTickUnderlined={isTickUnderlined}
        categoryLabelLayout={categoryLabelLayout}
        getTickLabelStyle={getTickLabelStyle}
      />
    </g>
  );
}
