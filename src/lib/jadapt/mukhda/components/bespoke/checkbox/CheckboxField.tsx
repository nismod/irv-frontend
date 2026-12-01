import { useId, type ComponentProps, type ReactNode } from 'react';

import { FieldLabelWithInfo } from '@/lib/mukhda/components/bespoke/field/fieldHeaderWithInfo';
import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { Checkbox } from '@/lib/mukhda/components/shadcn/checkbox';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
} from '@/lib/mukhda/components/shadcn/field';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

type CheckboxFieldProps = Omit<ComponentProps<typeof Checkbox>, 'id' | 'children'> &
  FieldInfoProps & {
    label: ReactNode;
    /** Optional mark before the label text (e.g. encoding swatch). */
    mark?: ReactNode;
    description?: ReactNode;
    error?: ReactNode;
    invalid?: boolean;
    id?: string;
  };

/** Horizontal labeled checkbox field. */
export function CheckboxField({
  id,
  label,
  mark,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  disabled,
  ...checkboxProps
}: CheckboxFieldProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const isInvalid = invalid || Boolean(error) || undefined;
  const showInfo = hasRenderableContent(info);
  const showDescription = hasRenderableContent(description);
  const showError = hasRenderableContent(error);
  // Mark lives inside the labeled content so clicking it toggles the checkbox.
  const labelContent = mark ? (
    <span className="inline-flex items-center gap-2">
      {mark}
      <span>{label}</span>
    </span>
  ) : (
    label
  );

  return (
    <Field orientation="horizontal" data-disabled={disabled || undefined} data-invalid={isInvalid}>
      <Checkbox id={checkboxId} disabled={disabled} aria-invalid={isInvalid} {...checkboxProps} />
      <FieldContent>
        <FieldLabelWithInfo
          label={labelContent}
          info={info}
          infoLayout={infoLayout}
          srLabel={srLabel}
          htmlFor={checkboxId}
          showLabel
          showInfo={showInfo}
          showAccessory={false}
          labelClassName="cursor-pointer"
        />
        {showDescription ? <FieldDescription>{description}</FieldDescription> : null}
        {showError ? <FieldError>{error}</FieldError> : null}
      </FieldContent>
    </Field>
  );
}
