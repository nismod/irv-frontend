import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import type { TypeStep, TypeTone } from '@/lib/mukhda/utils/typography/typeScale';

const NON_FINITE_PLACEHOLDER = '—';

type SignedDeltaProps = {
  /** Finite number sets sign and tone. Non-finite renders an em dash with no prefix. */
  value: number;
  /** Unsigned digits. Omit to use the absolute value as a string. Do not include a sign. */
  children?: ReactNode;
  /** Appended after the digits — `"%"` for relative change, `" pp"` for percentage points. */
  suffix?: string;
  step?: TypeStep;
  className?: string;
};

function toneFromSignedValue(value: number): TypeTone {
  if (value === 0) {
    return 'neutral';
  }

  return value > 0 ? 'positive' : 'negative';
}

/**
 * Signed change readout. `value` sets the sign and tone; pass unsigned digits as children.
 * Format compact or percent with playfair formatters — this does not format numbers.
 */
export function SignedDelta({
  value,
  children,
  suffix,
  step = 'data',
  className,
}: SignedDeltaProps) {
  if (!Number.isFinite(value)) {
    return (
      <TypeText step={step} tone="neutral" tabular className={className}>
        {NON_FINITE_PLACEHOLDER}
      </TypeText>
    );
  }

  return (
    <TypeText step={step} tone={toneFromSignedValue(value)} tabular className={className}>
      {value < 0 ? '-' : '+'}
      {children ?? String(Math.abs(value))}
      {suffix}
    </TypeText>
  );
}
