import { useId, type ComponentProps, type ReactNode } from 'react';

import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { LabeledField } from '@/lib/mukhda/components/bespoke/field/LabeledField';
import { Input } from '@/lib/mukhda/components/shadcn/input';

import { inputFieldClassName } from './inputFieldStyles';

type InputFieldProps = Omit<ComponentProps<typeof Input>, 'id' | 'className'> &
  FieldInfoProps & {
    label?: ReactNode;
    description?: ReactNode;
    error?: ReactNode;
    invalid?: boolean;
    id?: string;
  };

/** Labeled text input field. */
export function InputField({
  label,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  id,
  ...inputProps
}: InputFieldProps) {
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
      <Input
        id={inputId}
        aria-invalid={isInvalid}
        className={inputFieldClassName}
        {...inputProps}
      />
    </LabeledField>
  );
}
