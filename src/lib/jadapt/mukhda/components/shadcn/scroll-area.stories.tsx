import type { Meta, StoryObj } from '@storybook/react-vite';

import { ScrollArea } from './scroll-area';

type ScrollAreaStoryArgs = {
  height: number;
  width: number;
  rowCount: number;
};

function ScrollAreaStory({ height, width, rowCount }: ScrollAreaStoryArgs) {
  return (
    <ScrollArea style={{ height, width }}>
      <div className="space-y-2">
        {Array.from({ length: rowCount }, (_, index) => (
          <p key={index}>Scrollable row {index + 1}</p>
        ))}
      </div>
    </ScrollArea>
  );
}

const meta = {
  component: ScrollArea,
  title: 'components/shadcn/scroll-area',
  tags: ['autodocs'],
  argTypes: {
    height: {
      control: { type: 'number', min: 80, max: 400, step: 8 },
    },
    width: {
      control: { type: 'number', min: 160, max: 480, step: 8 },
    },
    rowCount: {
      control: { type: 'number', min: 5, max: 40, step: 1 },
    },
  },
  args: {
    height: 192,
    width: 256,
    rowCount: 20,
  },
  render: (args: ScrollAreaStoryArgs) => <ScrollAreaStory {...args} />,
} satisfies Omit<Meta<ScrollAreaStoryArgs>, 'component'> & {
  component: typeof ScrollArea;
};

export default meta;
type Story = StoryObj<Meta<ScrollAreaStoryArgs>>;

export const Default = {} satisfies Story;
