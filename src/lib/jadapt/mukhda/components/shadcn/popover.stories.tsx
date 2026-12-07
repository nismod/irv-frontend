import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/lib/mukhda/components/shadcn/button';

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from './popover';

type PopoverStoryArgs = {
  triggerLabel: string;
  title: string;
  description: string;
  side: 'top' | 'right' | 'bottom' | 'left';
};

function PopoverStory({ triggerLabel, title, description, side }: PopoverStoryArgs) {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>{triggerLabel}</PopoverTrigger>
      <PopoverContent side={side}>
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription>{description}</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}

const meta = {
  component: Popover,
  title: 'components/shadcn/popover',
  tags: ['autodocs'],
  parameters: {
    controls: {
      exclude: ['open', 'defaultOpen', 'onOpenChange'],
    },
  },
  argTypes: {
    triggerLabel: {
      control: 'text',
    },
    title: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
    },
  },
  args: {
    triggerLabel: 'Open popover',
    title: 'Popover title',
    description: 'Short supporting copy for the popover body.',
    side: 'bottom',
  },
  render: (args: PopoverStoryArgs) => <PopoverStory {...args} />,
} satisfies Omit<Meta<PopoverStoryArgs>, 'component'> & {
  component: typeof Popover;
};

export default meta;
type Story = StoryObj<Meta<PopoverStoryArgs>>;

export const Default = {} satisfies Story;
