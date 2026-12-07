import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/lib/mukhda/components/shadcn/button';

import { ButtonGroup } from './button-group';

type ButtonGroupStoryArgs = {
  orientation: 'horizontal' | 'vertical';
};

function ButtonGroupStory({ orientation }: ButtonGroupStoryArgs) {
  return (
    <ButtonGroup aria-label="Example action group" orientation={orientation}>
      <Button type="button">First</Button>
      <Button type="button">Second</Button>
      <Button type="button">Third</Button>
    </ButtonGroup>
  );
}

const meta = {
  component: ButtonGroup,
  title: 'components/shadcn/button-group',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
  args: {
    orientation: 'horizontal',
  },
  render: (args: ButtonGroupStoryArgs) => <ButtonGroupStory {...args} />,
} satisfies Omit<Meta<ButtonGroupStoryArgs>, 'component'> & {
  component: typeof ButtonGroup;
};

export default meta;
type Story = StoryObj<Meta<ButtonGroupStoryArgs>>;

export const Default = {} satisfies Story;

export const Vertical = {
  args: {
    orientation: 'vertical',
  },
} satisfies Story;
