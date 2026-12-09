import { CHOROPLETH_NO_DATA_CSS } from '@/lib/pawehe/choropleth/choroplethFillPolicy';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { mapInlineUnit } from '@/lib/playfair/legend/panel/choroplethLegendUnits';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import {
  resolveNationalFillFigure,
  type NationalFillFigureSource,
} from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

/**
 * Shared fill shape for National map hover and selection callout.
 * Measure title is `mapMeasureTitle ?? sliceLabel`. Units come from
 * `sizeLegendLabel` via `mapInlineUnit`. Color-legend titles are derived in
 * NationalStage via
 * `nationalChoroplethLegendTitle(sliceLabel, mapLegendUnit ?? sizeLegendLabel)`
 * — legend paren may omit the hover unit when `mapLegendUnit` is `""`.
 */
export type NationalChoroplethMapFill = NationalFillFigureSource &
  Pick<NationalFillValueDisplay, 'formatValue' | 'formatCalloutValue' | 'noDataLabel'> & {
    sliceLabel: string;
    /**
     * Optional hover/callout measure override (e.g. Healthcare).
     * Legend keeps `sliceLabel`.
     */
    mapMeasureTitle?: string;
    /** Map hover/callout trailing unit via `mapInlineUnit`. */
    sizeLegendLabel: string;
    scale: ContinuousColorScale | null;
  };

/** Map hover vs selection callout — callout may use `formatCalloutValue`. */
export type NationalChoroplethMapReadoutSurface = 'hover' | 'callout';

/**
 * One choropleth map readout — hover module and selection callout share this.
 * Place name stays on the card header; this is the measure + figure row only.
 */
export type NationalChoroplethMapReadout = {
  /** Measure noun (`mapMeasureTitle ?? sliceLabel`) — muted above the value. */
  measureTitle: string;
  /** Figure text; may already include an inline unit (`1.2 m`, `105,644 people`). */
  value: string;
  /**
   * Muted inline after `value` — Size dual counterpart only, already wrapped
   * (` (51.2%)`). Never a unit noun.
   */
  valueSuffix?: string;
  /** Polygon swatch CSS color; omit when there is no scale. */
  glyphColor?: string;
};

function glyphColorForValue(
  scale: ContinuousColorScale | null,
  value: number | null | undefined,
): string | undefined {
  if (scale == null) {
    return undefined;
  }
  if (value == null || !Number.isFinite(value)) {
    return CHOROPLETH_NO_DATA_CSS;
  }
  return scale.getColor(value);
}

/**
 * Build the National choropleth map readout for hover or selection callout.
 *
 * Figure line shape: `{value}[ {unit}][ (counterpart)]`
 * - Measure title above (`mapMeasureTitle ?? sliceLabel`).
 * - Main value (medium).
 * - Unit from `mapInlineUnit(sizeLegendLabel)` — never in parentheses.
 *   Empty when the figure is already self-describing (`$` / `%`).
 * - Optional muted parenthetical = Size dual counterpart only.
 *
 * Resolution:
 * 1. Missing value → `noDataLabel` + no-data glyph when a scale exists.
 * 2. Size dual → dual `primary` + inline unit + muted `valueSuffix`.
 *    Callout with `formatCalloutValue` rewrites Absolute primary to long USD.
 * 3. Else → hover `formatValue` / callout `formatCalloutValue ?? formatValue`
 *    + inline unit.
 *
 * Color legend is derived separately in NationalStage from
 * `sliceLabel` + (`mapLegendUnit` ?? `sizeLegendLabel`).
 */
export function resolveNationalChoroplethMapReadout(
  fill: NationalChoroplethMapFill,
  admId: string,
  value: number | null | undefined,
  surface: NationalChoroplethMapReadoutSurface = 'hover',
): NationalChoroplethMapReadout {
  const measureTitle = fill.mapMeasureTitle ?? fill.sliceLabel;
  const glyphColor = glyphColorForValue(fill.scale, value);
  const unit = mapInlineUnit(fill.sizeLegendLabel);
  const calloutFormat = surface === 'callout' ? fill.formatCalloutValue : undefined;
  const formatValue = calloutFormat ?? fill.formatValue;

  if (value == null || !Number.isFinite(value)) {
    return {
      measureTitle,
      value: fill.noDataLabel,
      glyphColor,
    };
  }

  if (fill.sizeDualReadout != null) {
    const figure = resolveNationalFillFigure(fill, admId, value);
    // Absolute Size dual callout may densify the USD primary via
    // formatCalloutValue. Never rewrite when the viz is a percent share —
    // long Absolute USD would turn `12.5` into `$12`.
    const densifyAbsoluteCallout = calloutFormat != null && !fill.sizeLegendLabel.startsWith('%');
    const primary = densifyAbsoluteCallout
      ? calloutFormat(value)
      : (figure?.primary ?? fill.formatValue(value));
    return {
      measureTitle,
      value: unit ? `${primary} ${unit}` : primary,
      valueSuffix: figure?.valueSuffix,
      glyphColor,
    };
  }

  return {
    measureTitle,
    value: tooltipValueWithUnit(formatValue, unit)(value),
    glyphColor,
  };
}
