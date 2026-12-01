import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { CursorTooltip } from './CursorTooltip';
import { CursorTooltipShell } from './CursorTooltipShell';

const meta = {
  title: 'components/bespoke/tooltip/cursor/CursorTooltip',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const FollowsPointer: Story = {
  render: function FollowsPointerStory() {
    const [position, setPosition] = useState<{
      left: number;
      top: number;
    } | null>(null);

    return (
      <div
        className="relative h-48 w-full max-w-md border border-dashed border-border bg-muted/20"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setPosition({
            left: event.clientX - rect.left,
            top: event.clientY - rect.top,
          });
        }}
        onMouseLeave={() => setPosition(null)}
      >
        <TypeText
          as="p"
          step="body"
          emphasis="muted"
          className="absolute inset-0 flex items-center justify-center p-4 text-center"
        >
          Move the pointer inside this box
        </TypeText>
        <CursorTooltip position={position}>
          <CursorTooltipShell>
            <TypeText as="span" step="meta">
              Hover readout
            </TypeText>
          </CursorTooltipShell>
        </CursorTooltip>
      </div>
    );
  },
};

export const HiddenWhenNull: Story = {
  render: () => (
    <CursorTooltip position={null}>
      <CursorTooltipShell>
        <TypeText as="span" step="meta">
          Should not render
        </TypeText>
      </CursorTooltipShell>
    </CursorTooltip>
  ),
};

/** Flip against a hole; near edges the card may overhang the dashed box. */
export const FlipsNearBounds: Story = {
  render: function FlipsNearBoundsStory() {
    const [position, setPosition] = useState<{
      left: number;
      top: number;
    } | null>(null);
    const hole = { left: 48, top: 32, width: 280, height: 160 };

    return (
      <div
        className="relative h-64 w-full max-w-lg border border-dashed border-border bg-muted/20"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setPosition({
            left: event.clientX - rect.left,
            top: event.clientY - rect.top,
          });
        }}
        onMouseLeave={() => setPosition(null)}
      >
        <div
          className="pointer-events-none absolute border border-dashed border-foreground/40"
          style={{
            left: hole.left,
            top: hole.top,
            width: hole.width,
            height: hole.height,
          }}
        />
        <TypeText
          as="p"
          step="body"
          emphasis="muted"
          className="absolute inset-0 flex items-center justify-center p-4 text-center"
        >
          Move near the hole edges — the readout flips (may overhang the box)
        </TypeText>
        <CursorTooltip position={position} bounds={hole}>
          <CursorTooltipShell>
            <TypeText as="span" step="meta">
              Bounds-aware readout
            </TypeText>
          </CursorTooltipShell>
        </CursorTooltip>
      </div>
    );
  },
};
