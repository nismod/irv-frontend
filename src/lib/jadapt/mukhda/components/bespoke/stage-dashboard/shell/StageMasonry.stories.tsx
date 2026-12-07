import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { StageMasonry } from './StageMasonry';

function Placeholder({ title, heightPx }: { title: string; heightPx: number }) {
  return (
    <div
      className="bg-(--muk-foreground-panel-inset-bg) p-(--muk-padding-comfortable)"
      style={{ minHeight: heightPx }}
    >
      <div className="font-medium">{title}</div>
      <p className="text-sm opacity-70">{heightPx}px placeholder</p>
    </div>
  );
}

/** Bumps on every StatefulHeightTile mount — remount after repack would show >1. */
let statefulTileMountGeneration = 0;

/**
 * Local-state tile that changes height — stands in for Share|Compare.
 * `mounts` stays 1 across repack when StageMasonry keeps stable siblings.
 */
function StatefulHeightTile({ title }: { title: string }) {
  const [tall, setTall] = useState(false);
  const [mounts] = useState(() => {
    statefulTileMountGeneration += 1;
    return statefulTileMountGeneration;
  });

  return (
    <div
      className="bg-(--muk-foreground-panel-inset-bg) p-(--muk-padding-comfortable)"
      style={{ minHeight: tall ? 900 : 280 }}
    >
      <div className="font-medium">{title}</div>
      <p className="text-sm opacity-70">
        {tall ? 'tall (Compare)' : 'short (Share)'} · mounts={mounts}
      </p>
      <button type="button" className="mt-2 underline" onClick={() => setTall((value) => !value)}>
        Toggle height
      </button>
    </div>
  );
}

const meta = {
  component: StageMasonry,
  title: 'components/bespoke/stage-dashboard/shell/StageMasonry',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    items: { control: false },
  },
} satisfies Meta<typeof StageMasonry>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Wide host, mixed heights: two short composition panels stack; tall ranking
 * stands alone — height-aware pack, not authored round-robin.
 */
export const MixedHeightsWide = {
  args: {
    items: [],
    minColumnRem: 28,
    maxColumns: 3,
  },
  render: () => (
    <div className="w-[60rem] max-w-full">
      <StageMasonry
        minColumnRem={28}
        maxColumns={3}
        items={[
          {
            id: 'age',
            node: <Placeholder title="Age" heightPx={280} />,
          },
          {
            id: 'sex',
            node: <Placeholder title="Sex" heightPx={220} />,
          },
          {
            id: 'ranking',
            node: <Placeholder title="Ranking (tall)" heightPx={720} />,
          },
        ]}
      />
    </div>
  ),
} satisfies Story;

/** Equal-height tiles open one column each when width allows three. */
export const EqualHeightsThree = {
  args: {
    items: [],
    minColumnRem: 28,
    maxColumns: 3,
  },
  render: () => (
    <div className="w-[60rem] max-w-full">
      <StageMasonry
        minColumnRem={28}
        maxColumns={3}
        items={[
          { id: 'a', node: <Placeholder title="A" heightPx={320} /> },
          { id: 'b', node: <Placeholder title="B" heightPx={320} /> },
          { id: 'c', node: <Placeholder title="C" heightPx={320} /> },
        ]}
      />
    </div>
  ),
} satisfies Story;

/** Narrow host collapses to a single stack regardless of tile heights. */
export const NarrowSingleColumn = {
  args: {
    items: [],
    minColumnRem: 28,
    maxColumns: 3,
  },
  render: () => (
    <div className="w-[24rem] max-w-full">
      <StageMasonry
        minColumnRem={28}
        maxColumns={3}
        items={[
          { id: 'a', node: <Placeholder title="A" heightPx={200} /> },
          { id: 'b', node: <Placeholder title="B" heightPx={400} /> },
          { id: 'c', node: <Placeholder title="C" heightPx={200} /> },
        ]}
      />
    </div>
  ),
} satisfies Story;

/**
 * Intermediate (~2-column) host: toggle Age taller so packing reassigns
 * columns. Local toggle state and mounts=1 must survive — the remount bug
 * that used to flash Share|Compare back to doughnut.
 */
export const IntermediateStatefulRepack = {
  args: {
    items: [],
    minColumnRem: 28,
    maxColumns: 3,
  },
  render: () => (
    <div className="w-[40rem] max-w-full">
      <StageMasonry
        minColumnRem={18}
        maxColumns={2}
        maxColumnRem={48}
        items={[
          { id: 'age', node: <StatefulHeightTile title="Age" /> },
          {
            id: 'sex',
            node: <Placeholder title="Sex" heightPx={220} />,
          },
          {
            id: 'ranking',
            node: <Placeholder title="Ranking (tall)" heightPx={720} />,
          },
        ]}
      />
    </div>
  ),
} satisfies Story;
