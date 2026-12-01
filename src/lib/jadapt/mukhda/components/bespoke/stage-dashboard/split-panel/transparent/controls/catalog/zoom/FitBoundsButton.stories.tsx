import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlPanel } from '../../generic/ControlPanel';
import { FitBoundsButton } from './FitBoundsButton';

type FitBoundsButtonStoryArgs = {
  disabled: boolean;
};

const meta = {
  component: FitBoundsButton,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/FitBoundsButton',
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
  render: ({ disabled }: FitBoundsButtonStoryArgs) => (
    <ControlPanel>
      <FitBoundsButton disabled={disabled} onClick={() => undefined} />
    </ControlPanel>
  ),
} satisfies Omit<Meta<FitBoundsButtonStoryArgs>, 'component'> & {
  component: typeof FitBoundsButton;
};

export default meta;
type Story = StoryObj<Meta<FitBoundsButtonStoryArgs>>;

export const Default = {} satisfies Story;

export const Disabled = {
  args: {
    disabled: true,
  },
} satisfies Story;
