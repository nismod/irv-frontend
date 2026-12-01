import type { Meta, StoryObj } from '@storybook/react-vite';

import type { TypeStep, TypeTone } from '@/lib/mukhda/utils/typography/typeScale';

import { TypeText } from './TypeText';

const meta = {
  component: TypeText,
  title: 'components/bespoke/typography/TypeText',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    step: {
      control: 'select',
      options: [
        'display',
        'primary',
        'secondary',
        'label',
        'body',
        'meta',
        'micro',
        'data',
      ] satisfies TypeStep[],
    },
    emphasis: {
      control: 'select',
      options: ['default', 'muted'],
    },
    tone: {
      control: 'select',
      options: ['positive', 'negative', 'neutral'] satisfies TypeTone[],
    },
    children: {
      control: 'text',
    },
  },
  args: {
    step: 'body',
    emphasis: 'default',
    children: 'Supporting description for the field or panel body.',
  },
} satisfies Meta<typeof TypeText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Body = {} satisfies Story;

export const BodyMuted = {
  args: {
    emphasis: 'muted',
  },
} satisfies Story;

export const Label = {
  args: {
    step: 'label',
    children: 'Opacity',
  },
} satisfies Story;

export const MetaStep = {
  args: {
    step: 'meta',
    emphasis: 'muted',
    children: 'Source: example dataset',
  },
} satisfies Story;
