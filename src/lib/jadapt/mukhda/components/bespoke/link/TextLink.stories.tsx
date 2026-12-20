import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download } from 'lucide-react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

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
    flow: {
      control: 'select',
      options: ['row', 'inline'],
    },
    openInNewTab: {
      control: 'boolean',
    },
    underline: {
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
    flow: 'row',
    openInNewTab: false,
    underline: false,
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

/** Article / docs prose density — matches `readingProseBodyType`. */
export const Reading = {
  args: {
    presentation: 'reading',
    children: 'Prepare methodology',
    href: '/docs/prepare',
  },
} satisfies Story;

/**
 * A sentence. Underline is opt-in. The internal link uses it because it has
 * no icon. The external link keeps the boxed mark and no line.
 */
export const Inline = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <TypeText as="p" step="body" emphasis="muted">
      Read the{' '}
      <TextLink href="/guides" flow="inline" openInNewTab underline>
        documentation
      </TextLink>{' '}
      or the{' '}
      <TextLink href="https://example.com/dataset" variant="external" flow="inline">
        dataset notes
      </TextLink>
      .
    </TypeText>
  ),
} satisfies Story;

/** Reading density with new-tab mark. */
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
