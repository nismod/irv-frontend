import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TabbedForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/TabbedForegroundPanel';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { DrawerHeader } from './DrawerHeader';
import { DrawerPanel } from './DrawerPanel';
import { DrawerSection } from './DrawerSection';
import { DrawerSectionSeparator } from './DrawerSectionSeparator';
import { DrawerSectionStack } from './DrawerSectionStack';

const DRAWER_WIDTH_CLASS = 'w-full max-w-xl';

/** Drawer header composed with a column-fill body, or with a tabbed foreground panel. */
const meta = {
  title: 'components/bespoke/stage-dashboard/sidebar/drawer/DrawerCompositions',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function MockSectionBody({ label }: { label: string }) {
  return (
    <TypeText as="p" step="body" emphasis="muted">
      {label}
    </TypeText>
  );
}

export const SectionPanel: Story = {
  name: 'Header + DrawerPanel',
  render: () => (
    <div className={`${DRAWER_WIDTH_CLASS} bg-(--muk-stage-drawer-surface-bg)`}>
      <DrawerHeader title="Overview" description="Filled header band above an unfilled body." />
      <DrawerPanel>
        <DrawerSection
          title="Configuration"
          description="Pattern B — no tabs; body fill comes from the drawer column."
        >
          <MockSectionBody label="First section body." />
        </DrawerSection>
        <DrawerSectionSeparator />
        <DrawerSection title="Advanced">
          <MockSectionBody label="Second section body." />
        </DrawerSection>
      </DrawerPanel>
    </div>
  ),
};

export const TabbedForeground: Story = {
  name: 'Header + TabbedForegroundPanel',
  render: function TabbedForegroundStory() {
    const [tab, setTab] = useState<'setup' | 'layers'>('setup');

    return (
      <div className={DRAWER_WIDTH_CLASS}>
        <DrawerHeader
          title="Map view"
          description="Full-bleed tab track; inset body per tab. Pattern A."
        />
        <TabbedForegroundPanel
          items={[
            { value: 'setup', label: 'Setup' },
            { value: 'layers', label: 'Layers' },
          ]}
          value={tab}
          onChange={(value) => setTab(value as 'setup' | 'layers')}
        >
          <DrawerSectionStack>
            {tab === 'setup' ? (
              <DrawerSection
                title="Camera"
                description="Tab body uses DrawerSectionStack — no second inset wrapper."
              >
                <MockSectionBody label="Setup tab content." />
              </DrawerSection>
            ) : (
              <>
                <DrawerSection title="Visible layers">
                  <MockSectionBody label="Layers tab — first section." />
                </DrawerSection>
                <DrawerSectionSeparator />
                <DrawerSection title="Legend">
                  <MockSectionBody label="Layers tab — second section." />
                </DrawerSection>
              </>
            )}
          </DrawerSectionStack>
        </TabbedForegroundPanel>
      </div>
    );
  },
};
