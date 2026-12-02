import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './navigation-menu';

type NavigationMenuStoryArgs = {
  triggerLabel: string;
  dropdownLink1: string;
  dropdownLink2: string;
  topLevelLabel: string;
};

function NavigationMenuStory({
  triggerLabel,
  dropdownLink1,
  dropdownLink2,
  topLevelLabel,
}: NavigationMenuStoryArgs) {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{triggerLabel}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#">{dropdownLink1}</NavigationMenuLink>
            <NavigationMenuLink href="#">{dropdownLink2}</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">{topLevelLabel}</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const meta = {
  component: NavigationMenu,
  title: 'components/shadcn/navigation-menu',
  tags: ['autodocs'],
  parameters: {
    controls: {
      exclude: ['value', 'defaultValue', 'onValueChange', 'delayDuration'],
    },
  },
  argTypes: {
    triggerLabel: {
      control: 'text',
    },
    dropdownLink1: {
      control: 'text',
    },
    dropdownLink2: {
      control: 'text',
    },
    topLevelLabel: {
      control: 'text',
    },
  },
  args: {
    triggerLabel: 'Products',
    dropdownLink1: 'Overview',
    dropdownLink2: 'Features',
    topLevelLabel: 'About',
  },
  render: (args: NavigationMenuStoryArgs) => <NavigationMenuStory {...args} />,
} satisfies Omit<Meta<NavigationMenuStoryArgs>, 'component'> & {
  component: typeof NavigationMenu;
};

export default meta;
type Story = StoryObj<Meta<NavigationMenuStoryArgs>>;

export const Default = {} satisfies Story;
