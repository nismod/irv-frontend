import type { Meta, StoryObj } from '@storybook/react-vite';

import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';
import {
  storyDetailCalloutMetrics,
  storyDetailCalloutTitle,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/slotFrameStoryFixtures';

import { DetailCallout } from './DetailCallout';
import { DetailCalloutFields, DetailCalloutMetrics } from './detailCalloutBodies';

const meta = {
  component: DetailCallout,
  title: 'components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/DetailCallout',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['leading', 'children', 'footer', 'onClose'],
    },
  },
} satisfies Meta<typeof DetailCallout>;

export default meta;
type Story = StoryObj<typeof meta>;

const leadingSwatch = (
  <span
    className="block size-2.5 rounded-full"
    style={{ background: 'oklch(0.65 0.12 200)' }}
    aria-hidden
  />
);

/** Title, subtitle, and metric rows. */
export const Metric = {
  render: () => (
    <DetailCallout
      title={storyDetailCalloutTitle.title}
      subtitle={storyDetailCalloutTitle.subtitle}
    >
      <DetailCalloutMetrics
        rows={[
          {
            value: '128',
            label: 'Primary metric',
            caption: '12.4% of 1,024 units',
          },
        ]}
      />
    </DetailCallout>
  ),
} as unknown as Story;

/** Metric card with close in the header corner. */
export const Pinned = {
  render: () => (
    <DetailCallout
      title={storyDetailCalloutTitle.title}
      subtitle={storyDetailCalloutTitle.subtitle}
      showClose
      onClose={() => undefined}
    >
      <DetailCalloutMetrics rows={[...storyDetailCalloutMetrics]} />
    </DetailCallout>
  ),
} as unknown as Story;

/** Swatch, label:value rows, and a footer action. */
export const Fields = {
  render: () => (
    <DetailCallout
      title="North site"
      leading={leadingSwatch}
      showClose
      onClose={() => undefined}
      footer={<TextLink onClick={() => undefined}>Open pane</TextLink>}
    >
      <DetailCalloutFields
        rows={[
          { label: 'Code', value: 'NW-12' },
          { label: 'Kind', value: 'Warehouse' },
        ]}
      />
    </DetailCallout>
  ),
} as unknown as Story;

/** Title and close only — no body. */
export const HeaderOnly = {
  render: () => (
    <DetailCallout title={storyDetailCalloutTitle.title} showClose onClose={() => undefined} />
  ),
} as unknown as Story;
