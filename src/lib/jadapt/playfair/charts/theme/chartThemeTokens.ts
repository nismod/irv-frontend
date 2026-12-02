export type ChartColorScheme = 'light' | 'dark';

export type CssVarReader = (name: string, fallback: string) => string;

export const CHART_MUTED_FOREGROUND_VAR = 'var(--muted-foreground)';
export const CHART_GUIDE_LINE_VAR = 'var(--play-chart-guide-line)';

/** Foreground outline width for selected / highlighted marks (band + doughnut). */
export const CHART_SELECTION_STROKE_WIDTH = 2;

/**
 * Axis tick / title opacity. Resting axis **lines** and tick marks are also
 * opaque — quietness comes from muted color (`CHART_MUTED_FOREGROUND_VAR`),
 * not alpha. Do not stack fades (matches idle StatCell meta labels).
 */
export const CHART_AXIS_TICK_LABEL_OPACITY = 1;
/**
 * Layout math only (band reserves). Painted size uses
 * `CHART_AXIS_TICK_FONT_SIZE_CSS` → `--play-chart-axis-label-size`.
 */
export const CHART_AXIS_TICK_FONT_SIZE = 12;
export const CHART_AXIS_TICK_FONT_SIZE_CSS = 'var(--play-chart-axis-label-size)';
export const CHART_AXIS_TICK_LENGTH = 4;
export const CHART_AXIS_BOTTOM_TICK_LABEL_DY = '0.125em';
export const CHART_AXIS_LEFT_TICK_LABEL_DX = '-0.25em';
export const CHART_AXIS_LEFT_TICK_LABEL_DY = '0.25em';
/** Bottom margin reserve for x-axis tick labels — matches YearSeriesChart. */
export const CHART_AXIS_BOTTOM_RESERVE = 34;

/**
 * Brush selection washes (single-year box / range fill / outline / handle).
 * Translucent on purpose — not resting axis chrome (axes stay opaque muted).
 */
export const CHART_BRUSH_SELECTION_FILL_OPACITY = 0.15;
export const CHART_BRUSH_SELECTION_RANGE_FILL_OPACITY = 0.12;
export const CHART_BRUSH_SELECTION_STROKE_OPACITY = 0.5;
export const CHART_BRUSH_HANDLE_STROKE_OPACITY = 0.45;

const LIGHT_SERIES_COLORS = [
  'oklch(0.205 0 0)',
  'oklch(0.439 0 0)',
  'oklch(0.556 0 0)',
  'oklch(0.577 0.245 27.325)',
  'oklch(0.371 0 0)',
] as const;

const DARK_SERIES_COLORS = [
  'oklch(0.985 0 0)',
  'oklch(0.708 0 0)',
  'oklch(0.556 0 0)',
  'oklch(0.704 0.191 22.216)',
  'oklch(0.439 0 0)',
] as const;

export function readCssVariable(name: string, fallback: string): string {
  if (typeof document === 'undefined') {
    return fallback;
  }

  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  return value || fallback;
}

/**
 * Reads CSS vars only when the document `dark` class matches `colorScheme`.
 * Avoids inverted tokens when site theme state updates before the root class toggles.
 */
export function createSchemeAwareCssVarReader(colorScheme: ChartColorScheme): CssVarReader {
  return (name, fallback) => {
    if (typeof document === 'undefined') {
      return fallback;
    }

    const domIsDark = document.documentElement.classList.contains('dark');
    if (domIsDark !== (colorScheme === 'dark')) {
      return fallback;
    }

    return readCssVariable(name, fallback);
  };
}

export function getChartSeriesColors(
  colorScheme: ChartColorScheme,
  cssVars: CssVarReader = readCssVariable,
): string[] {
  const palette = colorScheme === 'dark' ? DARK_SERIES_COLORS : LIGHT_SERIES_COLORS;

  const primary = cssVars('--primary', palette[0]);

  return [primary, ...palette.slice(1)];
}

export function getChartSurfaceTokens(
  colorScheme: ChartColorScheme,
  cssVars: CssVarReader = readCssVariable,
) {
  const isDark = colorScheme === 'dark';

  return {
    backgroundColor: cssVars('--background', isDark ? 'oklch(0.145 0 0)' : 'oklch(1 0 0)'),
    foreground: cssVars('--foreground', isDark ? 'oklch(0.985 0 0)' : 'oklch(0.145 0 0)'),
    mutedForeground: cssVars(
      '--muted-foreground',
      isDark ? 'oklch(0.708 0 0)' : 'oklch(0.556 0 0)',
    ),
    gridColor: cssVars('--border', isDark ? 'oklch(0.269 0 0)' : 'oklch(0.922 0 0)'),
    gridColorDark: cssVars('--border', isDark ? 'oklch(0.269 0 0)' : 'oklch(0.922 0 0)'),
    guideLineColor: cssVars(
      '--play-chart-guide-line',
      isDark ? 'oklch(0.708 0 0)' : 'oklch(0.556 0 0)',
    ),
    fontFamily: cssVars(
      '--play-chart-axis-label-family',
      cssVars(
        '--font-sans',
        'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
      ),
    ),
  };
}

export function getChartAxisLabelColor(cssVars: CssVarReader = readCssVariable): string {
  return cssVars('--muted-foreground', 'currentColor');
}
