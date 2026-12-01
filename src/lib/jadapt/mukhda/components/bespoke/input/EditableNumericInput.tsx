import { useEffect, useRef, useState, type ComponentProps } from 'react';

import { Input } from '@/lib/mukhda/components/shadcn/input';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { inputFieldClassName } from './inputFieldStyles';

type EditableNumericInputProps = Omit<
  ComponentProps<typeof Input>,
  'value' | 'onChange' | 'type'
> & {
  value: number;
  onCommit: (value: number) => void;
  decimalPlaces?: number;
  /** `"blur"` commits on blur or Enter; default commits on every valid parse. */
  commitOn?: 'change' | 'blur';
};

function parseNumericInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return null;
  }

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

function roundToDecimalPlaces(value: number, decimalPlaces: number): number {
  const factor = 10 ** decimalPlaces;
  return Math.round(value * factor) / factor;
}

function formatNumericDisplay(value: number, decimalPlaces?: number): string {
  if (decimalPlaces !== undefined) {
    return value.toFixed(decimalPlaces);
  }

  return String(value);
}

/** Numeric input that drafts locally and commits parsed values to the caller. */
export function EditableNumericInput({
  value,
  onCommit,
  decimalPlaces,
  commitOn = 'change',
  className,
  onBlur,
  onKeyDown,
  ...props
}: EditableNumericInputProps) {
  const [draft, setDraft] = useState(() => formatNumericDisplay(value, decimalPlaces));
  const lastCommittedRef = useRef(value);

  useEffect(() => {
    if (value !== lastCommittedRef.current) {
      lastCommittedRef.current = value;
      setDraft(formatNumericDisplay(value, decimalPlaces));
    }
  }, [value, decimalPlaces]);

  function commitDraft(raw: string) {
    const parsed = parseNumericInput(raw);
    if (parsed == null) {
      setDraft(formatNumericDisplay(value, decimalPlaces));
      return;
    }

    const next = decimalPlaces !== undefined ? roundToDecimalPlaces(parsed, decimalPlaces) : parsed;

    lastCommittedRef.current = next;
    onCommit(next);
    setDraft(formatNumericDisplay(next, decimalPlaces));
  }

  return (
    <Input
      type="number"
      step={decimalPlaces !== undefined ? 10 ** -decimalPlaces : 'any'}
      inputMode="decimal"
      value={draft}
      className={cn(inputFieldClassName, className)}
      onChange={(event) => {
        const nextDraft = event.target.value;
        setDraft(nextDraft);

        if (commitOn === 'change') {
          const parsed = parseNumericInput(nextDraft);
          if (parsed != null) {
            const next =
              decimalPlaces !== undefined ? roundToDecimalPlaces(parsed, decimalPlaces) : parsed;
            lastCommittedRef.current = next;
            onCommit(next);
          }
        }
      }}
      onBlur={(event) => {
        if (commitOn === 'blur') {
          commitDraft(event.target.value);
        }

        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (commitOn === 'blur' && event.key === 'Enter') {
          commitDraft(draft);
        }

        onKeyDown?.(event);
      }}
      {...props}
    />
  );
}
