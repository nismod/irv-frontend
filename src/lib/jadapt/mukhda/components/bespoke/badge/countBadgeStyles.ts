export type CountBadgeSize = 'rail' | 'tab';
export type CountBadgeVariant = 'default' | 'muted';

export const countBadgeBaseClassName =
  'inline-flex shrink-0 items-center justify-center rounded-full border px-0 py-0 min-h-0 h-auto w-fit leading-none whitespace-nowrap';

const VARIANT_CLASSES: Record<CountBadgeVariant, string> = {
  default: 'border-transparent bg-foreground text-background',
  muted: 'border-transparent bg-foreground/15 text-foreground dark:bg-foreground/25',
};

// Size/weight only — typeClassName also sets text-foreground, which hides
// default-variant numbers on bg-foreground.
const DATA_STEP = 'text-[length:var(--muk-type-size-data)] tabular-nums';
const MICRO_STEP =
  'text-[length:var(--muk-type-size-micro)] font-[weight:var(--muk-type-weight-medium)] tabular-nums';

const SIZE_SCALE: Record<CountBadgeSize, { single: string; double: string; wide: string }> = {
  rail: {
    single: `size-4 ${DATA_STEP}`,
    double: `h-4 min-w-[1.125rem] px-0.5 ${DATA_STEP}`,
    wide: `h-4 min-w-[1.375rem] px-0.5 ${DATA_STEP}`,
  },
  tab: {
    single: `size-5 ${MICRO_STEP}`,
    double: `h-5 min-w-[1.375rem] px-1 ${DATA_STEP}`,
    wide: `h-5 min-w-[1.75rem] px-1 ${DATA_STEP}`,
  },
};

export function countBadgeVariantClassName(variant: CountBadgeVariant): string {
  return VARIANT_CLASSES[variant];
}

export function countBadgeSizeClassName(size: CountBadgeSize, label: string): string {
  const len = label.length;
  if (len === 1) return SIZE_SCALE[size].single;
  if (len === 2) return SIZE_SCALE[size].double;
  return SIZE_SCALE[size].wide;
}
