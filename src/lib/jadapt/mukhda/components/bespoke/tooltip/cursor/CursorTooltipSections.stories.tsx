import type { Meta, StoryObj } from '@storybook/react-vite';

import { CursorTooltipReadout } from './CursorTooltipReadout';
import { CursorTooltipSections } from './CursorTooltipSections';

const meta = {
  component: CursorTooltipSections,
  title: 'components/bespoke/tooltip/cursor/CursorTooltipSections',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['className'],
    },
  },
  argTypes: {
    sections: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof CursorTooltipSections>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Card title plus two readout rows — stacked with gap, same as chart hover. */
export const TitleAndReadouts: Story = {
  args: {
    title: 'Nairobi',
    sections: [
      {
        key: 'population',
        content: (
          <CursorTooltipReadout
            title="Population"
            swatch={{ color: 'oklch(0.55 0.12 250)', geometry: 'diamond' }}
            value="12,345"
          />
        ),
      },
      {
        key: 'hdi',
        content: (
          <CursorTooltipReadout
            title="Human Development Index"
            swatch={{ color: 'oklch(0.62 0.14 145)', geometry: 'chip' }}
            value="0.72"
          />
        ),
      },
    ],
  },
};

/** Title only — subject with no readout rows. */
export const TitleOnly: Story = {
  args: {
    title: 'Nairobi',
  },
};

/** Single place title + one choropleth readout (National map hover shape). */
export const TitleAndReadout: Story = {
  args: {
    title: 'Maputo City',
    sections: [
      {
        key: 'depth',
        content: (
          <CursorTooltipReadout
            title="Mean Flood Depth"
            swatch={{ color: 'oklch(0.55 0.12 250)', geometry: 'diamond' }}
            value="1.2 m"
          />
        ),
      },
    ],
  },
};

/** Readouts without a card title. */
export const ReadoutsOnly: Story = {
  args: {
    sections: [
      {
        key: 'hdi',
        content: (
          <CursorTooltipReadout
            title="Human Development Index"
            swatch={{ color: 'oklch(0.62 0.14 145)', geometry: 'chip' }}
            value="0.72"
          />
        ),
      },
    ],
  },
};
