import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  computeStageMasonryLayout,
  packStageMasonryColumns,
  stageMasonryColumnCount,
  stageMasonryLayoutsEqual,
  stageMasonryPacksEqual,
} from './stageMasonryPack';

describe('stageMasonryColumnCount', () => {
  it('caps by tile count so empty tracks never open', () => {
    assert.equal(
      stageMasonryColumnCount({
        widthPx: 2000,
        tileCount: 2,
        minColumnPx: 448,
        maxColumns: 3,
      }),
      2,
    );
  });

  it('caps by width at the min column size', () => {
    assert.equal(
      stageMasonryColumnCount({
        widthPx: 900,
        tileCount: 5,
        minColumnPx: 448,
        maxColumns: 3,
      }),
      2,
    );
  });

  it('never exceeds maxColumns', () => {
    assert.equal(
      stageMasonryColumnCount({
        widthPx: 5000,
        tileCount: 10,
        minColumnPx: 200,
        maxColumns: 3,
      }),
      3,
    );
  });

  it('returns 1 for non-finite or empty inputs', () => {
    assert.equal(
      stageMasonryColumnCount({
        widthPx: 0,
        tileCount: 3,
        minColumnPx: 448,
        maxColumns: 3,
      }),
      1,
    );
  });
});

describe('packStageMasonryColumns', () => {
  it('stacks two shorts beside one tall when N is 2', () => {
    const packed = packStageMasonryColumns({
      columnCount: 2,
      items: [
        { id: 'age', heightPx: 400, authoredIndex: 0 },
        { id: 'sex', heightPx: 300, authoredIndex: 1 },
        { id: 'ranking', heightPx: 900, authoredIndex: 2 },
      ],
    });

    assert.deepEqual(packed, [['age', 'sex'], ['ranking']]);
  });

  it('places three equal-height items one per column when N is 3', () => {
    const packed = packStageMasonryColumns({
      columnCount: 3,
      items: [
        { id: 'a', heightPx: 400, authoredIndex: 0 },
        { id: 'b', heightPx: 400, authoredIndex: 1 },
        { id: 'c', heightPx: 400, authoredIndex: 2 },
      ],
    });

    assert.deepEqual(packed, [['a'], ['b'], ['c']]);
  });

  it('never opens more columns than items', () => {
    const packed = packStageMasonryColumns({
      columnCount: 3,
      items: [
        { id: 'only', heightPx: 200, authoredIndex: 0 },
        { id: 'two', heightPx: 200, authoredIndex: 1 },
      ],
    });

    assert.equal(packed.length, 2);
    assert.deepEqual(packed.flat().sort(), ['only', 'two'].sort());
  });

  it('spreads unknown zero heights across columns like equals', () => {
    const packed = packStageMasonryColumns({
      columnCount: 3,
      items: [
        { id: 'a', heightPx: 0, authoredIndex: 0 },
        { id: 'b', heightPx: 0, authoredIndex: 1 },
        { id: 'c', heightPx: 0, authoredIndex: 2 },
      ],
    });

    assert.deepEqual(packed, [['a'], ['b'], ['c']]);
  });
});

describe('stageMasonryPacksEqual', () => {
  it('detects identical packs', () => {
    assert.equal(stageMasonryPacksEqual([['a', 'b'], ['c']], [['a', 'b'], ['c']]), true);
  });

  it('detects different assignment', () => {
    assert.equal(stageMasonryPacksEqual([['a'], ['b']], [['a', 'b']]), false);
  });
});

describe('computeStageMasonryLayout', () => {
  it('stacks two shorts beside one tall with gap and host height', () => {
    const columns = [['age', 'sex'], ['ranking']];
    const heightsById = new Map([
      ['age', 400],
      ['sex', 300],
      ['ranking', 900],
    ]);
    const layout = computeStageMasonryLayout({
      columns,
      heightsById,
      hostWidthPx: 800,
      gapPx: 12,
    });

    // (800 - 12) / 2 = 394
    assert.equal(layout.columnWidthPx, 394);
    assert.deepEqual(layout.placements, [
      { id: 'age', leftPx: 0, topPx: 0, widthPx: 394 },
      { id: 'sex', leftPx: 0, topPx: 412, widthPx: 394 },
      { id: 'ranking', leftPx: 406, topPx: 0, widthPx: 394 },
    ]);
    // ranking alone is taller than age+gap+sex (400+12+300 = 712)
    assert.equal(layout.hostHeightPx, 900);
  });

  it('caps column width and leaves trailing host space unused', () => {
    const layout = computeStageMasonryLayout({
      columns: [['only']],
      heightsById: new Map([['only', 200]]),
      hostWidthPx: 1200,
      gapPx: 12,
      maxColumnWidthPx: 480,
    });

    assert.equal(layout.columnWidthPx, 480);
    assert.equal(layout.placements[0]?.widthPx, 480);
    assert.equal(layout.placements[0]?.leftPx, 0);
  });

  it('returns empty layout for empty columns', () => {
    const layout = computeStageMasonryLayout({
      columns: [],
      heightsById: new Map(),
      hostWidthPx: 800,
      gapPx: 12,
    });
    assert.deepEqual(layout, {
      placements: [],
      hostHeightPx: 0,
      columnWidthPx: 0,
    });
  });
});

describe('stageMasonryLayoutsEqual', () => {
  it('detects identical layouts', () => {
    const a = computeStageMasonryLayout({
      columns: [['a'], ['b']],
      heightsById: new Map([
        ['a', 100],
        ['b', 100],
      ]),
      hostWidthPx: 500,
      gapPx: 10,
    });
    const b = computeStageMasonryLayout({
      columns: [['a'], ['b']],
      heightsById: new Map([
        ['a', 100],
        ['b', 100],
      ]),
      hostWidthPx: 500,
      gapPx: 10,
    });
    assert.equal(stageMasonryLayoutsEqual(a, b), true);
  });

  it('detects geometry changes', () => {
    const a = computeStageMasonryLayout({
      columns: [['a']],
      heightsById: new Map([['a', 100]]),
      hostWidthPx: 400,
      gapPx: 10,
    });
    const b = computeStageMasonryLayout({
      columns: [['a']],
      heightsById: new Map([['a', 200]]),
      hostWidthPx: 400,
      gapPx: 10,
    });
    assert.equal(stageMasonryLayoutsEqual(a, b), false);
  });
});

/**
 * Regression lock for the intermediate-width Share|Compare flash: a height
 * change that reassigns columns must still produce a flat placement set for
 * the same ids. The React host maps `items` in authored order (stable
 * siblings); packing only feeds left/top — never reparents.
 */
describe('stable identity under pack reassignment', () => {
  it('keeps the same placement ids when N=2 reassigns after a height jump', () => {
    const authored = [
      { id: 'age', authoredIndex: 0 },
      { id: 'sex', authoredIndex: 1 },
      { id: 'ranking', authoredIndex: 2 },
    ] as const;

    const packWithHeights = (heights: ReadonlyMap<string, number>) =>
      packStageMasonryColumns({
        columnCount: 2,
        items: authored.map((item) => ({
          id: item.id,
          authoredIndex: item.authoredIndex,
          heightPx: heights.get(item.id) ?? 0,
        })),
      });

    const shareHeights = new Map([
      ['age', 280],
      ['sex', 220],
      ['ranking', 720],
    ]);
    const compareHeights = new Map([
      ['age', 900],
      ['sex', 220],
      ['ranking', 720],
    ]);

    const packShare = packWithHeights(shareHeights);
    const packCompare = packWithHeights(compareHeights);

    // Height jump must actually reassign (the remount trigger in the old tree).
    assert.deepEqual(packShare, [['age', 'sex'], ['ranking']]);
    assert.deepEqual(packCompare, [['age'], ['sex', 'ranking']]);
    assert.equal(stageMasonryPacksEqual(packShare, packCompare), false);

    const layoutShare = computeStageMasonryLayout({
      columns: packShare,
      heightsById: shareHeights,
      hostWidthPx: 800,
      gapPx: 12,
    });
    const layoutCompare = computeStageMasonryLayout({
      columns: packCompare,
      heightsById: compareHeights,
      hostWidthPx: 800,
      gapPx: 12,
    });

    const ids = (layout: { placements: readonly { id: string }[] }) =>
      [...layout.placements.map((p) => p.id)].sort();

    assert.deepEqual(ids(layoutShare), ['age', 'ranking', 'sex']);
    assert.deepEqual(ids(layoutCompare), ['age', 'ranking', 'sex']);
    // Authored render order is independent of pack — component iterates `items`.
    assert.deepEqual(
      authored.map((item) => item.id),
      ['age', 'sex', 'ranking'],
    );
  });
});
