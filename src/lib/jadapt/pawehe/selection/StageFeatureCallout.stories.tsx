import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType, type ReactNode } from 'react';

import { DetailCalloutFields } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/detailCalloutBodies';
import { setDashboardSelectionAtom } from '@/lib/pawehe/session/dashboardSelectionAtoms';
import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';
import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';

import { StageDetailsToggle } from './StageDetailsToggle';
import { StageFeatureCallout } from './StageFeatureCallout';

const STORY_SCOPE = 'story-feature-callout';

function SeededProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => {
    const next = createPaweheStore();
    next.set(setDashboardSelectionAtom, {
      scope: STORY_SCOPE,
      selection: {
        layerId: 'sites',
        featureId: 'nw-12',
        attributes: {
          name: 'North site',
          code: 'NW-12',
          kind: 'Warehouse',
        },
      },
    });
    return next;
  });

  return <PaweheProvider store={store}>{children}</PaweheProvider>;
}

const meta = {
  component: StageFeatureCallout as ComponentType,
  title: 'selection/StageFeatureCallout',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <SeededProvider>
        <Story />
      </SeededProvider>
    ),
  ],
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

function pinFields(selection: { attributes: Record<string, string> }) {
  return (
    <DetailCalloutFields
      rows={[
        { label: 'Code', value: selection.attributes.code ?? '—' },
        { label: 'Kind', value: selection.attributes.kind ?? '—' },
      ]}
    />
  );
}

/** Seeded pin with field rows. Close clears the pin. */
export const Default = {
  render: () => (
    <StageFeatureCallout
      scope={STORY_SCOPE}
      title={(selection) => selection.attributes.name ?? selection.featureId}
      body={pinFields}
    />
  ),
} satisfies Story;

/** Footer mounts the details toggle (writes pane-open jotai; no opaque host here). */
export const WithDetails = {
  render: () => (
    <StageFeatureCallout
      scope={STORY_SCOPE}
      title={(selection) => selection.attributes.name ?? selection.featureId}
      body={pinFields}
      footer={() => <StageDetailsToggle scope={STORY_SCOPE} />}
    />
  ),
} satisfies Story;
