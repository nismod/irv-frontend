import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType } from 'react';

import type { RankingDirection } from '@/lib/playfair/charts/band/bar/buildRankedBarItems';
import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { RankedBarSortCaption } from '@/lib/playfair/charts/band/bar/RankedBarSortButton';
import { RankedMixCaption } from '@/lib/playfair/charts/band/bar/RankedMixCaption';

import { ChartViewCaption } from './ChartViewCaption';

const meta = {
  component: ChartViewCaption as ComponentType,
  title: 'charts/shared/ChartViewCaption',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MarkToggle = {
  render: function MarkToggle() {
    const [bars, setBars] = useState(false);
    return (
      <ChartViewCaption>
        <CompositionMarkCaption
          label={bars ? 'Compare' : 'Share'}
          ariaLabel={bars ? 'Show share' : 'Show compare'}
          pressed={bars}
          onClick={() => setBars((value) => !value)}
        />
      </ChartViewCaption>
    );
  },
} satisfies Story;

export const SortAndMix = {
  render: function SortAndMix() {
    const [direction, setDirection] = useState<RankingDirection>('highest');
    const [mix, setMix] = useState(false);
    return (
      <ChartViewCaption>
        <RankedBarSortCaption
          sortCopy={{
            label: direction === 'highest' ? 'Highest' : 'Lowest',
            ariaLabel: direction === 'highest' ? 'Sort lowest first' : 'Sort highest first',
          }}
          direction={direction}
          onDirectionChange={setDirection}
          leading={
            <RankedMixCaption
              label={mix ? 'Mix' : 'Size'}
              ariaLabel={mix ? 'Show size' : 'Show mix'}
              pressed={mix}
              onClick={() => setMix((value) => !value)}
            />
          }
        />
      </ChartViewCaption>
    );
  },
} satisfies Story;
