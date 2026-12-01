import {
  CHART_AXIS_BOTTOM_TICK_LABEL_DY,
  CHART_AXIS_LEFT_TICK_LABEL_DX,
  CHART_AXIS_LEFT_TICK_LABEL_DY,
  CHART_AXIS_TICK_FONT_SIZE_CSS,
  CHART_AXIS_TICK_LABEL_OPACITY,
  CHART_AXIS_TICK_LENGTH,
  CHART_BRUSH_HANDLE_STROKE_OPACITY,
  CHART_BRUSH_SELECTION_FILL_OPACITY,
  CHART_BRUSH_SELECTION_RANGE_FILL_OPACITY,
  CHART_BRUSH_SELECTION_STROKE_OPACITY,
  CHART_GUIDE_LINE_VAR,
  CHART_MUTED_FOREGROUND_VAR,
  CHART_SELECTION_STROKE_WIDTH,
} from './chartThemeTokens';

/** Idle tick. Hover/selection uses `CHART_EMPHASIZED_TICK_FONT_WEIGHT`. */
export const CHART_TICK_FONT_WEIGHT = 400;

/** Hovered or selected tick. Selection also underlines. */
export const CHART_EMPHASIZED_TICK_FONT_WEIGHT = 600;

/**
 * Underline for selected ticks and matching HTML selection cues (legend /
 * scoreboard). Offset 2px; `skip-ink: none` keeps a continuous line under
 * descenders so SVG axis labels and HTML Selected rows match.
 */
export const CHART_SELECTED_TICK_UNDERLINE_STYLE = {
  textDecoration: 'underline',
  textUnderlineOffset: '2px',
  textDecorationSkipInk: 'none',
} as const;

/**
 * Tailwind twin of `CHART_SELECTED_TICK_UNDERLINE_STYLE` for HTML labels.
 * Use on `ChartSelectedCaption`, emphasized legend segment rows, and
 * emphasized StatCell labels — not mukhda TypeText defaults.
 */
export const chartSelectedUnderlineClassName =
  'underline underline-offset-2 [text-decoration-skip-ink:none]';

/**
 * Height-neutral reset for peer-select label buttons (StatCell, legend
 * segments, doughnut center). `inline-flex` matches legend row chrome;
 * `appearance-none` + `p-0` clear UA button metrics so selectable categorical
 * color keys share `ChartLegendItem`’s line-box with read-only Mix spans.
 * Wrap vertical rhythm stays `ChartLegend`’s `gap-y` only — label string
 * length must not change inter-row spacing for single-line keys.
 * Pair with muted idle type and optional hover/selected recipes.
 */
export const chartInteractiveLabelResetClassName =
  'inline-flex cursor-pointer appearance-none border-0 bg-transparent p-0 text-left align-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/**
 * Provisional hover for peer-select HTML labels — foreground only.
 * Includes `group-hover` so a larger hit parent (doughnut center stack)
 * can light the label while the pointer is over the value.
 * Weight stays off hover so flow rows (segment legends) do not reflow;
 * selected HTML peers keep semibold + `chartSelectedUnderlineClassName`.
 * SVG ticks still bold on hover via `emphasizeAxisTickLabel` /
 * `categoryTickLabelChrome` (positioned; no sibling shift).
 */
export const chartInteractiveMutedLabelHoverClassName =
  'hover:text-foreground group-hover:text-foreground';

export type ChartColorSource = 'muted' | 'currentColor';

function resolveChartColor(colorSource: ChartColorSource): string {
  return colorSource === 'currentColor' ? 'currentColor' : CHART_MUTED_FOREGROUND_VAR;
}

type ChartAxisTickLabelPropsOverrides = {
  colorSource?: ChartColorSource;
  fill?: string;
  opacity?: number;
  fontSize?: number | string;
};

export function chartAxisTickLabelProps(overrides: ChartAxisTickLabelPropsOverrides = {}) {
  const colorSource = overrides.colorSource ?? 'muted';

  return {
    fill: overrides.fill ?? resolveChartColor(colorSource),
    opacity: overrides.opacity ?? CHART_AXIS_TICK_LABEL_OPACITY,
    fontSize: overrides.fontSize ?? CHART_AXIS_TICK_FONT_SIZE_CSS,
    fontFamily: 'var(--play-chart-axis-label-family)',
  };
}

export function chartAxisBottomTickLabelProps(overrides: ChartAxisTickLabelPropsOverrides = {}) {
  return {
    ...chartAxisTickLabelProps(overrides),
    dy: CHART_AXIS_BOTTOM_TICK_LABEL_DY,
    textAnchor: 'middle' as const,
  };
}

export function chartAxisLeftTickLabelProps(overrides: ChartAxisTickLabelPropsOverrides = {}) {
  return {
    ...chartAxisTickLabelProps(overrides),
    dx: CHART_AXIS_LEFT_TICK_LABEL_DX,
    dy: CHART_AXIS_LEFT_TICK_LABEL_DY,
    textAnchor: 'end' as const,
  };
}

export type EmphasizeAxisTickOptions = {
  /** Selected abscissa — foreground, weight, and underline. */
  selectedX?: number;
  /**
   * Hovered abscissa — foreground and weight only (no underline).
   * Ignored when the value matches `selectedX`.
   */
  hoveredX?: number;
};

function axisTickMatches(value: unknown, target: number | undefined): boolean {
  return target != null && Number.isFinite(target) && Number(value) === target;
}

const AXIS_TICK_EMPHASIS_PAINT = {
  fill: resolveChartColor('currentColor'),
  opacity: 1,
  fontWeight: CHART_EMPHASIZED_TICK_FONT_WEIGHT,
} as const;

/**
 * Tick label style for one abscissa value.
 * Selected: foreground, full opacity, emphasized weight, underline.
 * Hovered (not selected): same weight and colour, no underline.
 * Otherwise keeps `base`.
 */
export function emphasizeAxisTickLabel<T extends object>(
  base: T,
  value: unknown,
  { selectedX, hoveredX }: EmphasizeAxisTickOptions = {},
): T & {
  fill?: string;
  opacity?: number;
  fontWeight?: number;
  style?: typeof CHART_SELECTED_TICK_UNDERLINE_STYLE;
} {
  if (axisTickMatches(value, selectedX)) {
    return {
      ...base,
      ...AXIS_TICK_EMPHASIS_PAINT,
      style: CHART_SELECTED_TICK_UNDERLINE_STYLE,
    };
  }

  if (axisTickMatches(value, hoveredX)) {
    return { ...base, ...AXIS_TICK_EMPHASIS_PAINT };
  }

  return base;
}

/**
 * Category-tick chrome.
 * Hover is weight only. Selection is that weight plus an underline.
 * `dataUnderlined` is the year-gap mark: it underlines without the selected weight.
 */
export function categoryTickLabelChrome({
  hovered,
  selected,
  dataFontWeight,
  dataUnderlined = false,
  dataTextDecoration,
  dataTextUnderlineOffset,
}: {
  hovered: boolean;
  selected: boolean;
  /** Weight from a data mark. Ignored while the tick is hovered or selected. */
  dataFontWeight?: number | string;
  /** Year-gap underline, separate from selection. */
  dataUnderlined?: boolean;
  dataTextDecoration?: string;
  dataTextUnderlineOffset?: string;
}): {
  fontWeight: number | string;
  underlineStyle?: {
    textDecoration: string;
    textUnderlineOffset: string;
    textDecorationSkipInk: 'none' | 'auto' | 'all';
  };
} {
  const emphasized = hovered || selected;
  const underlined = selected || dataUnderlined || dataTextDecoration != null;

  return {
    fontWeight: emphasized
      ? CHART_EMPHASIZED_TICK_FONT_WEIGHT
      : (dataFontWeight ?? CHART_TICK_FONT_WEIGHT),
    underlineStyle: underlined
      ? {
          textDecoration: dataTextDecoration ?? CHART_SELECTED_TICK_UNDERLINE_STYLE.textDecoration,
          textUnderlineOffset:
            dataTextUnderlineOffset ?? CHART_SELECTED_TICK_UNDERLINE_STYLE.textUnderlineOffset,
          textDecorationSkipInk: CHART_SELECTED_TICK_UNDERLINE_STYLE.textDecorationSkipInk,
        }
      : undefined,
  };
}

/** Band chart row/category labels — stronger than value-axis ticks. */
export function chartBandCategoryTickLabelProps(overrides: ChartAxisTickLabelPropsOverrides = {}) {
  return chartAxisTickLabelProps({
    colorSource: 'currentColor',
    opacity: 0.9,
    ...overrides,
  });
}

type ChartAxisLinePropsOverrides = ChartAxisTickLabelPropsOverrides & {
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
  tickStroke?: string;
  tickLabelProps?: ReturnType<typeof chartAxisTickLabelProps>;
};

/**
 * Resting axis domain + tick mark stroke. Opaque muted by default — quietness
 * from color, not alpha. Callers may still override opacity for interaction.
 */
export function chartAxisLineProps(overrides: ChartAxisLinePropsOverrides = {}) {
  const colorSource = overrides.colorSource ?? 'muted';
  const stroke = overrides.stroke ?? resolveChartColor(colorSource);
  const strokeOpacity = overrides.strokeOpacity ?? 1;

  return {
    stroke,
    strokeOpacity,
    strokeWidth: overrides.strokeWidth ?? 1,
    tickStroke: overrides.tickStroke ?? stroke,
    tickLabelProps:
      overrides.tickLabelProps ?? chartAxisTickLabelProps({ colorSource, ...overrides }),
    tickLineProps: {
      strokeOpacity,
    },
  };
}

type ChartStyledAxisPropsOverrides = ChartAxisLinePropsOverrides & {
  tickLength?: number;
};

export function chartStyledAxisBottomProps(overrides: ChartStyledAxisPropsOverrides = {}) {
  const colorSource = overrides.colorSource ?? 'muted';
  const line = chartAxisLineProps(overrides);

  return {
    stroke: line.stroke,
    strokeOpacity: line.strokeOpacity,
    strokeWidth: line.strokeWidth,
    tickStroke: line.tickStroke,
    tickLength: overrides.tickLength ?? CHART_AXIS_TICK_LENGTH,
    tickLabelProps:
      overrides.tickLabelProps ?? chartAxisBottomTickLabelProps({ colorSource, ...overrides }),
    tickLineProps: line.tickLineProps,
  };
}

export function chartStyledAxisLeftProps(overrides: ChartStyledAxisPropsOverrides = {}) {
  const colorSource = overrides.colorSource ?? 'muted';
  const line = chartAxisLineProps(overrides);

  return {
    stroke: line.stroke,
    strokeOpacity: line.strokeOpacity,
    strokeWidth: line.strokeWidth,
    tickStroke: line.tickStroke,
    tickLength: overrides.tickLength ?? CHART_AXIS_TICK_LENGTH,
    tickLabelProps:
      overrides.tickLabelProps ?? chartAxisLeftTickLabelProps({ colorSource, ...overrides }),
    tickLineProps: line.tickLineProps,
  };
}

type ChartGuideLineStyleOverrides = {
  stroke?: string;
  strokeWidth?: number;
  strokeOpacity?: number;
  strokeDasharray?: string;
  muted?: boolean;
};

/**
 * Idle catalog / reference guides. Muted guides are opaque
 * (`CHART_MUTED_FOREGROUND_VAR`); dash marks the role. Interaction chrome
 * (crosshair, selected year) may override opacity or stroke.
 */
export function chartGuideLineStyle(overrides: ChartGuideLineStyleOverrides = {}) {
  const muted = overrides.muted ?? false;

  return {
    stroke: overrides.stroke ?? (muted ? CHART_MUTED_FOREGROUND_VAR : CHART_GUIDE_LINE_VAR),
    strokeWidth: overrides.strokeWidth ?? 1,
    strokeOpacity: overrides.strokeOpacity ?? 1,
    strokeDasharray: overrides.strokeDasharray ?? (muted ? '2,2' : undefined),
  };
}

/**
 * Foreground outline for selected / highlighted marks.
 * Pair with a geometrically outset path so the centered SVG stroke sits
 * outside translucent fills (band chrome rects, doughnut outline arcs).
 */
export function chartSelectionStrokeProps() {
  return {
    stroke: 'var(--foreground)',
    strokeWidth: CHART_SELECTION_STROKE_WIDTH,
  } as const;
}

type ChartBrushOverlayStyleOverrides = {
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
  variant?: 'single' | 'range';
};

/**
 * Fill/stroke for brush selection chrome (single-year band or range box).
 * Uses translucent washes — distinct from opaque muted resting axes.
 */
export function chartBrushOverlayStyle(overrides: ChartBrushOverlayStyleOverrides = {}) {
  const fillOpacity =
    overrides.fillOpacity ??
    (overrides.variant === 'range'
      ? CHART_BRUSH_SELECTION_RANGE_FILL_OPACITY
      : CHART_BRUSH_SELECTION_FILL_OPACITY);

  return {
    fill: overrides.fill ?? 'currentColor',
    fillOpacity,
    stroke: overrides.stroke ?? 'currentColor',
    strokeOpacity: overrides.strokeOpacity ?? CHART_BRUSH_SELECTION_STROKE_OPACITY,
    strokeWidth: overrides.strokeWidth ?? 1,
  };
}

/** Stroke opacity for custom brush resize handles. */
export function chartBrushHandleStrokeStyle() {
  return {
    strokeOpacity: CHART_BRUSH_HANDLE_STROKE_OPACITY,
  };
}
