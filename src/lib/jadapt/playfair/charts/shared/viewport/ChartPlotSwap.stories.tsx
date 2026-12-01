import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '@/lib/mukhda/components/shadcn/button';

import { ChartPlotSwap } from './ChartPlotSwap';

const meta = {
  component: ChartPlotSwap,
  title: 'charts/shared/viewport/ChartPlotSwap',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    a: { control: false },
    b: { control: false },
  },
} satisfies Meta<typeof ChartPlotSwap>;

export default meta;
type Story = StoryObj<typeof meta>;

function Placeholder({ label, rows, tone }: { label: string; rows: number; tone: 'a' | 'b' }) {
  return (
    <div
      className={
        tone === 'a'
          ? 'w-full rounded-md border border-border bg-muted/40 p-3'
          : 'w-full rounded-md border border-border bg-muted/20 p-3'
      }
    >
      <p className="text-sm font-medium">{label}</p>
      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
        {Array.from({ length: rows }, (_, index) => (
          <li key={index}>Row {index + 1}</li>
        ))}
      </ul>
    </div>
  );
}

/** Toggle between unequal heights — inactive stays mounted with real width. */
export const Toggle = {
  // Required by StoryObj; render owns interactive `active` and slot nodes.
  args: {
    active: 'a',
    a: null,
    b: null,
  },
  render: function Toggle() {
    const [active, setActive] = useState<'a' | 'b'>('a');

    return (
      <div className="flex w-full max-w-md flex-col gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => setActive((value) => (value === 'a' ? 'b' : 'a'))}
        >
          Show {active === 'a' ? 'B' : 'A'}
        </Button>
        <ChartPlotSwap
          active={active}
          a={<Placeholder label="Slot A (short)" rows={3} tone="a" />}
          b={<Placeholder label="Slot B (tall)" rows={8} tone="b" />}
        />
      </div>
    );
  },
} satisfies Story;
