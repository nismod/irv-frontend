import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlPanel } from '../../generic/ControlPanel';
import { ZoomInButton } from './ZoomInButton';
import { ZoomOutButton } from './ZoomOutButton';

type ZoomButtonsStoryArgs = {
  disabled: boolean;
};

const meta = {
  component: ZoomInButton,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/ZoomButtons',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['onClick', 'ariaLabel', 'tooltipLabel', 'children', 'className'],
    },
  },
  argTypes: {
    disabled: { control: 'boolean' },
  },
  args: {
    disabled: false,
  },
  render: ({ disabled }: ZoomButtonsStoryArgs) => (
    <ControlPanel>
      <ZoomInButton disabled={disabled} onClick={() => undefined} />
      <ZoomOutButton disabled={disabled} onClick={() => undefined} />
    </ControlPanel>
  ),
} satisfies Omit<Meta<ZoomButtonsStoryArgs>, 'component'> & {
  component: typeof ZoomInButton;
};

export default meta;
type Story = StoryObj<Meta<ZoomButtonsStoryArgs>>;

export const Default = {} satisfies Story;

export const Disabled = {
  args: {
    disabled: true,
  },
} satisfies Story;
