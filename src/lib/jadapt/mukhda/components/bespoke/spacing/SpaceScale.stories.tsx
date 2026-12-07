import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

const SPACE_STEPS = [
  { id: 'xs', token: '--muk-size-space-xs', value: '0.5rem' },
  { id: 'sm', token: '--muk-size-space-sm', value: '0.75rem' },
  { id: 'base', token: '--muk-size-space-base', value: '1rem' },
  { id: 'md', token: '--muk-size-space-md', value: '1.5rem' },
  { id: 'lg', token: '--muk-size-space-lg', value: '2rem' },
  { id: 'xl', token: '--muk-size-space-xl', value: '3rem' },
] as const;

const CONSUMER_ROWS = [
  {
    client: '--muk-foreground-panel-inset-padding',
    role: '--muk-padding-comfortable',
    consumer: 'ForegroundPanel inset',
  },
  {
    client: '--muk-drawer-header-padding',
    role: '--muk-padding-comfortable',
    consumer: 'DrawerHeader',
  },
  {
    client: '--muk-drawer-panel-padding',
    role: '--muk-padding-comfortable',
    consumer: 'DrawerPanel',
  },
  {
    client: '--muk-card-padding',
    role: '--muk-padding-default',
    consumer: 'Card, InteractiveCard',
  },
  {
    client: '--muk-tab-trigger-padding',
    role: '--muk-padding-compact',
    consumer: 'ForegroundPanel tab trigger (horizontal)',
  },
  {
    client: '--muk-tooltip-padding',
    role: '--muk-padding-compact',
    consumer: 'TooltipContent',
  },
  {
    client: '--muk-stage-callout-padding',
    role: '--muk-padding-compact',
    consumer: 'DetailCallout header/body',
  },
  {
    client: '--muk-stage-opaque-pane-padding',
    role: '--muk-padding-comfortable',
    consumer: 'OpaquePaneShell',
  },
  {
    client: '--muk-stage-opaque-pane-header-body-gap',
    role: '--muk-size-space-base',
    consumer: 'OpaquePaneShell header ↔ body',
  },
  {
    client: '--muk-stage-opaque-pane-title-subtitle-gap',
    role: '--muk-size-space-xs',
    consumer: 'OpaquePaneHeader title ↔ subtitle',
  },
  {
    client: '--muk-attribution-bar-padding',
    role: '--muk-size-space-xs',
    consumer: 'AttributionOverlay bar',
  },
  {
    client: '--muk-cursor-tooltip-section-padding-x',
    role: '--muk-size-space-xs',
    consumer: 'CursorTooltipSections inner horizontal',
  },
  {
    client: '--muk-cursor-tooltip-section-padding-y',
    role: '--muk-size-space-xs',
    consumer: 'CursorTooltipSections inner vertical',
  },
  {
    client: '--muk-drawer-title-description-gap',
    role: '--muk-size-space-xs',
    consumer: 'DrawerHeader / DrawerSection title ↔ description',
  },
  {
    client: '--muk-drawer-header-controls-gap',
    role: '--muk-size-space-md',
    consumer: 'DrawerHeader header ↔ controls',
  },
  {
    client: '--muk-drawer-panel-stack-gap',
    role: '--muk-size-space-lg',
    consumer: 'DrawerPanel / DrawerSectionStack',
  },
  {
    client: '--muk-drawer-card-stack-gap',
    role: '--muk-size-space-base',
    consumer: 'DrawerCardStack / DrawerSection body',
  },
  {
    client: '--muk-drawer-section-header-body-gap',
    role: '--muk-size-space-md',
    consumer: 'DrawerSection header ↔ body',
  },
  {
    client: '--muk-card-body-section-gap',
    role: '--muk-size-space-base',
    consumer: 'ExpandableCard body sections',
  },
] as const;

/** Spacing scale: steps, padding densities, gaps, and the client tokens that consume them. */
const meta = {
  title: 'components/bespoke/spacing/SpaceScale',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function ScaleRow({
  label,
  detail,
  children,
}: {
  label: string;
  detail: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[8rem_1fr] items-center gap-4 border-b border-border py-3">
      <div>
        <p className={typeClassName({ step: 'meta', emphasis: 'muted' })}>{label}</p>
        <p className={typeClassName({ step: 'micro', emphasis: 'muted' })}>{detail}</p>
      </div>
      {children}
    </div>
  );
}

export const AllSteps: Story = {
  render: () => (
    <div className="max-w-xl">
      {SPACE_STEPS.map((step) => (
        <ScaleRow key={step.id} label={step.id} detail={step.value}>
          <div className="flex items-center gap-3">
            <div
              className="rounded-sm bg-primary/20"
              style={{ width: `var(${step.token})`, height: '1rem' }}
            />
            <code className={typeClassName({ step: 'micro', emphasis: 'muted' })}>
              {step.token}
            </code>
          </div>
        </ScaleRow>
      ))}
    </div>
  ),
};

export const PaddingDensities: Story = {
  render: () => (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-3">
      <div className="rounded-md border border-border">
        <div className="border-b border-border p-3">
          <p className={typeClassName({ step: 'label', weight: 'medium' })}>Compact</p>
          <p className={typeClassName({ step: 'micro', emphasis: 'muted' })}>
            --muk-padding-compact → sm
          </p>
        </div>
        <div className="bg-muted/30 p-(--muk-padding-compact)">
          <div className="rounded border border-dashed border-border bg-background p-2">
            <p className={typeClassName({ step: 'body' })}>Tab, tooltip inset</p>
          </div>
        </div>
      </div>
      <div className="rounded-md border border-border">
        <div className="border-b border-border p-3">
          <p className={typeClassName({ step: 'label', weight: 'medium' })}>Default</p>
          <p className={typeClassName({ step: 'micro', emphasis: 'muted' })}>
            --muk-padding-default → base
          </p>
        </div>
        <div className="bg-muted/30 p-(--muk-padding-default)">
          <div className="rounded border border-dashed border-border bg-background p-2">
            <p className={typeClassName({ step: 'body' })}>Card inset</p>
          </div>
        </div>
      </div>
      <div className="rounded-md border border-border">
        <div className="border-b border-border p-3">
          <p className={typeClassName({ step: 'label', weight: 'medium' })}>Comfortable</p>
          <p className={typeClassName({ step: 'micro', emphasis: 'muted' })}>
            --muk-padding-comfortable → md
          </p>
        </div>
        <div className="bg-muted/30 p-(--muk-padding-comfortable)">
          <div className="rounded border border-dashed border-border bg-background p-2">
            <p className={typeClassName({ step: 'body' })}>Drawer, foreground panel inset</p>
          </div>
        </div>
      </div>
    </div>
  ),
};

function GapDemoBlocks() {
  return (
    <>
      <div className="rounded border border-dashed border-border bg-background p-2">
        <p className={typeClassName({ step: 'body' })}>Block one</p>
      </div>
      <div className="rounded border border-dashed border-border bg-background p-2">
        <p className={typeClassName({ step: 'body' })}>Block two</p>
      </div>
    </>
  );
}

/** Same stacked siblings in each panel; only the gap changes. Consumers pick a scale step directly. */
export const Gaps: Story = {
  render: () => (
    <div className="max-w-xl space-y-4">
      {SPACE_STEPS.map((step) => (
        <div key={step.id} className="rounded-md border border-border">
          <div className="border-b border-border px-3 py-2">
            <p className={typeClassName({ step: 'label', weight: 'medium' })}>{step.id}</p>
            <p className={typeClassName({ step: 'micro', emphasis: 'muted' })}>
              {step.token} · {step.value}
            </p>
          </div>
          <div className="flex flex-col bg-muted/30 p-4" style={{ gap: `var(${step.token})` }}>
            <GapDemoBlocks />
          </div>
        </div>
      ))}
    </div>
  ),
};

export const ConsumerMap: Story = {
  render: () => (
    <div className="max-w-2xl overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            <th className={`py-2 pr-4 ${typeClassName({ step: 'label', weight: 'medium' })}`}>
              Client token
            </th>
            <th className={`py-2 pr-4 ${typeClassName({ step: 'label', weight: 'medium' })}`}>
              Role
            </th>
            <th className={`py-2 ${typeClassName({ step: 'label', weight: 'medium' })}`}>
              Consumer
            </th>
          </tr>
        </thead>
        <tbody>
          {CONSUMER_ROWS.map((row) => (
            <tr key={row.client} className="border-b border-border">
              <td className={`py-2 pr-4 ${typeClassName({ step: 'micro' })}`}>
                <code>{row.client}</code>
              </td>
              <td className={`py-2 pr-4 ${typeClassName({ step: 'micro', emphasis: 'muted' })}`}>
                <code>{row.role}</code>
              </td>
              <td className={`py-2 ${typeClassName({ step: 'body' })}`}>{row.consumer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};
