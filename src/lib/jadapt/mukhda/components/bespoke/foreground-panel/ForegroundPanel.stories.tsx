import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import {
  CONTAINER_WIDTH_CLASS,
  containerWidthControl,
  type ContainerWidth,
} from '@/.storybook/storyLayoutUtils';

import { ForegroundPanel } from './ForegroundPanel';

type ForegroundPanelStoryArgs = {
  containerWidth: ContainerWidth;
  bodyText: string;
  ariaLabel: string;
};

function ForegroundPanelStory({ containerWidth, bodyText, ariaLabel }: ForegroundPanelStoryArgs) {
  return (
    <div className={CONTAINER_WIDTH_CLASS[containerWidth]}>
      <ForegroundPanel aria-label={ariaLabel || undefined}>
        <TypeText as="p" step="body" emphasis="muted">
          {bodyText}
        </TypeText>
      </ForegroundPanel>
    </div>
  );
}

const meta = {
  component: ForegroundPanel,
  title: 'components/bespoke/foreground-panel/ForegroundPanel',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children'],
    },
  },
  argTypes: {
    containerWidth: containerWidthControl,
    bodyText: {
      control: 'text',
    },
    ariaLabel: {
      control: 'text',
    },
  },
  args: {
    containerWidth: 'md',
    bodyText:
      'Foreground inset — subtle tint and default padding for primary content regions without tabs.',
    ariaLabel: '',
  },
  render: (args: ForegroundPanelStoryArgs) => <ForegroundPanelStory {...args} />,
} satisfies Omit<Meta<ForegroundPanelStoryArgs>, 'component'> & {
  component: typeof ForegroundPanel;
};

export default meta;
type Story = StoryObj<Meta<ForegroundPanelStoryArgs>>;

export const Default = {} satisfies Story;
