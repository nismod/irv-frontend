import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { SignedDelta } from './SignedDelta';
import { StatBlockGrid } from './StatBlockGrid';
import { StatCell } from './StatCell';

const meta = {
  component: StatCell,
  title: 'figure/StatCell',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    value: { control: false },
    delta: { control: false },
    info: { control: false },
    onLabelSelect: { control: false },
    layout: {
      control: 'inline-radio',
      options: ['default', 'inline'],
    },
  },
  args: {
    label: 'Total',
    value: '4,820,000',
    layout: 'default',
  },
} satisfies Meta<typeof StatCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ValuesOnly = {
  render: () => (
    <StatBlockGrid>
      <StatCell label="Total" value="4,820,000" />
      <StatCell label="Share" value="12.4%" />
      <StatCell label="Count" value="47" />
    </StatBlockGrid>
  ),
} satisfies Story;

export const WithInfo = {
  render: () => (
    <StatBlockGrid>
      <StatCell label="Share" info="Share of the selected total." value="12.4%" />
    </StatBlockGrid>
  ),
} satisfies Story;

export const WithSignedDelta = {
  render: () => (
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
  ),
} satisfies Story;

/** Word unit matches figure weight; `$` / `%` stay inside `value`. */
export const WithUnit = {
  render: () => (
    <StatBlockGrid>
      <StatCell label="All" value="1,240" unit="km²" />
      <StatCell label="Fast Retreating" value="0" unit="km²" emphasized />
      <StatCell label="Biodiversity Benefit Index" value="12.3" />
      <StatCell label="Implementation Cost" value="$5.0M" />
    </StatBlockGrid>
  ),
} satisfies Story;

/**
 * Unit at figure weight; muted `delta` for secondary context (Facility Count
 * vs Region Rank `of N`).
 */
export const UnitAndMutedDelta = {
  render: () => (
    <StatBlockGrid>
      <StatCell label="Facility Count" value="57" unit="facilities" />
      <StatCell
        label="Region Rank"
        value="127"
        delta={
          <TypeText as="span" step="meta" emphasis="muted" tabular>
            of 156
          </TypeText>
        }
      />
      <StatCell
        label="Working age"
        value="2.4M"
        unit="people"
        delta={
          <TypeText as="span" step="meta" emphasis="muted" tabular>
            48.2%
          </TypeText>
        }
      />
    </StatBlockGrid>
  ),
} satisfies Story;

export const EmptyDelta = {
  render: () => (
    <StatBlockGrid>
      <StatCell label="Total" value="4,820,000" delta={null} />
      <StatCell label="Share" value="12.4%" delta="" />
      <StatCell label="Count" value="47" />
    </StatBlockGrid>
  ),
} satisfies Story;

/**
 * One-line label|figure for sparse chart metrics. Lone `dl` keeps valid
 * definition-list markup without a multi-cell `StatBlockGrid`.
 */
export const Inline = {
  render: () => (
    <dl className="m-0 w-fit">
      <StatCell layout="inline" label="Concentration Index" value="−0.116" />
    </dl>
  ),
} satisfies Story;

export const InlineWithInfo = {
  render: () => (
    <dl className="m-0 w-fit">
      <StatCell
        layout="inline"
        label="Concentration Index"
        info="How average annual flood exposure is distributed across people ranked from lower to higher wealth. Negative values indicate greater concentration among lower-wealth people."
        value="−0.116"
      />
    </dl>
  ),
} satisfies Story;

/** Label clicks own selection; emphasize chrome stays on the selected name. */
export const SelectableLabels = {
  render: function SelectableLabelsStory() {
    const [selected, setSelected] = useState('female');
    const cells = [
      { id: 'total', label: 'Total', value: '4,820,000' },
      { id: 'female', label: 'Female', value: '2,410,000' },
      { id: 'male', label: 'Male', value: '2,410,000' },
    ] as const;

    return (
      <StatBlockGrid>
        {cells.map((cell) => (
          <StatCell
            key={cell.id}
            label={cell.label}
            value={cell.value}
            emphasized={selected === cell.id}
            onLabelSelect={() => setSelected(selected === cell.id ? 'total' : cell.id)}
          />
        ))}
      </StatBlockGrid>
    );
  },
} satisfies Story;
