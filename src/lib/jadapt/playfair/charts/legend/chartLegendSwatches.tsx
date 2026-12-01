import {
  CHART_BAR_COLOR,
  CHART_COLORED_BAR_OPACITY,
  CHART_NEUTRAL_BAR_OPACITY,
} from '@/lib/playfair/charts/legend/chartLegendColors';

/**
 * Horizontal line mark for an encoding legend.
 * Pass the chart line's stroke and dash so the swatch matches the plot.
 * The mark is the same width as the bar swatch.
 */
export function ChartLegendLineSwatch({
  stroke = 'var(--primary)',
  strokeWidth = 2,
  strokeOpacity,
  strokeDasharray,
}: {
  stroke?: string;
  strokeWidth?: number;
  strokeOpacity?: number;
  strokeDasharray?: string;
}) {
  return (
    <svg width="20" height="8" aria-hidden className="shrink-0">
      <line
        x1="0"
        y1="4"
        x2="20"
        y2="4"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity}
        strokeDasharray={strokeDasharray}
      />
    </svg>
  );
}

export function ChartLegendFilledPointSwatch() {
  return <span className="inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />;
}

/** Muted full-width track swatch for context band chart legends.
 * Corner radius matches `ChartLegendBarSwatch`; opacity encodes the muted track. */
export function ChartLegendContextTrackSwatch() {
  return (
    <span className="inline-block h-2 w-5 rounded-[1px] bg-primary opacity-20" aria-hidden="true" />
  );
}

/**
 * Horizontal bar for size-encoding legend keys.
 * Uncolored fill matches `BarLayer` magnitude bars (same token and opacity).
 */
export function ChartLegendBarSwatch({ color }: { color?: string } = {}) {
  return (
    <span
      className="inline-block h-2 w-5 rounded-[1px]"
      style={{
        backgroundColor: color ?? CHART_BAR_COLOR,
        opacity: color ? CHART_COLORED_BAR_OPACITY : CHART_NEUTRAL_BAR_OPACITY,
      }}
      aria-hidden="true"
    />
  );
}

export function ChartLegendColorSquareSwatch({ color }: { color: string }) {
  return (
    <span className="inline-block h-2 w-2" style={{ backgroundColor: color }} aria-hidden="true" />
  );
}
