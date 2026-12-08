import { describe, expect, it } from 'vitest';

import { placeCursorTooltip } from './placeCursorTooltip';

const pointer = { left: 100, top: 100 };
const offset = { x: 8, y: 8 };
const size = { width: 80, height: 40 };

describe('placeCursorTooltip', () => {
  it('returns pointer + offset when size or bounds are missing', () => {
    expect(
      placeCursorTooltip({
        pointer,
        offset,
        tooltipSize: null,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
      }),
    ).toEqual({ left: 108, top: 108 });

    expect(
      placeCursorTooltip({
        pointer,
        offset,
        tooltipSize: size,
        bounds: null,
      }),
    ).toEqual({ left: 108, top: 108 });
  });

  it('places below-right when that side fits (default preferences)', () => {
    expect(
      placeCursorTooltip({
        pointer,
        offset,
        tooltipSize: size,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
      }),
    ).toEqual({ left: 108, top: 108 });
  });

  it('flips above when prefer-below overhangs more than above', () => {
    // Pointer near bottom; below would clip harder than above.
    expect(
      placeCursorTooltip({
        pointer: { left: 100, top: 280 },
        offset,
        tooltipSize: size,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
        verticalPreference: 'below',
      }),
    ).toEqual({ left: 108, top: 232 });
  });

  it('keeps above when prefer-above fits', () => {
    expect(
      placeCursorTooltip({
        pointer: { left: 100, top: 120 },
        offset,
        tooltipSize: size,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
        verticalPreference: 'above',
      }),
    ).toEqual({ left: 108, top: 72 });
  });

  it('flips left when prefer-right overhangs more than left', () => {
    expect(
      placeCursorTooltip({
        pointer: { left: 360, top: 100 },
        offset,
        tooltipSize: size,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
        horizontalPreference: 'right',
      }),
    ).toEqual({ left: 272, top: 108 });
  });

  it('places left when horizontalPreference is left and that side fits', () => {
    expect(
      placeCursorTooltip({
        pointer: { left: 200, top: 100 },
        offset,
        tooltipSize: size,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
        horizontalPreference: 'left',
      }),
    ).toEqual({ left: 112, top: 108 });
  });

  it('auto prefers the side with more free room', () => {
    // Pointer in the right half → more free space on the left.
    expect(
      placeCursorTooltip({
        pointer: { left: 300, top: 100 },
        offset,
        tooltipSize: size,
        bounds: { left: 0, top: 0, width: 400, height: 300 },
        horizontalPreference: 'auto',
      }),
    ).toEqual({ left: 212, top: 108 });
  });
});
