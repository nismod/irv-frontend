import { BAND_VALUE_LABEL_TYPOGRAPHY } from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';

type BandValueLabelLayerProps = {
  orientation: 'horizontal' | 'vertical';
  x: number;
  y: number;
  bandwidth: number;
  primary: string;
  secondary?: string;
  /** Label color. Overrides the variant color when the label belongs to one segment. */
  fill?: string;
  variant?: 'foreground' | 'primary';
  secondaryItalic?: boolean;
  textAnchor?: 'start' | 'middle' | 'end';
  dominantBaseline?: 'auto' | 'middle' | 'hanging';
  /**
   * `x` and `y` are the text point. The default centers a horizontal label in the band.
   */
  point?: boolean;
};

export function BandValueLabelLayer({
  orientation,
  x,
  y,
  bandwidth,
  primary,
  secondary,
  fill,
  variant = 'foreground',
  secondaryItalic = false,
  textAnchor,
  dominantBaseline,
  point = false,
}: BandValueLabelLayerProps) {
  const textFill = fill ?? (variant === 'primary' ? 'var(--primary)' : 'currentColor');
  const { horizontal, vertical } = BAND_VALUE_LABEL_TYPOGRAPHY;

  if (point && !secondary) {
    return (
      <text
        x={x}
        y={y}
        textAnchor={textAnchor}
        dominantBaseline={dominantBaseline ?? 'middle'}
        fontSize={orientation === 'horizontal' ? horizontal.primarySize : vertical.primarySize}
        fill={textFill}
        className="pointer-events-none font-medium"
      >
        {primary}
      </text>
    );
  }

  if (orientation === 'horizontal') {
    const centerY = y + bandwidth / 2;

    if (!secondary) {
      return (
        <text
          x={x}
          y={centerY}
          dominantBaseline="middle"
          fontSize={horizontal.primarySize}
          fill={textFill}
          className="pointer-events-none font-medium"
        >
          {primary}
        </text>
      );
    }

    return (
      <>
        <text
          x={x}
          y={centerY - horizontal.stackOffset}
          dominantBaseline="middle"
          fontSize={horizontal.primarySize}
          fill={textFill}
          className="pointer-events-none font-medium"
        >
          {primary}
        </text>
        <text
          x={x}
          y={centerY + horizontal.stackOffset}
          dominantBaseline="middle"
          fontSize={horizontal.secondarySize}
          fill={textFill}
          opacity={variant === 'primary' ? 0.5 : 0.6}
          className={secondaryItalic ? 'pointer-events-none italic' : 'pointer-events-none'}
        >
          {secondary}
        </text>
      </>
    );
  }

  const centerX = x + bandwidth / 2;

  if (!secondary) {
    return (
      <text
        x={centerX}
        y={y - vertical.topGap}
        textAnchor="middle"
        dominantBaseline="auto"
        fontSize={vertical.primarySize}
        fill={textFill}
        className="pointer-events-none font-medium"
      >
        {primary}
      </text>
    );
  }

  return (
    <>
      <text
        x={centerX}
        y={y - vertical.dualPrimaryOffset}
        textAnchor="middle"
        dominantBaseline="auto"
        fontSize={vertical.primarySize}
        fill={textFill}
        className="pointer-events-none font-medium"
      >
        {primary}
      </text>
      <text
        x={centerX}
        y={y - vertical.topGap}
        textAnchor="middle"
        dominantBaseline="auto"
        fontSize={vertical.secondarySize}
        fill={textFill}
        opacity={variant === 'primary' ? 0.5 : 0.6}
        className={secondaryItalic ? 'pointer-events-none italic' : 'pointer-events-none'}
      >
        {secondary}
      </text>
    </>
  );
}
