import { chartAxisTickLabelProps } from '@/lib/playfair/charts/theme/chartStyleRecipes';

/**
 * Stroke for the equality diagonal. The chart path and the legend swatch
 * both read this so the dash on the plot matches the mark in the legend.
 */
export function lorenzEqualityLineStyle() {
  return {
    stroke: chartAxisTickLabelProps().fill,
    strokeWidth: 1.5,
    strokeDasharray: '4,4',
  };
}
