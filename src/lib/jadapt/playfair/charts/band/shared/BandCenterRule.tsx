import { BAND_CENTER_LABEL } from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { chartGuideLineStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type BandCenterRuleProps = {
  orientation: ResolvedBandChartOrientation;
  /** Pixel position of the center value on the value scale. */
  position: number;
  innerWidth: number;
  innerHeight: number;
  /** Vertical charts only — label west of the rule. */
  label?: string;
};

/**
 * Stroke through the value baseline. Horizontal charts label zero above the
 * plot; vertical charts may pass `label` beside the rule.
 * Paint with fills (pre-axis); selection outline chrome stays after the axis.
 */
export function BandCenterRule({
  orientation,
  position,
  innerWidth,
  innerHeight,
  label,
}: BandCenterRuleProps) {
  // Opaque muted baseline — slightly thicker than dashed reference guides.
  const guide = chartGuideLineStyle({
    muted: true,
    strokeWidth: 1.5,
    strokeDasharray: undefined,
  });

  if (orientation === 'horizontal') {
    return (
      <line
        x1={position}
        x2={position}
        y1={0}
        y2={innerHeight}
        className="pointer-events-none"
        {...guide}
      />
    );
  }

  return (
    <>
      <line
        x1={0}
        x2={innerWidth}
        y1={position}
        y2={position}
        className="pointer-events-none"
        {...guide}
      />
      {label ? (
        <text
          x={-4}
          y={position}
          textAnchor="end"
          dominantBaseline="middle"
          fontSize={BAND_CENTER_LABEL.fontSize}
          fill="currentColor"
          opacity={0.6}
          className="pointer-events-none font-medium"
        >
          {label}
        </text>
      ) : null}
    </>
  );
}
