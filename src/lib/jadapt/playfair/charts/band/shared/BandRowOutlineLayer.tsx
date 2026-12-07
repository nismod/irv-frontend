import { outsetRect, type BarRect } from '@/lib/playfair/charts/band/shared/bandBarGeometry';
import { isChartMarkChromeActive } from '@/lib/playfair/charts/shared/interaction/chartMarkChrome';
import { chartSelectionStrokeProps } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type BandRowOutlineLayerProps = {
  /** Candidate outline rects — only active highlight/selection ids paint. */
  rects: ReadonlyArray<{ id: string; rect: BarRect }>;
  activeHighlightId: string | null;
  activeSelectedId: string | null;
};

/**
 * Selection / highlight outlines painted after the category axis so chrome
 * clears the axis line. Fills stay in the mark layer under the axis.
 * Rects are geometrically outset so the centered stroke sits outside
 * translucent bar fills.
 */
export function BandRowOutlineLayer({
  rects,
  activeHighlightId,
  activeSelectedId,
}: BandRowOutlineLayerProps) {
  const stroke = chartSelectionStrokeProps();

  return (
    <>
      {rects.map(({ id, rect }) => {
        if (!isChartMarkChromeActive(id, activeHighlightId, activeSelectedId)) {
          return null;
        }

        const outer = outsetRect(rect, stroke.strokeWidth);

        return (
          <rect
            key={id}
            x={outer.x}
            y={outer.y}
            width={outer.width}
            height={outer.height}
            fill="none"
            pointerEvents="none"
            {...stroke}
          />
        );
      })}
    </>
  );
}
