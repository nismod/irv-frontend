import { describe, expect, it } from 'vitest';

import { layoutDoughnutArcs } from './layoutDoughnutArcs';
import type { DoughnutPaintSegment } from './prepareDoughnutArcs';

const TAU = Math.PI * 2;

function paint(segments: readonly { id: string; value: number }[]): DoughnutPaintSegment[] {
  return segments.map((segment) => ({
    id: segment.id,
    label: segment.id,
    value: segment.value,
    color: '#000',
  }));
}

/** Painted span for one arc (end − start − pad), matching d3 path inset. */
function paintedSpan(arc: { startAngle: number; endAngle: number; padAngle: number }): number {
  return arc.endAngle - arc.startAngle - arc.padAngle;
}

describe('layoutDoughnutArcs', () => {
  it('returns no arcs for an empty paint list', () => {
    expect(layoutDoughnutArcs([], { padAngle: 0, minAngle: 0.05 })).toEqual([]);
  });

  it('preserves caller order and true segment values', () => {
    const arcs = layoutDoughnutArcs(
      paint([
        { id: 'a', value: 1 },
        { id: 'b', value: 2 },
        { id: 'c', value: 3 },
      ]),
      { padAngle: 0, minAngle: 0 },
    );

    expect(arcs.map((arc) => arc.data.id)).toEqual(['a', 'b', 'c']);
    expect(arcs.map((arc) => arc.value)).toEqual([1, 2, 3]);
  });

  it('closes the ring with contiguous angles', () => {
    const arcs = layoutDoughnutArcs(
      paint([
        { id: 'a', value: 10 },
        { id: 'b', value: 20 },
        { id: 'c', value: 30 },
      ]),
      { padAngle: 0.02, minAngle: 0.05 },
    );

    expect(arcs[0]!.startAngle).toBe(0);
    for (let i = 1; i < arcs.length; i += 1) {
      expect(Math.abs(arcs[i]!.startAngle - arcs[i - 1]!.endAngle) < 1e-12).toBeTruthy();
    }
    expect(Math.abs(arcs.at(-1)!.endAngle - TAU) < 1e-12).toBeTruthy();
  });

  it('floors tiny shares to minAngle when pad is zero', () => {
    const minAngle = 0.05;
    const arcs = layoutDoughnutArcs(
      paint([
        { id: 'rural', value: 980 },
        { id: 'town', value: 15 },
        { id: 'city', value: 5 },
      ]),
      { padAngle: 0, minAngle },
    );

    const city = arcs.find((arc) => arc.data.id === 'city')!;
    const town = arcs.find((arc) => arc.data.id === 'town')!;
    expect(paintedSpan(city) + 1e-12 >= minAngle).toBeTruthy();
    expect(paintedSpan(town) + 1e-12 >= minAngle).toBeTruthy();
    expect(city.value).toBe(5);
    expect(town.value).toBe(15);
  });

  it('keeps painted spans at least minAngle after pad', () => {
    const minAngle = 0.05;
    const padAngle = 0.02;
    const arcs = layoutDoughnutArcs(
      paint([
        { id: 'rural', value: 980 },
        { id: 'town', value: 15 },
        { id: 'city', value: 5 },
      ]),
      { padAngle, minAngle },
    );

    for (const arc of arcs) {
      expect(paintedSpan(arc) + 1e-12 >= minAngle).toBeTruthy();
      expect(arc.padAngle).toBe(padAngle);
    }
  });

  it('scales the floor down when n · minAngle exceeds available span', () => {
    const arcs = layoutDoughnutArcs(
      paint([
        { id: 'a', value: 1 },
        { id: 'b', value: 1 },
        { id: 'c', value: 1 },
      ]),
      { padAngle: 0, minAngle: TAU },
    );

    const spans = arcs.map(paintedSpan);
    const expected = TAU / 3;
    for (const span of spans) {
      expect(Math.abs(span - expected) < 1e-12).toBeTruthy();
    }
  });
});
