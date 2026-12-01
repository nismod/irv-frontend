import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download } from 'lucide-react';

import { TextLink } from './TextLink';

const meta = {
  component: TextLink,
  title: 'components/bespoke/link/TextLink',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['internal', 'external'],
    },
    presentation: {
      control: 'select',
      options: ['default', 'reading'],
    },
    openInNewTab: {
      control: 'boolean',
    },
    children: {
      control: 'text',
    },
    href: {
      control: 'text',
    },
    icon: { table: { disable: true } },
    onClick: { table: { disable: true } },
  },
  args: {
    variant: 'internal',
    presentation: 'default',
    openInNewTab: false,
    children: 'View documentation',
    href: '/reference/ui',
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const External = {
  args: {
    variant: 'external',
    children: 'Open dataset',
    href: 'https://example.com/dataset',
  },
} satisfies Story;

/** Same-app route in a new tab. */
export const OpenInNewTab = {
  args: {
    openInNewTab: true,
    children: 'Documentation',
    href: '/guides',
  },
} satisfies Story;

/** Docs / Process prose density — matches `siteProseBodyType`. */
export const Reading = {
  args: {
    presentation: 'reading',
    children: 'Prepare methodology',
    href: '/docs/prepare',
  },
} satisfies Story;

/** Reading density with new-tab mark (Process stage Documentation row). */
export const ReadingOpenInNewTab = {
  args: {
    presentation: 'reading',
    openInNewTab: true,
    children: 'Documentation',
    href: '/docs/prepare',
  },
} satisfies Story;

export const Action = {
  args: {
    children: 'Download CSV',
    icon: Download,
    onClick: () => undefined,
    href: undefined,
    variant: undefined,
    openInNewTab: undefined,
  },
} satisfies Story;

export const Disabled = {
  args: {
    children: 'Download',
    icon: Download,
    disabled: true,
    href: undefined,
    variant: undefined,
    openInNewTab: undefined,
    onClick: undefined,
  },
} satisfies Story;
