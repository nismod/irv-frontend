import type { Meta, StoryObj } from '@storybook/react-vite';

import { StageMosaic } from './StageMosaic';

function TileCard({ title, lines = 2 }: { title: string; lines?: number }) {
  return (
    <div className="bg-(--muk-foreground-panel-inset-bg) p-(--muk-padding-comfortable)">
      <div className="font-medium">{title}</div>
      {Array.from({ length: lines }, (_, i) => (
        <p key={i} className="text-sm opacity-70">
          Sample body line {i + 1}
        </p>
      ))}
    </div>
  );
}

const meta = {
  component: StageMosaic,
  title: 'components/bespoke/stage-dashboard/shell/StageMosaic',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    tiles: { control: false },
  },
} satisfies Meta<typeof StageMosaic>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Wide: metrics (`span: 2`) beside a taller chart (`span: 4`); footer full-row.
 */
export const WideWeightedPair = {
  args: { tiles: [] },
  render: () => (
    <div className="w-[56rem] max-w-full">
      <StageMosaic
        tiles={[
          {
            id: 'metrics',
            span: 2,
            children: <TileCard title="Metrics" lines={3} />,
          },
          {
            id: 'chart',
            span: 4,
            children: <TileCard title="Chart" lines={8} />,
          },
          {
            id: 'footer',
            span: 'full',
            children: <TileCard title="Full-width footer" lines={4} />,
          },
        ]}
      />
    </div>
  ),
} satisfies Story;

/**
 * Wide: two peers at default half-span (`3` of 6) share the row equally.
 */
export const WideEqualPeers = {
  args: { tiles: [] },
  render: () => (
    <div className="w-[56rem] max-w-full">
      <StageMosaic
        tiles={[
          {
            id: 'left',
            children: <TileCard title="Peer A" lines={5} />,
          },
          {
            id: 'right',
            children: <TileCard title="Peer B" lines={5} />,
          },
        ]}
      />
    </div>
  ),
} satisfies Story;

/** Below the wide breakpoint every tile stacks full-width. */
export const NarrowStack = {
  args: { tiles: [] },
  render: () => (
    <div className="w-80">
      <StageMosaic
        tiles={[
          {
            id: 'metrics',
            span: 2,
            children: <TileCard title="Metrics" lines={3} />,
          },
          {
            id: 'chart',
            span: 4,
            children: <TileCard title="Chart" lines={6} />,
          },
          {
            id: 'footer',
            span: 'full',
            children: <TileCard title="Footer" lines={3} />,
          },
        ]}
      />
    </div>
  ),
} satisfies Story;

/**
 * Short peer beside a tall ranking-like tile — both stay content-height;
 * expand/collapse of the tall tile must not reflow the short peer.
 */
export const RankingBesideShortPeer = {
  args: { tiles: [] },
  render: () => (
    <div className="w-[56rem] max-w-full">
      <StageMosaic
        tiles={[
          {
            id: 'short',
            children: <TileCard title="Short chart" lines={2} />,
          },
          {
            id: 'ranking',
            children: <TileCard title="Tall ranking" lines={14} />,
          },
        ]}
      />
    </div>
  ),
} satisfies Story;
