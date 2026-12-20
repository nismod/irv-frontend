import type { Meta, StoryObj } from '@storybook/react-vite';

import { SiteFooter } from './SiteFooter';
import {
  storyFooterChrome,
  storyFooterWideColumns,
  storySponsorsMany,
  storySponsorsOne,
  storySponsorsThree,
} from './storySponsorFixtures';

const meta = {
  component: SiteFooter,
  title: 'components/bespoke/site/footer/SiteFooter',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    legal: '© 2026 Example Research Lab',
  },
};

/** Columns only — docs footer without sponsors. */
export const WithColumns: Story = {
  args: {
    ...storyFooterChrome,
  },
};

/**
 * Content-driven wrap: marks flush-end beside columns when they fit; when
 * the cluster drops to its own row it is centered (resize to check).
 */
export const OneSponsor: Story = {
  args: {
    sponsors: storySponsorsOne,
    ...storyFooterChrome,
  },
};

/** Typical multi-institution footer — same wrap behaviour as OneSponsor. */
export const ThreeSponsors: Story = {
  args: {
    sponsors: storySponsorsThree,
    ...storyFooterChrome,
  },
};

/**
 * Four link columns + three marks — marks drop when they cannot sit beside
 * the column row; columns wrap from available width (no horizontal overflow).
 */
export const WideColumns: Story = {
  args: {
    sponsors: storySponsorsThree,
    ...storyFooterWideColumns,
  },
};

/**
 * Many marks — cluster drops first; if still tight, marks wrap inside the
 * cluster rather than overflowing. Columns wrap the same way when the
 * unwrapped row cannot fit.
 */
export const ManySponsors: Story = {
  args: {
    sponsors: storySponsorsMany,
    ...storyFooterChrome,
  },
};

/** Sponsors alone — centered branding row (no left columns). */
export const SponsorsOnly: Story = {
  args: {
    sponsors: storySponsorsThree,
    legal: storyFooterChrome.legal,
  },
};
