import type { Meta, StoryObj } from '@storybook/react-vite';

import { LinkRow } from './LinkRow';
import { TextLink } from './TextLink';

type LinkRowStoryArgs = {
  firstLabel: string;
  firstVariant: 'internal' | 'external';
  secondLabel: string;
  secondVariant: 'internal' | 'external';
  showThird: boolean;
};

const meta = {
  component: LinkRow,
  title: 'components/bespoke/link/LinkRow',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children'],
    },
  },
  argTypes: {
    firstLabel: {
      control: 'text',
    },
    firstVariant: {
      control: 'select',
      options: ['internal', 'external'],
    },
    secondLabel: {
      control: 'text',
    },
    secondVariant: {
      control: 'select',
      options: ['internal', 'external'],
    },
    showThird: {
      control: 'boolean',
    },
  },
  args: {
    firstLabel: 'UI reference',
    firstVariant: 'internal',
    secondLabel: 'External source',
    secondVariant: 'external',
    showThird: false,
  },
  render: ({
    firstLabel,
    firstVariant,
    secondLabel,
    secondVariant,
    showThird,
  }: LinkRowStoryArgs) => (
    <LinkRow>
      <TextLink href="/reference/ui" variant={firstVariant}>
        {firstLabel}
      </TextLink>
      <TextLink href="https://example.com" variant={secondVariant}>
        {secondLabel}
      </TextLink>
      {showThird ? (
        <TextLink href="/reference/charts" variant="internal">
          Charts reference
        </TextLink>
      ) : null}
    </LinkRow>
  ),
} satisfies Omit<Meta<LinkRowStoryArgs>, 'component'> & {
  component: typeof LinkRow;
};

export default meta;
type Story = StoryObj<Meta<LinkRowStoryArgs>>;

export const Default = {} satisfies Story;

export const ThreeLinks = {
  args: {
    showThird: true,
  },
} satisfies Story;
