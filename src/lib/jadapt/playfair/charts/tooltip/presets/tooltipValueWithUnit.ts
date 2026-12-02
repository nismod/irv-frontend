import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

/**
 * Compact glyphs that trail a non-fill chart tooltip figure.
 * Count nouns, `%`, and currency codes are not compact glyphs — pass those
 * through `tooltipValueWithUnit` only when they should appear literally.
 */
const COMPACT_TOOLTIP_UNITS = new Set(['km²', 'm', 'km', 'min']);

/**
 * Size-legend token when it is a compact measure glyph (`km²`, `m`, `km`,
 * `min`). Empty for `%`, `USD`, count nouns, and rate phrases.
 */
function compactTooltipUnit(unit: string): string {
  return COMPACT_TOOLTIP_UNITS.has(unit) ? unit : '';
}

/**
 * Tooltip figure with a trailing unit, same weight as the number.
 * An empty unit leaves the number alone — percent and currency already
 * carry their glyph (`31.2%`, `$31.2K`). Do not pass `"%"` or `"USD"`.
 */
export function tooltipValueWithUnit(format: NumberFormatter, unit: string): NumberFormatter {
  return (value) => (unit ? `${format(value)} ${unit}` : format(value));
}

/**
 * Composition / curve chart tooltips — compact measure glyphs only
 * (`km²`, `m`, `km`, `min`). Count nouns such as `people` are stripped;
 * charts that should trail a custom unit use {@link tooltipValueWithUnit}.
 */
export function tooltipValueWithCompactUnit(
  format: NumberFormatter,
  sizeLegendLabel: string,
): NumberFormatter {
  return tooltipValueWithUnit(format, compactTooltipUnit(sizeLegendLabel));
}
