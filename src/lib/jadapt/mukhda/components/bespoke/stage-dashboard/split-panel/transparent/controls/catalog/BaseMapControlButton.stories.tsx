import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '../generic/ControlPanel';
import { BaseMapControlButton, type BaseMapControlButtonProps } from './BaseMapControlButton';

const styleOptions = [
  { id: 'a' as const, label: 'Option A' },
  { id: 'b' as const, label: 'Option B' },
];

type DemoStyle = (typeof styleOptions)[number]['id'];

type BaseMapControlButtonStoryArgs = {
  defaultOpen: boolean;
  styleValue: DemoStyle;
  segmentedAriaLabel: string;
  triggerAriaLabel: string;
};

function renderBaseMapControlButton({
  defaultOpen,
  styleValue,
  segmentedAriaLabel,
  triggerAriaLabel,
  onValueChange,
}: BaseMapControlButtonStoryArgs & {
  onValueChange: BaseMapControlButtonProps<DemoStyle>['onValueChange'];
}) {
  return (
    <ControlPanel>
      <BaseMapControlButton
        defaultOpen={defaultOpen}
        options={styleOptions}
        value={styleValue}
        onValueChange={onValueChange}
        segmentedAriaLabel={segmentedAriaLabel}
        triggerAriaLabel={triggerAriaLabel}
      />
    </ControlPanel>
  );
}

const meta = {
  component: BaseMapControlButton,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/BaseMapControlButton',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['options', 'onValueChange', 'onShowLabelsChange', 'children'],
    },
  },
  argTypes: {
    segmentedAriaLabel: { control: 'text' },
    triggerAriaLabel: { control: 'text' },
    defaultOpen: { control: 'boolean' },
    styleValue: {
      control: 'select',
      options: ['a', 'b'],
      description: 'Story demo — maps to value.',
      table: { category: 'Story' },
    },
  },
  args: {
    defaultOpen: false,
    styleValue: 'a',
    segmentedAriaLabel: 'Style',
    triggerAriaLabel: 'Style options',
  },
  render: (args: BaseMapControlButtonStoryArgs) =>
    renderBaseMapControlButton({
      ...args,
      onValueChange: () => undefined,
    }),
} satisfies Omit<Meta<BaseMapControlButtonStoryArgs>, 'component'> & {
  component: typeof BaseMapControlButton;
};

export default meta;
type Story = StoryObj<Meta<BaseMapControlButtonStoryArgs>>;

export const Default = {} satisfies Story;

export const Open = {
  args: {
    defaultOpen: true,
  },
} satisfies Story;

function ControlledStory(args: BaseMapControlButtonStoryArgs) {
  const [value, setValue] = useState(args.styleValue);

  return renderBaseMapControlButton({
    ...args,
    styleValue: value,
    onValueChange: setValue,
  });
}

export const Controlled = {
  render: (args: BaseMapControlButtonStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
