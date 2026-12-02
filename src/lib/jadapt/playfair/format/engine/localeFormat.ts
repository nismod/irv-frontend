/** Locale-aware number formatting via cached Intl.NumberFormat instances. */

type IntlFormatOptions = Intl.NumberFormatOptions & { locale?: string };

const intlFormatterCache = new Map<string, Intl.NumberFormat>();

function cacheKey(options: IntlFormatOptions): string {
  const { locale, ...rest } = options;
  return JSON.stringify({ locale: locale ?? 'default', ...rest });
}

function getIntlFormatter(options: IntlFormatOptions): Intl.NumberFormat {
  const key = cacheKey(options);
  let formatter = intlFormatterCache.get(key);

  if (!formatter) {
    const { locale, ...intlOptions } = options;
    formatter = new Intl.NumberFormat(locale, intlOptions);
    intlFormatterCache.set(key, formatter);
  }

  return formatter;
}

/**
 * Locale-aware thousands separator; fractional input stays fractional.
 * e.g. 1_500_000 → "1,500,000" (en-US)
 */
export function formatCommas(value: number, locale?: string): string {
  return getIntlFormatter({ locale, style: 'decimal' }).format(value);
}

/**
 * Round to integer and format with locale thousands separator.
 * e.g. 1_234.7 → "1,235" (en-US)
 */
export function formatInteger(value: number, locale?: string): string {
  return getIntlFormatter({
    locale,
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

/**
 * Decimal places with locale grouping.
 * Fixed: formatDecimalLocale(12.3, 2) → "12.30" (en-US).
 * trimZeros: formatDecimalLocale(100, 1, "en-US", true) → "100".
 */
export function formatDecimalLocale(
  value: number,
  places: number,
  locale?: string,
  trimZeros = false,
): string {
  return getIntlFormatter({
    locale,
    style: 'decimal',
    minimumFractionDigits: trimZeros ? 0 : places,
    maximumFractionDigits: places,
  }).format(value);
}

/**
 * Format a ratio as a percent string (input 0–1, not 0–100).
 * e.g. formatPercentLocale(0.123, 1) → "12.3%" (en-US)
 */
export function formatPercentLocale(value: number, decimals = 0, locale?: string): string {
  const pct = value * 100;
  return `${getIntlFormatter({
    locale,
    style: 'decimal',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(pct)}%`;
}
