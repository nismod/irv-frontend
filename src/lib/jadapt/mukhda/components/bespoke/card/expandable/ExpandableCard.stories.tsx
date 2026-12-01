import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronDown, ChevronRight, Download, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { ExpandableCard } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCard';
import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { CheckboxField } from '@/lib/mukhda/components/bespoke/checkbox/CheckboxField';
import { LinkRow } from '@/lib/mukhda/components/bespoke/link/LinkRow';
import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';

const CARD_TITLE = 'Card title';
const CARD_DESCRIPTION = 'Trigger description.';

type ExpandableCardStoryArgs = {
  title: string;
  description: string;
  open: boolean;
  disabled: boolean;
  onOpenChange: (open: boolean) => void;
};

function ExampleHeaderLinks() {
  return (
    <LinkRow>
      <TextLink href="https://example.com/download" variant="external" icon={Download}>
        Download
      </TextLink>
      <TextLink href="/sources" openInNewTab>
        Sources
      </TextLink>
    </LinkRow>
  );
}

function ExamplePanelCheckbox() {
  const [checked, setChecked] = useState(false);

  return (
    <CheckboxField
      label="Example option"
      checked={checked}
      onCheckedChange={(value) => setChecked(value === true)}
    />
  );
}

function ExamplePanelSections() {
  const [sizeChecked, setSizeChecked] = useState(true);
  const [colorChecked, setColorChecked] = useState(false);

  return (
    <ExpandableCardSections>
      <ExpandableCardSections.Section>
        <CheckboxField
          label="Size option"
          checked={sizeChecked}
          onCheckedChange={(value) => setSizeChecked(value === true)}
        />
      </ExpandableCardSections.Section>
      <ExpandableCardSections.Section>
        <CheckboxField
          label="Color option"
          checked={colorChecked}
          onCheckedChange={(value) => setColorChecked(value === true)}
        />
      </ExpandableCardSections.Section>
    </ExpandableCardSections>
  );
}

const meta = {
  component: ExpandableCard,
  title: 'components/bespoke/card/expandable/ExpandableCard',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children', 'headerLinks', 'headerAccessory', 'detail', 'iconOpen', 'iconClosed'],
    },
  },
  args: {
    title: CARD_TITLE,
    description: CARD_DESCRIPTION,
    open: true,
    disabled: false,
    onOpenChange: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  ),
} satisfies Omit<Meta<ExpandableCardStoryArgs>, 'component'> & {
  component: typeof ExpandableCard;
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const HeaderOnly = {
  args: {
    open: false,
  },
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      headerLinks={<ExampleHeaderLinks />}
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    />
  ),
} satisfies Story;

export const WithHeaderLinks = {
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      headerLinks={<ExampleHeaderLinks />}
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  ),
} satisfies Story;

export const Collapsed = {
  args: {
    open: false,
  },
} satisfies Story;

export const CustomIcons = {
  args: {
    open: false,
  },
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      iconClosed={<ChevronRight className="size-4 text-muted-foreground" />}
      iconOpen={<ChevronDown className="size-4 text-muted-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  ),
} satisfies Story;

export const MultiSection = {
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
    >
      <ExamplePanelSections />
    </ExpandableCard>
  ),
} satisfies Story;

export const Disabled = {
  args: {
    open: false,
    disabled: true,
  },
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      iconClosed={<ChevronRight className="size-4 text-muted-foreground" />}
      iconOpen={<ChevronDown className="size-4 text-muted-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  ),
} satisfies Story;

function ControlledStory({ title, description, disabled }: ExpandableCardStoryArgs) {
  const [open, setOpen] = useState(true);

  return (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={setOpen}
      disabled={disabled}
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  );
}

export const Controlled = {
  render: (args: ExpandableCardStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;

export const Busy = {
  args: {
    open: true,
  },
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      busy
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  ),
} satisfies Story;

export const Error = {
  args: {
    open: true,
  },
  render: ({ title, description, open, disabled, onOpenChange }: ExpandableCardStoryArgs) => (
    <ExpandableCard
      title={title}
      description={description}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      error
      errorDetail="Could not load this item."
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    >
      <ExamplePanelCheckbox />
    </ExpandableCard>
  ),
} satisfies Story;
