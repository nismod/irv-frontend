import type { Meta, StoryObj } from '@storybook/react-vite';

import { StagePanel, StagePanelGrid } from './StagePanelGrid';

function Panel({ title, lines = 2 }: { title: string; lines?: number }) {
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
  component: StagePanelGrid,
  title: 'components/bespoke/stage-dashboard/shell/StagePanelGrid',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof StagePanelGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Wide: two charts share the row and stretch to a shared height. */
export const EqualPair = {
  args: { children: null },
  render: () => (
    <div className="w-[60rem] max-w-full">
      <StagePanelGrid>
        <StagePanel min="26rem" max="48rem">
          <Panel title="Series A" lines={4} />
        </StagePanel>
        <StagePanel min="26rem" max="48rem">
          <Panel title="Series B" lines={8} />
        </StagePanel>
      </StagePanelGrid>
    </div>
  ),
} satisfies Story;

/**
 * Below `STAGE_PANEL_PAIR_MIN` — each panel is full row width even when role
 * max / grow={0} would otherwise leave a jagged column.
 */
export const StackFill = {
  args: { children: null },
  render: () => (
    <div className="w-[40rem] max-w-full">
      <StagePanelGrid>
        <StagePanel min="22rem" max="22rem" grow={0}>
          <Panel title="Profile (max 22rem, grow 0)" lines={3} />
        </StagePanel>
        <StagePanel min="28rem" max="48rem" grow={12}>
          <Panel title="Chart (max 48rem)" lines={5} />
        </StagePanel>
        <StagePanel min="32rem" max="36rem">
          <Panel title="Ranking (max 36rem)" lines={4} />
        </StagePanel>
      </StagePanelGrid>
    </div>
  ),
} satisfies Story;

/** Very narrow host — same full-width stack behaviour. */
export const Narrow = {
  args: { children: null },
  render: () => (
    <div className="w-72">
      <StagePanelGrid>
        <StagePanel min="26rem">
          <Panel title="Series A" />
        </StagePanel>
        <StagePanel min="26rem">
          <Panel title="Series B" />
        </StagePanel>
      </StagePanelGrid>
    </div>
  ),
} satisfies Story;
