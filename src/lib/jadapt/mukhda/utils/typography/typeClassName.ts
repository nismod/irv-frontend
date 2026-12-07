import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import type { TypeClassNameOptions, TypeStep } from './typeScale';
import { typeToneClassName } from './typeToneClassName';

const STEP_SIZE: Record<TypeStep, string> = {
  display: 'text-[length:var(--muk-type-size-display)]',
  primary: 'text-[length:var(--muk-type-size-primary)]',
  secondary: 'text-[length:var(--muk-type-size-secondary)]',
  label: 'text-[length:var(--muk-type-size-label)]',
  body: 'text-[length:var(--muk-type-size-body)]',
  meta: 'text-[length:var(--muk-type-size-meta)]',
  micro: 'text-[length:var(--muk-type-size-micro)]',
  data: 'text-[length:var(--muk-type-size-data)]',
};

const STEP_DEFAULT_WEIGHT: Record<TypeStep, string | undefined> = {
  display: 'font-[weight:var(--muk-type-weight-semibold)]',
  primary: 'font-[weight:var(--muk-type-weight-semibold)]',
  secondary: 'font-[weight:var(--muk-type-weight-medium)]',
  label: 'font-[weight:var(--muk-type-weight-medium)]',
  body: undefined,
  meta: undefined,
  micro: 'font-[weight:var(--muk-type-weight-medium)]',
  data: undefined,
};

const WEIGHT_CLASS = {
  normal: 'font-normal',
  medium: 'font-[weight:var(--muk-type-weight-medium)]',
  semibold: 'font-[weight:var(--muk-type-weight-semibold)]',
} as const;

/**
 * Tailwind classes for a type-scale step and optional variants.
 * Shared by bespoke style modules and the shadcn catalogue.
 */
export function typeClassName({
  step,
  emphasis = 'default',
  weight,
  tabular = false,
  underline = false,
  presentation = 'default',
  tone,
}: TypeClassNameOptions) {
  const sizeClass =
    step === 'label' && presentation === 'comfortable'
      ? 'text-[length:var(--muk-type-size-label-comfortable)]'
      : STEP_SIZE[step];
  const foregroundClass = tone
    ? typeToneClassName(tone)
    : emphasis === 'muted'
      ? 'text-muted-foreground'
      : 'text-foreground';

  return cn(
    sizeClass,
    weight ? WEIGHT_CLASS[weight] : STEP_DEFAULT_WEIGHT[step],
    foregroundClass,
    (step === 'display' || step === 'primary') && 'tracking-[var(--muk-type-tracking-tight)]',
    presentation === 'eyebrow' && 'uppercase tracking-[var(--muk-type-tracking-eyebrow)]',
    tabular && 'tabular-nums',
    underline && 'underline',
  );
}

/** Micro eyebrow group header — shadcn SelectLabel, ComboboxLabel, select fields. */
export const typeGroupLabelClassName = typeClassName({
  step: 'micro',
  presentation: 'eyebrow',
  emphasis: 'muted',
});
