import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { Button } from '@/lib/mukhda/components/shadcn/button';

import { DrawerHeader } from './DrawerHeader';

type DrawerHeaderStoryArgs = {
  title: string;
  description: string;
  showControlsSlot: boolean;
  showAction: boolean;
};

function DrawerHeaderStory({
  title,
  description,
  showControlsSlot,
  showAction,
}: DrawerHeaderStoryArgs) {
  return (
    <DrawerHeader
      title={title}
      description={description || undefined}
      action={
        showAction ? (
          <Button variant="outline" size="sm">
            Action
          </Button>
        ) : undefined
      }
    >
      {showControlsSlot ? (
        <TypeText as="p" step="body" emphasis="muted">
          Header controls slot
        </TypeText>
      ) : undefined}
    </DrawerHeader>
  );
}

const meta = {
  component: DrawerHeader,
  title: 'components/bespoke/stage-dashboard/sidebar/drawer/DrawerHeader',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['action', 'children', 'className'],
    },
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    showControlsSlot: { control: 'boolean' },
    showAction: { control: 'boolean' },
  },
  args: {
    title: 'Overview',
    description: '',
    showControlsSlot: false,
    showAction: false,
  },
  render: (args: DrawerHeaderStoryArgs) => <DrawerHeaderStory {...args} />,
} satisfies Omit<Meta<DrawerHeaderStoryArgs>, 'component'> & {
  component: typeof DrawerHeader;
};

export default meta;
type Story = StoryObj<Meta<DrawerHeaderStoryArgs>>;

export const TitleOnly = {} satisfies Story;

export const WithDescription = {
  args: {
    description:
      'Configure display options for the primary stage. Selections persist while you switch drawers.',
  },
} satisfies Story;

export const WithControls = {
  args: {
    title: 'Overview',
    description: 'Startup extent, camera model, and layout diagnostics.',
    showControlsSlot: true,
  },
} satisfies Story;

export const WithAction = {
  args: {
    title: 'Overview',
    description: 'Drawer header with a title-row action.',
    showAction: true,
  },
} satisfies Story;
