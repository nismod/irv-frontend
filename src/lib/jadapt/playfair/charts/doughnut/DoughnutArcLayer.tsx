import type { PointerEvent } from 'react';

import { CHART_COLORED_BAR_OPACITY } from '@/lib/playfair/charts/legend/chartLegendColors';
import { isChartMarkChromeActive } from '@/lib/playfair/charts/shared/interaction/chartMarkChrome';
import { chartSelectionStrokeProps } from '@/lib/playfair/charts/theme/chartStyleRecipes';

import type { DoughnutArcDatum } from './layoutDoughnutArcs';
import type { DoughnutPaintSegment } from './prepareDoughnutArcs';

type DoughnutArcPath = (arc: DoughnutArcDatum) => string | null;

type DoughnutArcLayerProps = {
  arcs: DoughnutArcDatum[];
  /** Path for translucent fills (true inner/outer radii). */
  fillPath: DoughnutArcPath;
  /**
   * Path for selection chrome — geometrically outset radii so a centered
   * stroke sits outside the fill ring silhouette.
   */
  outlinePath: DoughnutArcPath;
  activeHighlightId: string | null;
  activeSelectedId: string | null;
  selectable: boolean;
  onArcPointerMove: (event: PointerEvent<SVGPathElement>, segment: DoughnutPaintSegment) => void;
  onArcPointerOut: () => void;
  onArcClick: (segment: DoughnutPaintSegment) => void;
};

/**
 * Painted wedges for positive segments.
 * Fill pass first (data only). Active highlight/selection get a separate
 * outset outline pass so chrome sits outside translucent fills and above
 * neighboring wedges (SVG document order).
 */
export function DoughnutArcLayer({
  arcs,
  fillPath,
  outlinePath,
  activeHighlightId,
  activeSelectedId,
  selectable,
  onArcPointerMove,
  onArcPointerOut,
  onArcClick,
}: DoughnutArcLayerProps) {
  const stroke = chartSelectionStrokeProps();
  const outlineArcs = arcs.filter((arc) =>
    isChartMarkChromeActive(arc.data.id, activeHighlightId, activeSelectedId),
  );

  return (
    <>
      {arcs.map((arc) => {
        const segment = arc.data;
        const d = fillPath(arc);

        if (d == null) {
          return null;
        }

        return (
          <path
            key={segment.id}
            d={d}
            fill={segment.color}
            fillOpacity={CHART_COLORED_BAR_OPACITY}
            className={selectable ? 'cursor-pointer' : 'cursor-default'}
            onPointerMove={(event) => onArcPointerMove(event, segment)}
            onPointerOut={onArcPointerOut}
            onClick={() => onArcClick(segment)}
          />
        );
      })}
      {outlineArcs.map((arc) => {
        const d = outlinePath(arc);
        if (d == null) {
          return null;
        }
        return (
          <path key={`outline-${arc.data.id}`} d={d} fill="none" pointerEvents="none" {...stroke} />
        );
      })}
    </>
  );
}
