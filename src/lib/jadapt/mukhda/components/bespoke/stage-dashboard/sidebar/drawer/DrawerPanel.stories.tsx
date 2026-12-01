import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { DrawerPanel } from './DrawerPanel';
import { DrawerSection } from './DrawerSection';
import { DrawerSectionSeparator } from './DrawerSectionSeparator';

const meta = {
  component: DrawerPanel,
  title: 'components/bespoke/stage-dashboard/sidebar/drawer/DrawerPanel',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['children', 'aria-label'],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DrawerPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SectionStack: Story = {
  render: () => (
    <DrawerPanel>
      <DrawerSection
        title="First section"
        description="Comfortable padding and lg stack gap between sections."
      >
        <TypeText as="p" step="body" emphasis="muted">
          Section body content.
        </TypeText>
      </DrawerSection>
      <DrawerSectionSeparator />
      <DrawerSection title="Second section">
        <TypeText as="p" step="body" emphasis="muted">
          Another block separated by a hairline and stack gap.
        </TypeText>
      </DrawerSection>
    </DrawerPanel>
  ),
};
