import type { Color } from '@deck.gl/core';

const RGB = /^rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)(?:\s*,\s*[0-9.]+)?\s*\)$/i;
const HEX6 = /^#([0-9a-f]{6})$/i;
const HEX3 = /^#([0-9a-f]{3})$/i;

function channel(value: number): number {
  return Math.min(255, Math.max(0, Math.round(value)));
}

function fill(red: number, green: number, blue: number, alpha: number): Color {
  return [channel(red), channel(green), channel(blue), channel(alpha)];
}

/**
 * CSS `rgb()`, `rgba()`, `#rrggbb`, or `#rgb` as a deck RGBA color.
 * Source alpha is ignored; the caller passes fill alpha.
 * Returns null when the string is not a supported color.
 */
export function cssColorToDeckColor(color: string, alpha: number): Color | null {
  const normalized = color.trim();
  const rgb = RGB.exec(normalized);
  if (rgb) {
    return fill(Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), alpha);
  }

  const hex6 = HEX6.exec(normalized);
  if (hex6) {
    const hex = hex6[1];
    return fill(
      Number.parseInt(hex.slice(0, 2), 16),
      Number.parseInt(hex.slice(2, 4), 16),
      Number.parseInt(hex.slice(4, 6), 16),
      alpha,
    );
  }

  const hex3 = HEX3.exec(normalized);
  if (hex3) {
    const [red, green, blue] = hex3[1].split('');
    return fill(
      Number.parseInt(red + red, 16),
      Number.parseInt(green + green, 16),
      Number.parseInt(blue + blue, 16),
      alpha,
    );
  }

  return null;
}
