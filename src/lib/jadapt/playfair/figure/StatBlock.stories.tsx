import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowUpDown } from 'lucide-react';
import { useState } from 'react';

import { SegmentedControl } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import { Button } from '@/lib/mukhda/components/shadcn/button';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartViewCaption } from '@/lib/playfair/charts/shared/ChartViewCaption';

import { SignedDelta } from './SignedDelta';
import { StatBlock } from './StatBlock';
import { StatBlockGrid } from './StatBlockGrid';
import { StatCell } from './StatCell';

const meta = {
  component: StatBlock,
  title: 'figure/StatBlock',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    children: { control: false },
    info: { control: false },
    action: { control: false },
    subtitle: { control: false },
    metrics: { control: false },
    view: { control: false },
    selected: { control: false },
    errorDetail: { control: false },
  },
  args: {
    title: 'Summary',
  },
} satisfies Meta<typeof StatBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

function summaryGrid() {
  return (
    <StatBlockGrid>
      <StatCell label="Total" value="4,820,000" />
      <StatCell label="Share" value="12.4%" />
      <StatCell label="Count" value="47" />
    </StatBlockGrid>
  );
}

export const ValuesOnly = {
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;

export const WithInfo = {
  args: {
    info: 'Selected totals.',
  },
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;

export const WithSubtitle = {
  args: {
    subtitle: 'All units in the selection.',
  },
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;

/** Presentation controls under muted context — not jammed into the subtitle. */
export const WithView = {
  render: function WithView(args) {
    const [lowest, setLowest] = useState(false);

    return (
      <StatBlock
        {...args}
        subtitle="All units in the selection."
        view={
          <ChartViewCaption>
            <Button
              variant="ghost"
              className="h-auto cursor-pointer gap-1 rounded-none px-0 py-0 text-[length:var(--muk-type-size-body)] font-normal text-muted-foreground hover:bg-transparent hover:text-foreground active:bg-transparent dark:hover:bg-transparent dark:active:bg-transparent aria-pressed:bg-transparent"
              aria-pressed={lowest}
              aria-label={lowest ? 'Show highest first' : 'Show lowest first'}
              onClick={() => setLowest((value) => !value)}
            >
              {lowest ? 'Lowest first' : 'Highest first'}
              <ArrowUpDown aria-hidden className="size-3.5" />
            </Button>
          </ChartViewCaption>
        }
      >
        {summaryGrid()}
      </StatBlock>
    );
  },
} satisfies Story;

/** Dense header: identity stack + caption stack (View + Selected with dismiss). */
export const WithViewAndSelected = {
  render: function WithViewAndSelected(args) {
    const [lowest, setLowest] = useState(false);
    const [selected, setSelected] = useState('Inhambane');

    return (
      <StatBlock
        {...args}
        subtitle="Mozambique · Admin 1"
        view={
          <ChartViewCaption>
            <Button
              variant="ghost"
              className="h-auto cursor-pointer gap-1 rounded-none px-0 py-0 text-[length:var(--muk-type-size-body)] font-normal text-muted-foreground hover:bg-transparent hover:text-foreground active:bg-transparent dark:hover:bg-transparent dark:active:bg-transparent aria-pressed:bg-transparent"
              aria-pressed={lowest}
              aria-label={lowest ? 'Show highest first' : 'Show lowest first'}
              onClick={() => setLowest((value) => !value)}
            >
              {lowest ? 'Lowest first' : 'Highest first'}
              <ArrowUpDown aria-hidden className="size-3.5" />
            </Button>
          </ChartViewCaption>
        }
        selected={
          <ChartSelectedCaption
            valueLabel={selected}
            valueSuffix=" (#6)"
            onDismiss={selected ? () => setSelected('') : undefined}
          />
        }
      >
        {summaryGrid()}
      </StatBlock>
    );
  },
} satisfies Story;

/**
 * Metrics after subtitle, before View/Selected — national totals and similar
 * readouts that are not presentation controls.
 */
export const WithMetricsAboveView = {
  render: function WithMetricsAboveView(args) {
    const [lowest, setLowest] = useState(false);
    const [selected, setSelected] = useState('Inhambane');

    return (
      <StatBlock
        {...args}
        title="Power Length by Region"
        subtitle="Mozambique · Admin 1"
        metrics={
          <dl className="m-0 w-fit">
            <StatCell
              layout="inline"
              label="Total Power"
              info="The total length of the electricity transmission network in the selected country."
              value="20.28K"
              unit="km"
            />
          </dl>
        }
        view={
          <ChartViewCaption>
            <Button
              variant="ghost"
              className="h-auto cursor-pointer gap-1 rounded-none px-0 py-0 text-[length:var(--muk-type-size-body)] font-normal text-muted-foreground hover:bg-transparent hover:text-foreground active:bg-transparent dark:hover:bg-transparent dark:active:bg-transparent aria-pressed:bg-transparent"
              aria-pressed={lowest}
              aria-label={lowest ? 'Show highest first' : 'Show lowest first'}
              onClick={() => setLowest((value) => !value)}
            >
              {lowest ? 'Lowest first' : 'Highest first'}
              <ArrowUpDown aria-hidden className="size-3.5" />
            </Button>
          </ChartViewCaption>
        }
        selected={
          <ChartSelectedCaption
            valueLabel={selected}
            valueSuffix=" (#6)"
            onDismiss={selected ? () => setSelected('') : undefined}
          />
        }
      >
        {summaryGrid()}
      </StatBlock>
    );
  },
} satisfies Story;

export const WithSignedDelta = {
  render: (args) => (
    <StatBlock {...args}>
      <StatBlockGrid>
        <StatCell
          label="Share"
          value="12.4%"
          delta={<SignedDelta value={2.4} step="micro" suffix=" pp" />}
        />
        <StatCell
          label="Count"
          value="47"
          delta={<SignedDelta value={-1.2} step="micro" suffix="%" />}
        />
      </StatBlockGrid>
    </StatBlock>
  ),
} satisfies Story;

/** Control beside the title+subtitle column — title→subtitle gap stays fixed. */
export const WithAction = {
  render: function WithAction(args) {
    const [view, setView] = useState<'totals' | 'share'>('totals');

    return (
      <StatBlock
        {...args}
        subtitle="All units in the selection."
        action={
          <SegmentedControl<'totals' | 'share'>
            ariaLabel="Summary view"
            size="sm"
            value={view}
            onValueChange={setView}
            options={[
              { id: 'totals', label: 'Totals' },
              { id: 'share', label: 'Share' },
            ]}
          />
        }
      >
        {summaryGrid()}
      </StatBlock>
    );
  },
} satisfies Story;

export const Empty = {
  render: () => <StatBlock />,
} satisfies Story;

export const Busy = {
  args: {
    title: 'Summary',
    busy: true,
  },
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;

export const Error = {
  args: {
    title: 'Summary',
    error: true,
    errorDetail: 'Could not load this layer.',
  },
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;

const LONG_TITLE =
  'National capital stock values disaggregated over gridded building density by administrative unit';

export const BusyLongTitle = {
  args: {
    title: LONG_TITLE,
    busy: true,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;

export const ErrorLongTitle = {
  args: {
    title: LONG_TITLE,
    error: true,
    errorDetail: 'Could not load this layer.',
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: (args) => <StatBlock {...args}>{summaryGrid()}</StatBlock>,
} satisfies Story;
