import { arc as d3Arc } from '@visx/vendor/d3-shape';
import type { ReactNode } from 'react';

import { ChartEmptyState } from '@/lib/playfair/charts/shared/ChartEmptyState';
import type { PlayfairChartTooltipProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type {
  ChartHighlightProps,
  DoughnutSegment,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { ChartViewport } from '@/lib/playfair/charts/shared/viewport/ChartViewport';
import { Group } from '@/lib/playfair/charts/shared/visxComposedExports';
import { CHART_SELECTION_STROKE_WIDTH } from '@/lib/playfair/charts/theme/chartThemeTokens';
import { ChartPlotTooltip } from '@/lib/playfair/charts/tooltip/ChartPlotTooltip';

import { DoughnutArcLayer } from './DoughnutArcLayer';
import { layoutDoughnutArcs, type DoughnutArcDatum } from './layoutDoughnutArcs';
import { prepareDoughnutArcs } from './prepareDoughnutArcs';
import type { DoughnutPaintSegment } from './prepareDoughnutArcs';
import { useDoughnutChartPlotOverlay } from './useDoughnutChartPlotOverlay';

export type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';

export type DoughnutChartProps = ChartHighlightProps &
  PlayfairChartTooltipProps<DoughnutPaintSegment> & {
    segments: readonly DoughnutSegment[];
    /** Center hole content (total, selected figure, …). Lib does not format. */
    center?: ReactNode;
    /**
     * Inner radius as a fraction of outer radius (0–1). Defaults to 0.58 —
     * room for a short center figure without a thin ring.
     */
    innerRadiusRatio?: number;
    /**
     * Radians of gap between wedges (d3 pad). Default `0` — contiguous
     * wedges; `minAngle` keeps tiny shares readable. Pass a small value
     * (e.g. `0.01`) for a hairline.
     */
    padAngle?: number;
    /**
     * Minimum painted wedge span in radians after pad. Each wedge reserves
     * this floor first; leftover angle is split by true value share so the
     * ring closes. Tooltip / legend keep the true `segment.value`.
     * Default `0.05` (~2.9°).
     */
    minAngle?: number;
    emptyState?: string;
    /** Accessible name for the chart graphic. */
    ariaLabel?: string;
  };

const DEFAULT_EMPTY_STATE = 'No data available.';
const DEFAULT_INNER_RATIO = 0.58;
/** No inter-wedge gap; pair with `minAngle` for slivers. */
const DEFAULT_PAD_ANGLE = 0;
/** ~2.9° painted floor so sub-percent shares stay visible at max plot size. */
const DEFAULT_MIN_ANGLE = 0.05;
/** Cap the square so wide panels do not grow an oversized ring. */
const MAX_PLOT_SIZE_PX = 280;
const PLOT_INSET_PX = 8;

function resolveActiveId(
  segments: readonly DoughnutSegment[],
  id: string | null | undefined,
): string | null {
  if (id == null) {
    return null;
  }
  return segments.some((segment) => segment.id === id) ? id : null;
}

function createDoughnutArcPath(innerRadius: number, outerRadius: number) {
  const path = d3Arc<DoughnutArcDatum>().innerRadius(innerRadius).outerRadius(outerRadius);
  return (arc: DoughnutArcDatum): string | null => path(arc);
}

/**
 * Outer/inner radii expanded by half the selection stroke so a centered
 * outline stroke sits outside the fill ring (radial cut edges stay centered
 * on the wedge sides — SVG arc limit).
 */
function createDoughnutOutlinePath(innerRadius: number, outerRadius: number) {
  const half = CHART_SELECTION_STROKE_WIDTH / 2;
  return createDoughnutArcPath(Math.max(0, innerRadius - half), outerRadius + half);
}

/**
 * Part-to-whole doughnut — ordered wedges around a center hole.
 * Designed for 3–5 segments. Null and zero values draw no arc but stay in
 * the caller's segment list for legend selection. Hover and selection are
 * independently optional via `ChartHighlightProps`. Pass `center` for the
 * hole figure; labels live on `DoughnutChartLegend`, not on the arcs.
 * Tooltip opens from painted arcs when `TooltipContent` and
 * `onHighlightChange` are wired.
 * Tiny shares keep a minimum painted angle (`minAngle`); pad defaults off.
 */
export function DoughnutChart(props: DoughnutChartProps) {
  const { segments, emptyState = DEFAULT_EMPTY_STATE } = props;

  if (segments.length === 0) {
    return <ChartEmptyState message={emptyState} />;
  }

  return <DoughnutChartGraphic {...props} />;
}

function DoughnutChartGraphic({
  segments,
  center,
  innerRadiusRatio = DEFAULT_INNER_RATIO,
  padAngle = DEFAULT_PAD_ANGLE,
  minAngle = DEFAULT_MIN_ANGLE,
  ariaLabel = 'Doughnut chart',
  highlightedId = null,
  selectedId = null,
  onHighlightChange,
  onItemSelect,
  interactionActive = true,
  TooltipContent,
}: DoughnutChartProps) {
  const { prepared, paint } = prepareDoughnutArcs(segments);
  const arcs = layoutDoughnutArcs(paint, { padAngle, minAngle });
  const activeHighlightId = resolveActiveId(prepared, highlightedId);
  const activeSelectedId = resolveActiveId(prepared, selectedId);

  const overlay = useDoughnutChartPlotOverlay({
    onHighlightChange,
    onItemSelect,
    TooltipContent,
    interactionActive,
  });

  return (
    <ChartViewport>
      {({ width }) => {
        const size = Math.min(width, MAX_PLOT_SIZE_PX);
        const radius = Math.max(0, size / 2 - PLOT_INSET_PX);
        const innerRadius = radius * Math.min(1, Math.max(0, innerRadiusRatio));
        const centerXY = size / 2;
        const fillPath = createDoughnutArcPath(innerRadius, radius);
        const outlinePath = createDoughnutOutlinePath(innerRadius, radius);

        return (
          <div className="relative mx-auto" style={{ width: size, height: size }}>
            <svg
              width={size}
              height={size}
              style={{ display: 'block', overflow: 'visible' }}
              className="select-none"
              role="img"
              aria-label={ariaLabel}
            >
              <Group top={centerXY} left={centerXY}>
                <DoughnutArcLayer
                  arcs={arcs}
                  fillPath={fillPath}
                  outlinePath={outlinePath}
                  activeHighlightId={activeHighlightId}
                  activeSelectedId={activeSelectedId}
                  selectable={overlay.selectable}
                  onArcPointerMove={overlay.onArcPointerMove}
                  onArcPointerOut={overlay.onArcPointerOut}
                  onArcClick={overlay.onArcClick}
                />
              </Group>
            </svg>

            {center != null ? (
              // Shell ignores pointer so arcs stay hittable; center content opts in.
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="pointer-events-auto max-w-[55%] text-center">{center}</div>
              </div>
            ) : null}

            {overlay.tooltipDatum && overlay.tooltipAnchor ? (
              <ChartPlotTooltip position={overlay.tooltipAnchor} onDismiss={overlay.clearHover}>
                {overlay.renderTooltipContent(overlay.tooltipDatum)}
              </ChartPlotTooltip>
            ) : null}
          </div>
        );
      }}
    </ChartViewport>
  );
}
