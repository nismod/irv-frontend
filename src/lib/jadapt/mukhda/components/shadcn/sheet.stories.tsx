import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/lib/mukhda/components/shadcn/button';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet';

type SheetStoryArgs = {
  triggerLabel: string;
  title: string;
  description: string;
  side: 'top' | 'right' | 'bottom' | 'left';
};

function SheetStory({ triggerLabel, title, description, side }: SheetStoryArgs) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>{triggerLabel}</SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

const meta = {
  component: Sheet,
  title: 'components/shadcn/sheet',
  tags: ['autodocs'],
  parameters: {
    controls: {
      exclude: ['open', 'defaultOpen', 'onOpenChange', 'modal'],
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
    triggerLabel: 'Open sheet',
    title: 'Panel title',
    description: 'Sheet content.',
    side: 'right',
  },
  render: (args: SheetStoryArgs) => <SheetStory {...args} />,
} satisfies Omit<Meta<SheetStoryArgs>, 'component'> & {
  component: typeof Sheet;
};

export default meta;
type Story = StoryObj<Meta<SheetStoryArgs>>;

export const Default = {} satisfies Story;

export const FromLeft = {
  args: {
    side: 'left',
  },
} satisfies Story;
