import { useId, type ReactNode } from 'react';

import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { LabeledField } from '@/lib/mukhda/components/bespoke/field/LabeledField';

import { EditableNumericInput } from './EditableNumericInput';

type NumericInputFieldProps = FieldInfoProps & {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  id?: string;
  value: number;
  onValueChange: (value: number) => void;
  decimalPlaces?: number;
  /**
   * `"blur"` commits on blur or Enter and restores the last value when the draft does not parse.
   * `"change"` commits each valid keystroke and leaves an invalid draft in place.
   */
  commitOn?: 'change' | 'blur';
};

/**
 * Labeled numeric field.
 * Commits on blur by default. An empty or unparsable draft restores the last committed value.
 */
export function NumericInputField({
  label,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  id,
  value,
  onValueChange,
  decimalPlaces,
  commitOn = 'blur',
}: NumericInputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const isInvalid = invalid || Boolean(error) || undefined;

  return (
    <LabeledField
      label={label}
      info={info}
      infoLayout={infoLayout}
      description={description}
      error={error}
      invalid={isInvalid}
      srLabel={srLabel}
      htmlFor={inputId}
    >
      <EditableNumericInput
        id={inputId}
        value={value}
        onCommit={onValueChange}
        decimalPlaces={decimalPlaces}
        commitOn={commitOn}
        aria-invalid={isInvalid}
      />
    </LabeledField>
  );
}
