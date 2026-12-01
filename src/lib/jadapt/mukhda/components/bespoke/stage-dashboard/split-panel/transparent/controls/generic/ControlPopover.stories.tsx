import type { Meta, StoryObj } from '@storybook/react-vite';
import { Layers } from 'lucide-react';
import { useState } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import { ControlPanel } from './ControlPanel';
import { ControlPopover, ControlPopoverContent } from './ControlPopover';
import { ControlPopoverGlanceTrigger } from './ControlPopoverGlanceTrigger';

type ControlPopoverStoryArgs = {
  bodyText: string;
  triggerAriaLabel: string;
  side: 'top' | 'right' | 'bottom' | 'left';
  align: 'start' | 'center' | 'end';
};

function ControlPopoverDemo({
  bodyText,
  triggerAriaLabel,
  side,
  align,
  defaultOpen,
}: ControlPopoverStoryArgs & { defaultOpen?: boolean }) {
  const [popoverOpen, setPopoverOpen] = useState(Boolean(defaultOpen));

  return (
    <ControlPanel>
      <ControlPopover defaultOpen={defaultOpen} onOpenChange={setPopoverOpen}>
        <ControlPopoverGlanceTrigger label={triggerAriaLabel} disabled={popoverOpen}>
          <Layers />
        </ControlPopoverGlanceTrigger>
        <ControlPopoverContent side={side} align={align}>
          <TypeText as="p" step="meta" emphasis="muted">
            {bodyText}
          </TypeText>
        </ControlPopoverContent>
      </ControlPopover>
    </ControlPanel>
  );
}

const meta = {
  component: ControlPopover,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPopover',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: [
        'children',
        'className',
        'sideOffset',
        'alignOffset',
        'open',
        'defaultOpen',
        'onOpenChange',
      ],
    },
  },
  argTypes: {
    bodyText: {
      control: 'text',
      description: 'Story demo — popover body copy.',
      table: { category: 'Story' },
    },
    triggerAriaLabel: {
      control: 'text',
      description: 'Story demo — trigger button label.',
      table: { category: 'Story' },
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Story demo — passed to ControlPopoverContent.',
      table: { category: 'Story' },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'Story demo — passed to ControlPopoverContent.',
      table: { category: 'Story' },
    },
  },
  args: {
    bodyText: 'Popover body',
    triggerAriaLabel: 'Open tool',
    side: 'right',
    align: 'start',
  },
  render: (args: ControlPopoverStoryArgs) => <ControlPopoverDemo {...args} />,
} satisfies Omit<Meta<ControlPopoverStoryArgs>, 'component'> & {
  component: typeof ControlPopover;
};

export default meta;
type Story = StoryObj<Meta<ControlPopoverStoryArgs>>;

export const Default = {} satisfies Story;

export const Open = {
  render: (args: ControlPopoverStoryArgs) => <ControlPopoverDemo {...args} defaultOpen />,
} satisfies Story;

function ControlledStory({ bodyText, triggerAriaLabel, side, align }: ControlPopoverStoryArgs) {
  const [text, setText] = useState(bodyText);
  const [popoverOpen, setPopoverOpen] = useState(false);

  return (
    <ControlPanel>
      <ControlPopover onOpenChange={setPopoverOpen}>
        <ControlPopoverGlanceTrigger label={triggerAriaLabel} disabled={popoverOpen}>
          <Layers />
        </ControlPopoverGlanceTrigger>
        <ControlPopoverContent side={side} align={align}>
          <input
            className={cn('w-full bg-transparent outline-none', typeClassName({ step: 'meta' }))}
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-label="Body text"
          />
        </ControlPopoverContent>
      </ControlPopover>
    </ControlPanel>
  );
}

export const Controlled = {
  render: (args: ControlPopoverStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
