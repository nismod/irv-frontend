import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { Button } from '@/lib/mukhda/components/shadcn/button';

import { DrawerSection } from './DrawerSection';

const meta = {
  component: DrawerSection,
  title: 'components/bespoke/stage-dashboard/sidebar/drawer/DrawerSection',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['action', 'children'],
    },
  },
} satisfies Meta<typeof DrawerSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleOnly: Story = {
  args: {
    title: 'Section items',
  },
};

export const WithDescription: Story = {
  args: {
    title: 'Section items',
    description: 'Toggle layers and configure how values appear on the stage.',
  },
};

export const WithAction: Story = {
  render: () => (
    <DrawerSection
      title="Section items"
      description="Section header with a compact action beside the title."
      action={
        <Button variant="outline" size="sm">
          Reset
        </Button>
      }
    >
      <TypeText as="p" step="body" emphasis="muted">
        Body slot — field stacks and cards compose here.
      </TypeText>
    </DrawerSection>
  ),
};

export const BodyOnly: Story = {
  render: () => (
    <DrawerSection>
      <TypeText as="p" step="body" emphasis="muted">
        Section without a title block.
      </TypeText>
    </DrawerSection>
  ),
};
