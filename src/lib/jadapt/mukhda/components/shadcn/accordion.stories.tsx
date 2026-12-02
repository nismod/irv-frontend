import type { Meta, StoryObj } from '@storybook/react-vite';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

type AccordionStoryArgs = {
  itemCount: number;
  defaultOpenIndex: number;
  sectionLabel: string;
  panelText: string;
};

function AccordionStory({
  itemCount,
  defaultOpenIndex,
  sectionLabel,
  panelText,
}: AccordionStoryArgs) {
  const count = Math.min(3, Math.max(1, Math.round(itemCount)));
  const items = Array.from({ length: count }, (_, index) => ({
    value: `item-${index + 1}`,
    label: count === 1 ? sectionLabel : `${sectionLabel} ${index + 1}`,
  }));
  const openIndex = Math.min(count - 1, Math.max(0, Math.round(defaultOpenIndex)));
  const defaultValue = [items[openIndex].value];

  return (
    <Accordion defaultValue={defaultValue} className="max-w-sm">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.label}</AccordionTrigger>
          <AccordionContent>{panelText}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

const meta = {
  component: Accordion,
  title: 'components/shadcn/accordion',
  tags: ['autodocs'],
  parameters: {
    controls: {
      exclude: ['type', 'value', 'defaultValue', 'onValueChange', 'className'],
    },
  },
  argTypes: {
    itemCount: {
      control: { type: 'number', min: 1, max: 3, step: 1 },
    },
    defaultOpenIndex: {
      control: { type: 'number', min: 0, max: 2, step: 1 },
    },
    sectionLabel: {
      control: 'text',
    },
    panelText: {
      control: 'text',
    },
  },
  args: {
    itemCount: 1,
    defaultOpenIndex: 0,
    sectionLabel: 'Section one',
    panelText: 'Panel content.',
  },
  render: (args: AccordionStoryArgs) => <AccordionStory {...args} />,
} satisfies Omit<Meta<AccordionStoryArgs>, 'component'> & {
  component: typeof Accordion;
};

export default meta;
type Story = StoryObj<Meta<AccordionStoryArgs>>;

export const Default = {} satisfies Story;

export const MultipleItems = {
  args: {
    itemCount: 2,
    sectionLabel: 'Section',
    panelText: 'First panel.',
  },
} satisfies Story;
