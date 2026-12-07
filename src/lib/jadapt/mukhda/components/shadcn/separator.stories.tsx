import type { Meta, StoryObj } from '@storybook/react-vite';

import { Separator } from './separator';

type SeparatorStoryArgs = {
  orientation: 'horizontal' | 'vertical';
  decorated: boolean;
};

function SeparatorStory({ orientation, decorated }: SeparatorStoryArgs) {
  if (orientation === 'vertical') {
    return (
      <div className="flex h-16 items-center gap-4">
        {decorated ? <span>Before</span> : null}
        <Separator orientation="vertical" />
        {decorated ? <span>After</span> : null}
      </div>
    );
  }

  return (
    <div className="w-64 space-y-4">
      {decorated ? <p>Above</p> : null}
      <Separator orientation="horizontal" />
      {decorated ? <p>Below</p> : null}
    </div>
  );
}

const meta = {
  component: Separator,
  title: 'components/shadcn/separator',
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    decorated: {
      control: 'boolean',
    },
  },
  args: {
    orientation: 'horizontal',
    decorated: true,
  },
  render: (args: SeparatorStoryArgs) => <SeparatorStory {...args} />,
} satisfies Omit<Meta<SeparatorStoryArgs>, 'component'> & {
  component: typeof Separator;
};

export default meta;
type Story = StoryObj<Meta<SeparatorStoryArgs>>;

export const Default = {} satisfies Story;

export const Vertical = {
  args: {
    orientation: 'vertical',
  },
} satisfies Story;
