/**
 * Parses a CSS length string (`rem` / `px` / bare number) to CSS pixels.
 * Uses the document root font size for `rem` when `window` is available.
 */
export function readCssLengthPx(rawValue: string): number {
  const trimmed = rawValue.trim();

  if (trimmed.endsWith('rem')) {
    const rootFontSize =
      typeof window === 'undefined'
        ? 16
        : Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    return Number.parseFloat(trimmed) * rootFontSize;
  }

  if (trimmed.endsWith('px')) {
    return Number.parseFloat(trimmed);
  }

  return Number.parseFloat(trimmed);
}
