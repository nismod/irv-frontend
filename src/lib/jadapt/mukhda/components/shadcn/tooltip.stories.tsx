import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/lib/mukhda/components/shadcn/button';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

type TooltipStoryArgs = {
  triggerLabel: string;
  tooltipText: string;
  side: 'top' | 'right' | 'bottom' | 'left';
};

function TooltipStory({ triggerLabel, tooltipText, side }: TooltipStoryArgs) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>{triggerLabel}</TooltipTrigger>
        <TooltipContent side={side}>{tooltipText}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

const meta = {
  component: Tooltip,
  title: 'components/shadcn/tooltip',
  tags: ['autodocs'],
  parameters: {
    controls: {
      exclude: ['open', 'defaultOpen', 'onOpenChange', 'delayDuration'],
    },
  },
  argTypes: {
    triggerLabel: {
      control: 'text',
    },
    tooltipText: {
      control: 'text',
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
    },
  },
  args: {
    triggerLabel: 'Hover me',
    tooltipText: 'Tooltip label',
    side: 'top',
  },
  render: (args: TooltipStoryArgs) => <TooltipStory {...args} />,
} satisfies Omit<Meta<TooltipStoryArgs>, 'component'> & {
  component: typeof Tooltip;
};

export default meta;
type Story = StoryObj<Meta<TooltipStoryArgs>>;

export const Default = {} satisfies Story;
