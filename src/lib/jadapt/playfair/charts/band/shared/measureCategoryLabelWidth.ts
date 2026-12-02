import { BAND_CHART_AXIS_LABEL_CHARACTER_WIDTH } from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import { CHART_TICK_FONT_WEIGHT } from '@/lib/playfair/charts/theme/chartStyleRecipes';

/**
 * Width of a horizontal category label.
 * Measured at the idle tick weight so a full word is not ellipsized to make
 * room for a heavier hover glyph. Falls back to a per-character estimate when
 * the document font cannot be read.
 */
export function measureCategoryLabelWidth(text: string): number {
  const measured = readCanvasMeasure()?.(text);
  if (measured == null || !Number.isFinite(measured) || measured <= 0) {
    return text.length * BAND_CHART_AXIS_LABEL_CHARACTER_WIDTH;
  }
  return measured;
}

let canvasMeasure: ((text: string) => number) | null | undefined;

function readCanvasMeasure(): ((text: string) => number) | null {
  if (canvasMeasure) {
    return canvasMeasure;
  }

  const created = createCanvasMeasure();
  if (created) {
    canvasMeasure = created;
  }
  return created;
}

function createCanvasMeasure(): ((text: string) => number) | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const root = document.documentElement;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!root || !context) {
    return null;
  }

  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.position = 'absolute';
  probe.style.fontFamily = 'var(--play-chart-axis-label-family)';
  probe.style.fontSize = 'var(--play-chart-axis-label-size)';
  probe.style.fontWeight = String(CHART_TICK_FONT_WEIGHT);
  root.appendChild(probe);
  const computed = getComputedStyle(probe);
  // Copy before detach. The declaration is live and goes blank once the probe is removed.
  const fontSize = computed.fontSize;
  const fontFamily = computed.fontFamily;
  const fontWeight = computed.fontWeight;
  probe.remove();

  if (!fontSize || !fontFamily) {
    return null;
  }

  context.font = `${fontWeight} ${fontSize} ${fontFamily}`;
  return (text: string) => context.measureText(text).width;
}
