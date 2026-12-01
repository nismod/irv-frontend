import type { Meta, StoryObj } from '@storybook/react-vite';

import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';
import type { TypeStep, TypeTone } from '@/lib/mukhda/utils/typography/typeScale';

const STEPS: TypeStep[] = [
  'display',
  'primary',
  'secondary',
  'label',
  'body',
  'meta',
  'micro',
  'data',
];

const DEMO: Record<TypeStep, string> = {
  display: 'Page title',
  primary: 'Settings',
  secondary: 'Europe · 1875',
  label: 'Opacity',
  body: 'Supporting description for the field or panel body.',
  meta: 'Source: example dataset',
  micro: 'Category',
  data: '0 — 100',
};

const TONES: Array<{ tone: TypeTone; sample: string }> = [
  { tone: 'positive', sample: '+2.4%' },
  { tone: 'negative', sample: '-1.2%' },
  { tone: 'neutral', sample: '+0' },
];

/** Type scale specimens: steps, emphasis, weight, tone, and presentation variants. */
const meta = {
  title: 'components/bespoke/typography/TypeScale',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function ScaleRow({
  label,
  className,
  sample,
}: {
  label: string;
  className: string;
  sample: string;
}) {
  return (
    <div className="grid grid-cols-[10rem_1fr] items-baseline gap-4 border-b border-border py-2">
      <span className={typeClassName({ step: 'meta', emphasis: 'muted' })}>{label}</span>
      <span className={className}>{sample}</span>
    </div>
  );
}

export const AllSteps: Story = {
  render: () => (
    <div className="max-w-xl">
      {STEPS.map((step) => (
        <ScaleRow key={step} label={step} className={typeClassName({ step })} sample={DEMO[step]} />
      ))}
    </div>
  ),
};

export const EmphasisAndWeight: Story = {
  render: () => (
    <div className="max-w-xl space-y-6">
      <section>
        <h3
          className={`mb-2 ${typeClassName({ step: 'micro', presentation: 'eyebrow', emphasis: 'muted' })}`}
        >
          Emphasis
        </h3>
        <ScaleRow
          label="body default"
          className={typeClassName({ step: 'body' })}
          sample={DEMO.body}
        />
        <ScaleRow
          label="body muted"
          className={typeClassName({ step: 'body', emphasis: 'muted' })}
          sample={DEMO.body}
        />
      </section>
      <section>
        <h3
          className={`mb-2 ${typeClassName({ step: 'micro', presentation: 'eyebrow', emphasis: 'muted' })}`}
        >
          Weight
        </h3>
        <ScaleRow
          label="secondary semibold"
          className={typeClassName({ step: 'secondary', weight: 'semibold' })}
          sample="Card title emphasis"
        />
        <ScaleRow
          label="label medium"
          className={typeClassName({ step: 'label', weight: 'medium' })}
          sample={DEMO.label}
        />
      </section>
    </div>
  ),
};

/** Signed or status color on the data step. */
export const Tone: Story = {
  render: () => (
    <div className="max-w-xl">
      {TONES.map(({ tone, sample }) => (
        <ScaleRow
          key={tone}
          label={`data ${tone}`}
          className={typeClassName({ step: 'data', tone, tabular: true })}
          sample={sample}
        />
      ))}
    </div>
  ),
};

export const PresentationVariants: Story = {
  render: () => (
    <div className="max-w-xl">
      <ScaleRow
        label="label comfortable"
        className={typeClassName({
          step: 'label',
          presentation: 'comfortable',
        })}
        sample="Mobile nav parent"
      />
      <ScaleRow
        label="micro eyebrow"
        className={typeClassName({
          step: 'micro',
          presentation: 'eyebrow',
        })}
        sample="Group label"
      />
      <ScaleRow
        label="data tabular"
        className={typeClassName({ step: 'data', tabular: true })}
        sample="1,234.5"
      />
      <ScaleRow
        label="body underline"
        className={typeClassName({ step: 'body', underline: true })}
        sample="Inline link style"
      />
    </div>
  ),
};

export const ReferenceCopy: Story = {
  render: () => (
    <div className="max-w-xl space-y-4">
      <p className={typeClassName({ step: 'primary' })}>Settings</p>
      <p className={typeClassName({ step: 'meta', emphasis: 'muted' })}>Europe · 1875</p>
      <p className={typeClassName({ step: 'body', emphasis: 'muted' })}>
        Supporting description for the field or panel body.
      </p>
      <p
        className={typeClassName({
          step: 'secondary',
          weight: 'semibold',
        })}
      >
        Interactive card title
      </p>
    </div>
  ),
};
